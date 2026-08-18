import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import CategoriesManager from '@/components/admin/CategoriesManager';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function AdminCategoriesPage() {
  const conn = await dbConnect();
  const categories = conn ? await Category.find().sort({ displayOrder: 1 }).lean() : [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Categories</h1>
      <p className="mt-1 text-sm text-ink-500">Rename, reorder, or add categories.</p>
      <div className="mt-6">
        <CategoriesManager categories={serialize(categories)} />
      </div>
    </div>
  );
}
