import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import Product from '@/models/Product';
import Enquiry from '@/models/Enquiry';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export async function getAllCategories() {
  const conn = await dbConnect();
  if (!conn) return [];
  const categories = await Category.find().sort({ displayOrder: 1 }).lean();
  return serialize(categories);
}

export async function getFeaturedProductsByCategorySlug(slug, limit = 3) {
  const conn = await dbConnect();
  if (!conn) return [];
  const category = await Category.findOne({ slug }).lean();
  if (!category) return [];
  const products = await Product.find({ category: category._id, isFeatured: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return serialize(products);
}

export async function getProductsByCategorySlug(slug, { sort = 'newest', brand } = {}) {
  const conn = await dbConnect();
  if (!conn) return { products: [], category: null, brands: [] };

  const category = await Category.findOne({ slug }).lean();
  if (!category) return { products: [], category: null, brands: [] };

  const query = { category: category._id };
  if (brand) query.brand = brand;

  let sortSpec = { createdAt: -1 };
  if (sort === 'price-asc') sortSpec = { price: 1 };
  if (sort === 'price-desc') sortSpec = { price: -1 };

  const [products, brands] = await Promise.all([
    Product.find(query).sort(sortSpec).lean(),
    Product.distinct('brand', { category: category._id }),
  ]);

  return {
    products: serialize(products),
    category: serialize(category),
    brands: brands.filter(Boolean).sort(),
  };
}

export async function getProductBySlug(categorySlug, productSlug) {
  const conn = await dbConnect();
  if (!conn) return null;

  const category = await Category.findOne({ slug: categorySlug }).lean();
  if (!category) return null;

  const product = await Product.findOne({ slug: productSlug, category: category._id }).lean();
  if (!product) return null;

  return { ...serialize(product), category: serialize(category) };
}

export async function getRelatedProducts(categoryId, excludeProductId, limit = 4) {
  const conn = await dbConnect();
  if (!conn) return [];
  const products = await Product.find({ category: categoryId, _id: { $ne: excludeProductId } })
    .limit(limit)
    .lean();
  return serialize(products);
}

export async function getDashboardCounts() {
  const conn = await dbConnect();
  if (!conn) return { products: 0, categories: 0, newEnquiries: 0 };
  const [products, categories, newEnquiries] = await Promise.all([
    Product.countDocuments(),
    Category.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
  ]);
  return { products, categories, newEnquiries };
}

export async function getAllProductSlugsForSitemap() {
  const conn = await dbConnect();
  if (!conn) return [];
  const products = await Product.find().populate('category', 'slug').lean();
  return serialize(
    products
      .filter((p) => p.category)
      .map((p) => ({ categorySlug: p.category.slug, productSlug: p.slug, updatedAt: p.updatedAt }))
  );
}
