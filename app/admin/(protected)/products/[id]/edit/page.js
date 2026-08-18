import { notFound } from 'next/navigation';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import Product from '@/models/Product';
import ProductForm from '@/components/admin/ProductForm';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function EditProductPage({ params }) {
  const conn = await dbConnect();
  if (!conn) notFound();

  const [categories, product] = await Promise.all([
    Category.find().sort({ displayOrder: 1 }).lean(),
    Product.findById(params.id).populate('category', 'name slug').lean(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Edit Product</h1>
      <div className="mt-6">
        <ProductForm categories={serialize(categories)} product={serialize(product)} />
      </div>
    </div>
  );
}
