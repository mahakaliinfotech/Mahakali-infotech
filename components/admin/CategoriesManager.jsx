'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Plus } from 'lucide-react';

export default function CategoriesManager({ categories }) {
  const router = useRouter();
  const [rows, setRows] = useState(categories);
  const [newName, setNewName] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [adding, setAdding] = useState(false);

  function updateRow(id, field, value) {
    setRows((r) => r.map((row) => (row._id === id ? { ...row, [field]: value } : row)));
  }

  async function saveRow(row) {
    setBusyId(row._id);
    await fetch(`/api/categories/${row._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: row.name, image: row.image, displayOrder: Number(row.displayOrder) }),
    });
    setBusyId(null);
    router.refresh();
  }

  async function addCategory(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName, displayOrder: rows.length + 1 }),
    });
    setNewName('');
    setAdding(false);
    router.refresh();
  }

  return (
    <div>
      <form onSubmit={addCategory} className="flex gap-3">
        <input
          className="input w-auto flex-1 min-w-[200px]"
          placeholder="New category name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button type="submit" disabled={adding} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {rows.map((row) => (
          <div key={row._id} className="card flex flex-wrap items-center gap-3 p-4">
            <input
              className="input w-auto flex-1 min-w-[160px]"
              value={row.name}
              onChange={(e) => updateRow(row._id, 'name', e.target.value)}
            />
            <input
              className="input w-auto flex-1 min-w-[200px]"
              placeholder="Image URL"
              value={row.image || ''}
              onChange={(e) => updateRow(row._id, 'image', e.target.value)}
            />
            <input
              className="input w-20"
              type="number"
              value={row.displayOrder ?? 0}
              onChange={(e) => updateRow(row._id, 'displayOrder', e.target.value)}
            />
            <button
              type="button"
              disabled={busyId === row._id}
              onClick={() => saveRow(row)}
              className="btn-outline"
            >
              <Save className="h-4 w-4" /> Save
            </button>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-ink-500">No categories yet.</p>}
      </div>
    </div>
  );
}
