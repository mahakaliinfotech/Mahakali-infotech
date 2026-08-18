import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import Product from '@/models/Product';
import Enquiry from '@/models/Enquiry';
import Project from '@/models/Project';
import { getCache, setCache } from '@/lib/cache';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export async function getAllCategories(onlyActive = false) {
  const cacheKey = `public:categories:${onlyActive}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return [];
  const query = onlyActive ? { isActive: { $ne: false } } : {};
  const categories = await Category.find(query).sort({ displayOrder: 1 }).lean();
  
  const serialized = serialize(categories);
  await setCache(cacheKey, serialized, 3600); // cache for 1 hour
  return serialized;
}

export async function getFeaturedProductsByCategorySlug(slug, limit = 3) {
  const cacheKey = `public:products:featured:${slug}:${limit}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return [];
  const category = await Category.findOne({ slug, isActive: { $ne: false } }).lean();
  if (!category) return [];
  const products = await Product.find({ category: category._id, isFeatured: true, isActive: { $ne: false } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  
  const serialized = serialize(products);
  await setCache(cacheKey, serialized, 1800); // cache for 30 min
  return serialized;
}

export async function getProductsByCategorySlug(slug, { sort = 'newest', brand } = {}) {
  const cacheKey = `public:products:category:${slug}:${sort}:${brand || 'all'}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return { products: [], category: null, brands: [] };

  const category = await Category.findOne({ slug, isActive: { $ne: false } }).lean();
  if (!category) return { products: [], category: null, brands: [] };

  const query = { category: category._id, isActive: { $ne: false } };
  if (brand) query.brand = brand;

  let sortSpec = { createdAt: -1 };
  if (sort === 'price-asc') sortSpec = { price: 1 };
  if (sort === 'price-desc') sortSpec = { price: -1 };

  const [products, brands] = await Promise.all([
    Product.find(query).sort(sortSpec).lean(),
    Product.distinct('brand', { category: category._id, isActive: { $ne: false } }),
  ]);

  const result = {
    products: serialize(products),
    category: serialize(category),
    brands: brands.filter(Boolean).sort(),
  };
  await setCache(cacheKey, result, 1800); // cache for 30 min
  return result;
}

export async function getProductBySlug(categorySlug, productSlug) {
  const cacheKey = `public:product:${categorySlug}:${productSlug}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return null;

  const category = await Category.findOne({ slug: categorySlug, isActive: { $ne: false } }).lean();
  if (!category) return null;

  const product = await Product.findOne({ slug: productSlug, category: category._id, isActive: { $ne: false } }).lean();
  if (!product) return null;

  const result = { ...serialize(product), category: serialize(category) };
  await setCache(cacheKey, result, 1800); // cache for 30 min
  return result;
}

export async function getRelatedProducts(categoryId, excludeProductId, limit = 4) {
  const cacheKey = `public:products:related:${categoryId}:${excludeProductId}:${limit}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return [];
  const products = await Product.find({ category: categoryId, _id: { $ne: excludeProductId }, isActive: { $ne: false } })
    .limit(limit)
    .lean();
  
  const serialized = serialize(products);
  await setCache(cacheKey, serialized, 1800); // cache for 30 min
  return serialized;
}

export async function getDashboardCounts() {
  const conn = await dbConnect();
  if (!conn) return { products: 0, categories: 0, newEnquiries: 0, projects: 0 };
  const [products, categories, newEnquiries, projects] = await Promise.all([
    Product.countDocuments(),
    Category.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
    Project.countDocuments(),
  ]);
  return { products, categories, newEnquiries, projects };
}

export async function getAllProductSlugsForSitemap() {
  const conn = await dbConnect();
  if (!conn) return [];
  const products = await Product.find({ isActive: { $ne: false } }).populate('category', 'slug').lean();
  return serialize(
    products
      .filter((p) => p.category && p.category.isActive !== false)
      .map((p) => ({ categorySlug: p.category.slug, productSlug: p.slug, updatedAt: p.updatedAt }))
  );
}

export async function getAllProjects(onlyActive = true) {
  const cacheKey = `public:projects:${onlyActive}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return [];
  const query = onlyActive ? { isActive: { $ne: false } } : {};
  const projects = await Project.find(query).sort({ createdAt: -1 }).lean();
  
  const serialized = serialize(projects);
  await setCache(cacheKey, serialized, 3600); // cache for 1 hour
  return serialized;
}

export async function getProjectBySlug(slug, onlyActive = true) {
  const cacheKey = `public:project:${slug}:${onlyActive}`;
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const conn = await dbConnect();
  if (!conn) return null;
  const query = { slug };
  if (onlyActive) query.isActive = { $ne: false };
  const project = await Project.findOne(query).lean();
  
  const serialized = project ? serialize(project) : null;
  if (serialized) {
    await setCache(cacheKey, serialized, 3600); // cache for 1 hour
  }
  return serialized;
}

export async function searchAllProductsPublic(queryText) {
  const conn = await dbConnect();
  if (!conn) return [];
  
  // Fetch active categories first to make sure we populate category detail
  const activeCategories = await Category.find({ isActive: { $ne: false } }).lean();
  const activeCategoryIds = activeCategories.map((c) => c._id);

  // We query all active products belonging to active categories
  const products = await Product.find({
    isActive: { $ne: false },
    category: { $in: activeCategoryIds }
  }).populate('category').lean();

  const serialized = serialize(products);
  
  if (!queryText) return serialized;
  
  // Apply deep client-side filter to be 100% thorough on specs, description, price, brand, title
  const term = queryText.toLowerCase().trim();
  return serialized.filter((p) => {
    const inTitle = p.title?.toLowerCase().includes(term);
    const inBrand = p.brand?.toLowerCase().includes(term);
    const inDesc = p.description?.toLowerCase().includes(term);
    const inPrice = String(p.price).includes(term);
    const inSpecs = p.specifications?.some(
      (s) => s.key?.toLowerCase().includes(term) || s.value?.toLowerCase().includes(term)
    );
    const inCategory = p.category?.name?.toLowerCase().includes(term);
    
    return inTitle || inBrand || inDesc || inPrice || inSpecs || inCategory;
  });
}
