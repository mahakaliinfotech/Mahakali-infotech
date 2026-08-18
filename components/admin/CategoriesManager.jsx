'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Save, Plus, Trash2, Edit2, X, Eye, EyeOff, Folder, FileImage, Loader2, SlidersHorizontal, Search } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

export default function CategoriesManager({ categories }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('active'); // 'active', 'inactive', 'all'
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    isDanger: false,
    onConfirm: null,
  });

  const filteredCategories = categories.filter((cat) => {
    const term = search.toLowerCase().trim();
    const matchesSearch = !term ||
      cat.name?.toLowerCase().includes(term) ||
      cat.description?.toLowerCase().includes(term) ||
      cat.slug?.toLowerCase().includes(term);

    let matchesStatus = true;
    if (statusFilter === 'active') matchesStatus = cat.isActive !== false;
    else if (statusFilter === 'inactive') matchesStatus = cat.isActive === false;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const paginatedCategories = filteredCategories.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleStatusChange(e) {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  }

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
  async function triggerDelete(cat) {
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

  function deleteCategory(cat) {
    if (cat.isActive !== false) {
      setConfirmState({
        isOpen: true,
        title: 'Deactivate Category',
        message: `Are you sure you want to deactivate category "${cat.name}"?\n\nIt will be hidden from public website menus, but any existing products in it will remain. You can permanently delete it later from the Inactive filter.`,
        confirmText: 'Deactivate',
        isDanger: false,
        onConfirm: () => triggerDelete(cat),
      });
    } else {
      setConfirmState({
        isOpen: true,
        title: 'Permanently Delete Category',
        message: `Are you sure you want to permanently delete category "${cat.name}"?\n\nThis will completely delete this category from the database. Any linked products will no longer belong to a valid category. This action is IRREVERSIBLE.`,
        confirmText: 'Delete Permanently',
        isDanger: true,
        onConfirm: () => triggerDelete(cat),
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Header action */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Category */}
          <div className="relative flex-1 max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={handleSearchChange}
              className="input pl-9 py-1.5 text-xs bg-paper"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={handleStatusChange}
              className="input py-1.5 px-3 text-xs font-medium text-ink-900 bg-paper"
            >
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
              <option value="all">All Statuses</option>
            </select>
          </div>
        </div>

        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="btn-primary flex items-center gap-1.5 py-2 px-3 text-xs shrink-0"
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
        {paginatedCategories.map((cat) => {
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
                  <div>
                    <label className="label text-2xs uppercase tracking-wider">Status</label>
                    <button
                      type="button"
                      onClick={() => setEditIsActive((v) => !v)}
                      className={`btn-outline w-full py-2.5 justify-center text-xs font-semibold ${
                        editIsActive ? 'text-success-600 border-success-100 bg-success-50/50' : 'text-ink-500'
                      }`}
                    >
                      {editIsActive ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Description</label>
                  <textarea
                    className="input min-h-[70px] py-2 text-xs"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                  />
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Banner Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEditImageFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs text-ink-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-circuit-50 file:text-circuit-700 hover:file:bg-circuit-100 cursor-pointer"
                  />
                </div>

                <button type="submit" disabled={isBusy} className="btn-primary w-full py-2 justify-center text-xs">
                  {isBusy ? 'Saving...' : 'Save Category'}
                </button>
              </form>
            );
          }

          return (
            <div
              key={cat._id}
              className={`card flex flex-col justify-between overflow-hidden bg-paper ${
                cat.isActive === false ? 'opacity-70 border-dashed border-ink-300' : ''
              }`}
            >
              {/* Image banner */}
              <div className="relative aspect-[16/6] w-full overflow-hidden bg-surface border-b border-border">
                {cat.image ? (
                  <Image src={cat.image} alt={cat.name} fill sizes="380px" className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-ink-300 text-xs">No image uploaded</div>
                )}
                <span className="absolute left-3 top-3 rounded-lg bg-black/60 px-2 py-0.5 text-3xs font-semibold text-white">
                  Order: {cat.displayOrder}
                </span>
                <span className={`absolute right-3 top-3 rounded-lg px-2.5 py-0.5 text-3xs font-extrabold uppercase ${
                  cat.isActive !== false ? 'bg-success-500 text-white' : 'bg-ink-500 text-white'
                }`}>
                  {cat.isActive !== false ? 'Active' : 'Inactive'}
                </span>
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
                    className={`btn-outline flex-1 py-1.5 text-2xs flex items-center justify-center gap-1 ${
                      cat.isActive !== false
                        ? 'text-ink-600 border-border hover:bg-ink-50'
                        : 'text-error-500 border-error-100 hover:bg-error-50 hover:border-error-200'
                    }`}
                  >
                    <Trash2 className="h-3 w-3" /> {cat.isActive !== false ? 'Deactivate' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {filteredCategories.length === 0 && (
          <p className="text-sm text-ink-500 col-span-2 text-center py-10">No categories found matching query/status.</p>
        )}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border border-border bg-paper p-4 rounded-2xl shadow-sm">
          <p className="text-xs text-ink-500 font-medium">
            Showing <span className="font-semibold">{Math.min(filteredCategories.length, (currentPage - 1) * itemsPerPage + 1)}</span> to{' '}
            <span className="font-semibold">{Math.min(filteredCategories.length, currentPage * itemsPerPage)}</span> of{' '}
            <span className="font-semibold">{filteredCategories.length}</span> categories
          </p>
          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
              className="btn-outline px-3 py-1.5 text-xs bg-paper disabled:opacity-50 disabled:cursor-not-allowed select-none"
            >
              Previous
            </button>
            <span className="text-xs font-semibold px-3 text-ink-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
              className="btn-outline px-3 py-1.5 text-xs bg-paper disabled:opacity-50 disabled:cursor-not-allowed select-none"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmText={confirmState.confirmText}
        isDanger={confirmState.isDanger}
        onConfirm={confirmState.onConfirm}
        onClose={() => setConfirmState((s) => ({ ...s, isOpen: false }))}
      />
    </div>
  );
}
