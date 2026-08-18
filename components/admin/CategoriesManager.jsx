'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Save, Plus, Trash2, Edit2, X, Eye, EyeOff, Folder, FileImage, Loader2 } from 'lucide-react';

export default function CategoriesManager({ categories }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  // Add Category form state
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newOrder, setNewOrder] = useState(categories.length + 1);
  const [newImageFile, setNewImageFile] = useState(null);
  const [newIsActive, setNewIsActive] = useState(true);

  // Edit Category form state
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editOrder, setEditOrder] = useState(0);
  const [editImageFile, setEditImageFile] = useState(null);
  const [editIsActive, setEditIsActive] = useState(true);

  // Inline toggle for isActive
  async function toggleActive(category) {
    setBusyId(category._id);
    try {
      const res = await fetch(`/api/categories/${category._id}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !category.isActive }),
      });
      if (!res.ok) throw new Error('Toggle status failed');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Handle new category submission
  async function handleAddCategory(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusyId('add');

    try {
      const formData = new FormData();
      formData.set('name', newName);
      formData.set('description', newDesc);
      formData.set('displayOrder', String(newOrder));
      formData.set('isActive', String(newIsActive));
      if (newImageFile) {
        formData.set('image', newImageFile);
      }

      const res = await fetch('/api/categories', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to create category');
      }

      setNewName('');
      setNewDesc('');
      setNewImageFile(null);
      setNewOrder(categories.length + 2);
      setAdding(false);
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Set category to edit mode and load its values
  function startEdit(cat) {
    setEditingId(cat._id);
    setEditName(cat.name);
    setEditDesc(cat.description || '');
    setEditOrder(cat.displayOrder ?? 0);
    setEditImageFile(null);
    setEditIsActive(cat.isActive !== false);
  }

  // Handle edit category submission
  async function handleEditCategory(e, categoryId) {
    e.preventDefault();
    setBusyId(categoryId);

    try {
      const formData = new FormData();
      formData.set('name', editName);
      formData.set('description', editDesc);
      formData.set('displayOrder', String(editOrder));
      formData.set('isActive', String(editIsActive));
      if (editImageFile) {
        formData.set('image', editImageFile);
      }

      const res = await fetch(`/api/categories/${categoryId}`, {
        method: 'PUT',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to update category');
      }

      setEditingId(null);
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Delete category
  async function deleteCategory(cat) {
    if (!confirm(`Delete Category "${cat.name}"? This might break products associated with this category.`)) return;
    setBusyId(cat._id);
    try {
      const res = await fetch(`/api/categories/${cat._id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete category');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header action */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-500">Add, edit, reorder or hide product categories.</p>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="btn-primary flex items-center gap-1.5 py-2 px-3 text-xs"
          >
            <Plus className="h-4 w-4" /> Add Category
          </button>
        )}
      </div>

      {/* Add category drawer/form */}
      {adding && (
        <form onSubmit={handleAddCategory} className="card p-5 space-y-4 bg-paper border border-circuit-100 shadow-glow/10">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="font-display font-bold text-ink-900 text-sm flex items-center gap-1.5">
              <Folder className="h-4.5 w-4.5 text-circuit-500" />
              New Category Details
            </h3>
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-lg p-1 text-ink-400 hover:bg-surface hover:text-ink-600"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Category Name *</label>
              <input
                className="input"
                required
                placeholder="e.g. Graphic Cards"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Display Order</label>
              <input
                className="input"
                type="number"
                min="1"
                value={newOrder}
                onChange={(e) => setNewOrder(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              className="input"
              rows={2}
              placeholder="Brief description of products in this category..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 items-center">
            <div>
              <label className="label">Banner Image (optional)</label>
              <div className="relative">
                <FileImage className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setNewImageFile(e.target.files?.[0] || null)}
                  className="input pl-10 py-2 text-xs"
                />
              </div>
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 text-sm text-ink-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsActive}
                  onChange={(e) => setNewIsActive(e.target.checked)}
                  className="rounded border-border text-circuit-500 focus:ring-circuit-500"
                />
                Visible on Public Nav Menu
              </label>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-3 border-t border-border">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="btn-outline py-2 px-3 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busyId === 'add'}
              className="btn-primary py-2 px-4 text-xs"
            >
              {busyId === 'add' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...
                </>
              ) : (
                'Save Category'
              )}
            </button>
          </div>
        </form>
      )}

      {/* Category Grid list (responsive cards) */}
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((cat) => {
          const isEditing = editingId === cat._id;
          const isBusy = busyId === cat._id;

          if (isEditing) {
            return (
              <form
                key={cat._id}
                onSubmit={(e) => handleEditCategory(e, cat._id)}
                className="card p-5 space-y-4 bg-surface/40 border border-circuit-500/30"
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <h4 className="font-display font-semibold text-xs text-circuit-600">Editing Category</h4>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded-lg p-1 text-ink-400 hover:bg-surface hover:text-ink-600"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Category Name *</label>
                  <input
                    className="input"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label text-2xs uppercase tracking-wider">Display Order</label>
                    <input
                      className="input"
                      type="number"
                      value={editOrder}
                      onChange={(e) => setEditOrder(Number(e.target.value))}
                    />
                  </div>
                  <div className="flex items-center justify-center pt-5">
                    <label className="flex items-center gap-1.5 text-xs text-ink-700 font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editIsActive}
                        onChange={(e) => setEditIsActive(e.target.checked)}
                        className="rounded border-border text-circuit-500"
                      />
                      Active on Nav
                    </label>
                  </div>
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Description</label>
                  <textarea
                    className="input"
                    rows={2}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                  />
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Update Banner Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEditImageFile(e.target.files?.[0] || null)}
                    className="input py-2 text-xs bg-paper"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-3 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="btn-outline py-1.5 px-3 text-xs bg-paper"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isBusy}
                    className="btn-primary py-1.5 px-4 text-xs"
                  >
                    {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Save'}
                  </button>
                </div>
              </form>
            );
          }

          return (
            <div
              key={cat._id}
              className={`card overflow-hidden bg-paper flex flex-col justify-between transition hover:shadow-card-hover ${
                cat.isActive === false ? 'opacity-80 border-dashed border-ink-300' : ''
              }`}
            >
              {/* Card Banner */}
              <div className="relative h-28 w-full bg-surface">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-w-768px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-ink-300">
                    <Folder className="h-10 w-10 opacity-30" />
                  </div>
                )}
                {/* Order Badge */}
                <span className="absolute top-2.5 left-2.5 rounded-lg bg-black/60 px-2 py-1 text-2xs font-extrabold text-white backdrop-blur-sm">
                  Pos: {cat.displayOrder ?? 0}
                </span>

                {/* Visible status indicator */}
                <button
                  onClick={() => toggleActive(cat)}
                  disabled={isBusy}
                  className={`absolute top-2.5 right-2.5 rounded-xl p-1.5 backdrop-blur-sm transition ${
                    cat.isActive !== false
                      ? 'bg-circuit-500/80 text-white hover:bg-circuit-600'
                      : 'bg-black/60 text-slate-300 hover:bg-black/80'
                  }`}
                  title={cat.isActive !== false ? 'Category is Active (Click to Hide)' : 'Category is Inactive (Click to Show)'}
                >
                  {cat.isActive !== false ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base text-ink-900 flex items-center gap-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-3xs text-ink-400 mt-0.5 tracking-wider font-mono">Slug: {cat.slug}</p>
                  {cat.description && (
                    <p className="mt-2 text-xs leading-relaxed text-ink-500 line-clamp-2">{cat.description}</p>
                  )}
                </div>

                <div className="mt-4 flex gap-2 pt-3 border-t border-border">
                  <button
                    onClick={() => startEdit(cat)}
                    disabled={isBusy}
                    className="btn-outline flex-1 py-1.5 text-2xs flex items-center justify-center gap-1 hover:text-circuit-600"
                  >
                    <Edit2 className="h-3 w-3" /> Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(cat)}
                    disabled={isBusy}
                    className="btn-outline flex-1 py-1.5 text-2xs text-error-500 hover:bg-error-50 border-error-100 hover:border-error-200 flex items-center justify-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {categories.length === 0 && (
          <p className="text-sm text-ink-500 col-span-2 text-center py-10">No categories found in MongoDB database.</p>
        )}
      </div>
    </div>
  );
}
