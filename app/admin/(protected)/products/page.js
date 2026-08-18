import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import Category from '@/models/Category';
import ProductsTable from '@/components/admin/ProductsTable';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function AdminProductsPage() {
  const conn = await dbConnect();
  const [products, categories] = conn
    ? await Promise.all([
        Product.find().populate('category', 'name slug').sort({ createdAt: -1 }).lean(),
        Category.find().sort({ displayOrder: 1 }).lean(),
      ])
    : [[], []];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Products</h1>
      <p className="mt-1 text-sm text-ink-500">Add, edit, and manage all products.</p>
      <div className="mt-6">
        <ProductsTable products={serialize(products)} categories={serialize(categories)} />
      </div>
    </div>
  );
}
