import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import ProductForm from '@/components/admin/ProductForm';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function NewProductPage() {
  const conn = await dbConnect();
  const categories = conn ? await Category.find().sort({ displayOrder: 1 }).lean() : [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Add Product</h1>
      <div className="mt-6">
        <ProductForm categories={serialize(categories)} />
      </div>
    </div>
  );
}
