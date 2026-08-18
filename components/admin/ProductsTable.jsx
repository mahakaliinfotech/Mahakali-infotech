'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, ChevronDown, ChevronUp, Eye, EyeOff, Star, ShieldCheck, ShieldAlert, Package, Search, Filter, SlidersHorizontal } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
}

export default function ProductsTable({ products, categories }) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('active'); // 'active', 'inactive', 'all'
  const [busyId, setBusyId] = useState(null);
  const [expandedIds, setExpandedIds] = useState({}); // Track expanded descriptions
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    isDanger: false,
    onConfirm: null,
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const term = search.toLowerCase().trim();
      const matchesSearch = !term ||
        p.title?.toLowerCase().includes(term) ||
        p.brand?.toLowerCase().includes(term) ||
        p.description?.toLowerCase().includes(term) ||
        String(p.price).includes(term) ||
        p.specifications?.some(
          (s) => 
            s.key?.toLowerCase().includes(term) || 
            s.value?.toLowerCase().includes(term)
        );
      const matchesCategory = !categoryFilter || p.category?._id === categoryFilter;
      
      let matchesStatus = true;
      if (statusFilter === 'active') matchesStatus = p.isActive !== false;
      else if (statusFilter === 'inactive') matchesStatus = p.isActive === false;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }
  function handleCategoryChange(e) {
    setCategoryFilter(e.target.value);
    setCurrentPage(1);
  }
  function handleStatusChange(e) {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  }

  // Toggle dynamic properties (inStock, isActive, isFeatured) via the API
  async function handleToggle(productId, field, currentValue) {
    setBusyId(productId);
    try {
      const res = await fetch(`/api/products/${productId}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: !currentValue }),
      });
      if (!res.ok) throw new Error('Toggle failed');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function triggerDelete(product) {
    setBusyId(product._id);
    try {
      const res = await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete request failed.');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  function deleteProduct(product) {
    if (product.isActive !== false) {
      setConfirmState({
        isOpen: true,
        title: 'Deactivate Product',
        message: `Are you sure you want to deactivate "${product.title}"?\n\nIt will be set as inactive and hidden from the public website. You can view inactive items by selecting "Inactive Only" in the status filter and permanently delete them there.`,
        confirmText: 'Deactivate',
        isDanger: false,
        onConfirm: () => triggerDelete(product),
      });
    } else {
      setConfirmState({
        isOpen: true,
        title: 'Permanently Delete Product',
        message: `Are you sure you want to permanently delete "${product.title}"?\n\nThis will completely delete this product and erase its specifications, images, and videos from the system. This action is IRREVERSIBLE.`,
        confirmText: 'Delete Permanently',
        isDanger: true,
        onConfirm: () => triggerDelete(product),
      });
    }
  }

  function toggleExpand(id) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Panel */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            className="input pl-10"
            placeholder="Search products by title, brand, price, specs..."
            value={search}
            onChange={handleSearchChange}
          />
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {/* Status Filter */}
          <div className="relative flex-1 min-w-[130px] sm:w-40 sm:flex-none">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <select
              className="input pl-10 pr-8 appearance-none py-2.5 text-xs font-medium text-ink-900 bg-paper"
              value={statusFilter}
              onChange={handleStatusChange}
            >
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
              <option value="all">All Statuses</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="relative flex-1 min-w-[140px] sm:w-44 sm:flex-none">
            <Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <select
              className="input pl-10 pr-8 appearance-none py-2.5 text-xs font-medium text-ink-900 bg-paper"
              value={categoryFilter}
              onChange={handleCategoryChange}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
          <Link href="/admin/products/new" className="btn-primary py-2.5 text-xs">
            Add Product
          </Link>
        </div>
      </div>

      {/* Desktop view: Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-paper shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface text-left text-xs font-semibold uppercase text-ink-500">
              <th className="px-5 py-3.5">Product Details</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5 text-center">In Stock</th>
              <th className="px-5 py-3.5 text-center">Active</th>
              <th className="px-5 py-3.5 text-center">Featured</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map((p) => {
              const isExpanded = expandedIds[p._id];
              return (
                <>
                  <tr key={p._id} className="border-b border-border hover:bg-surface/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-surface">
                          {p.images?.[0]?.url ? (
                            <Image src={p.images[0].url} alt="" fill sizes="48px" className="object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-ink-400">
                              <Package className="h-5 w-5 opacity-40" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          {p.brand && <p className="text-2xs font-semibold uppercase tracking-wider text-circuit-500">{p.brand}</p>}
                          <p className="font-semibold text-ink-900 truncate max-w-xs">{p.title}</p>
                          <button
                            onClick={() => toggleExpand(p._id)}
                            className="mt-1 flex items-center gap-1 text-2xs font-medium text-circuit-600 hover:text-circuit-700"
                          >
                            {isExpanded ? (
                              <>Collapse Details <ChevronUp className="h-3 w-3" /></>
                            ) : (
                              <>Expand Details <ChevronDown className="h-3 w-3" /></>
                            )}
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink-600">{p.category?.name || '—'}</td>
                    <td className="px-5 py-4 font-bold text-ink-900">{formatPrice(p.price)}</td>
                    
                    {/* In Stock toggle */}
                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        disabled={busyId === p._id}
                        onClick={() => handleToggle(p._id, 'inStock', p.inStock)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold transition ${
                          p.inStock 
                            ? 'bg-success-50 text-success-500 hover:bg-success-100' 
                            : 'bg-error-50 text-error-500 hover:bg-error-100'
                        }`}
                      >
                        {p.inStock ? <ShieldCheck className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
                        {p.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>

                    {/* Active toggle */}
                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        disabled={busyId === p._id}
                        onClick={() => handleToggle(p._id, 'isActive', p.isActive !== false)}
                        className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-2xs font-semibold transition ${
                          p.isActive !== false
                            ? 'bg-circuit-50 text-circuit-600 hover:bg-circuit-100' 
                            : 'bg-ink-100 text-ink-500 hover:bg-ink-200'
                        }`}
                      >
                        {p.isActive !== false ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                        {p.isActive !== false ? 'Active' : 'Inactive'}
                      </button>
                    </td>

                    {/* Featured toggle */}
                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        disabled={busyId === p._id}
                        onClick={() => handleToggle(p._id, 'isFeatured', p.isFeatured)}
                        className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-2xs font-semibold transition ${
                          p.isFeatured 
                            ? 'bg-amber-50 text-amber-500 hover:bg-amber-100' 
                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        <Star className={`h-3 w-3 ${p.isFeatured ? 'fill-amber-500 text-amber-500' : ''}`} />
                        {p.isFeatured ? 'Featured' : 'Standard'}
                      </button>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <Link href={`/admin/products/${p._id}/edit`} className="rounded-lg border border-border p-2 hover:bg-surface text-ink-600">
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === p._id}
                          onClick={() => deleteProduct(p)}
                          className="rounded-lg border border-border p-2 hover:bg-error-50 text-error-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Expandable description panel */}
                  {isExpanded && (
                    <tr className="bg-surface/50 border-b border-border">
                      <td colSpan={7} className="px-6 py-4">
                        <div className="space-y-3 max-w-3xl">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1">Product Description</p>
                            <p className="text-sm leading-relaxed text-ink-700 whitespace-pre-line bg-paper p-3 rounded-xl border border-border">
                              {p.description || 'No description provided.'}
                            </p>
                          </div>
                          {p.specifications && p.specifications.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1">Technical Specifications</p>
                              <div className="overflow-hidden rounded-xl border border-border bg-paper text-sm">
                                <table className="w-full text-xs">
                                  <tbody>
                                    {p.specifications.map((spec) => (
                                      <tr key={spec.key} className="border-b border-border last:border-0 hover:bg-surface/40">
                                        <td className="w-1/3 px-4 py-2 font-semibold text-ink-600">{spec.key}</td>
                                        <td className="px-4 py-2 text-ink-900">{spec.value}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center text-ink-500">No products found match your query.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile view: Stacked dynamic cards */}
      <div className="grid gap-4 md:hidden">
        {paginatedProducts.map((p) => {
          const isExpanded = expandedIds[p._id];
          return (
            <div key={p._id} className="card p-4 space-y-4 hover:shadow-card bg-paper">
              {/* Product header info */}
              <div className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-surface">
                  {p.images?.[0]?.url ? (
                    <Image src={p.images[0].url} alt="" fill sizes="56px" className="object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-ink-400">
                      <Package className="h-6 w-6 opacity-40" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  {p.brand && <p className="text-2xs font-semibold uppercase tracking-wider text-circuit-500 leading-none">{p.brand}</p>}
                  <p className="font-bold text-ink-900 truncate mt-1">{p.title}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{p.category?.name || '—'}</p>
                  <p className="text-sm font-extrabold text-circuit-600 mt-1">{formatPrice(p.price)}</p>
                </div>
                <div className="flex flex-col gap-1.5 justify-start">
                  <Link href={`/admin/products/${p._id}/edit`} className="rounded-xl border border-border p-2 text-ink-600 bg-surface">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    disabled={busyId === p._id}
                    onClick={() => deleteProduct(p)}
                    className="rounded-xl border border-border p-2 text-error-500 bg-surface"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Status toggles layout for touch targets */}
              <div className="grid grid-cols-3 gap-2 border-t border-b border-border py-2 text-center">
                {/* Stock Toggle */}
                <div>
                  <p className="text-3xs uppercase tracking-wider text-ink-400 font-semibold mb-1">In Stock</p>
                  <button
                    type="button"
                    disabled={busyId === p._id}
                    onClick={() => handleToggle(p._id, 'inStock', p.inStock)}
                    className={`w-full py-1.5 px-2 rounded-lg text-3xs font-bold transition flex items-center justify-center gap-1 ${
                      p.inStock 
                        ? 'bg-success-50 text-success-600' 
                        : 'bg-error-50 text-error-600'
                    }`}
                  >
                    {p.inStock ? 'Yes' : 'No'}
                  </button>
                </div>

                {/* Active Toggle */}
                <div>
                  <p className="text-3xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Visible</p>
                  <button
                    type="button"
                    disabled={busyId === p._id}
                    onClick={() => handleToggle(p._id, 'isActive', p.isActive !== false)}
                    className={`w-full py-1.5 px-2 rounded-lg text-3xs font-bold transition flex items-center justify-center gap-1 ${
                      p.isActive !== false 
                        ? 'bg-circuit-50 text-circuit-600' 
                        : 'bg-ink-100 text-ink-500'
                    }`}
                  >
                    {p.isActive !== false ? 'Show' : 'Hide'}
                  </button>
                </div>

                {/* Featured Toggle */}
                <div>
                  <p className="text-3xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Featured</p>
                  <button
                    type="button"
                    disabled={busyId === p._id}
                    onClick={() => handleToggle(p._id, 'isFeatured', p.isFeatured)}
                    className={`w-full py-1.5 px-2 rounded-lg text-3xs font-bold transition flex items-center justify-center gap-1 ${
                      p.isFeatured 
                        ? 'bg-amber-50 text-amber-500' 
                        : 'bg-slate-50 text-slate-400'
                    }`}
                  >
                    {p.isFeatured ? '★ Yes' : 'No'}
                  </button>
                </div>
              </div>

              {/* Expansion Button */}
              <div>
                <button
                  onClick={() => toggleExpand(p._id)}
                  className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg border border-border bg-surface text-xs font-semibold text-ink-600 hover:text-circuit-600"
                >
                  {isExpanded ? (
                    <>Hide Details <ChevronUp className="h-4 w-4" /></>
                  ) : (
                    <>Show Description & Specs <ChevronDown className="h-4 w-4" /></>
                  )}
                </button>
              </div>

              {/* Expanded Area */}
              {isExpanded && (
                <div className="space-y-3 pt-2 text-xs leading-relaxed max-w-full">
                  <div>
                    <p className="text-2xs font-semibold uppercase tracking-wider text-ink-500 mb-1">Description</p>
                    <p className="text-sm bg-surface p-3 rounded-xl border border-border whitespace-pre-line text-ink-700">
                      {p.description || 'No description provided.'}
                    </p>
                  </div>
                  {p.specifications && p.specifications.length > 0 && (
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wider text-ink-500 mb-1">Specifications</p>
                      <div className="overflow-hidden rounded-xl border border-border bg-surface text-xs">
                        <table className="w-full">
                          <tbody>
                            {p.specifications.map((spec) => (
                              <tr key={spec.key} className="border-b border-border last:border-0">
                                <td className="w-1/3 px-3 py-1.5 font-semibold text-ink-600">{spec.key}</td>
                                <td className="px-3 py-1.5 text-ink-900">{spec.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-ink-500 bg-paper">No products found matching your query.</div>
        )}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border border-border bg-paper p-4 rounded-2xl shadow-sm">
          <p className="text-xs text-ink-500 font-medium">
            Showing <span className="font-semibold">{Math.min(filtered.length, (currentPage - 1) * itemsPerPage + 1)}</span> to{' '}
            <span className="font-semibold">{Math.min(filtered.length, currentPage * itemsPerPage)}</span> of{' '}
            <span className="font-semibold">{filtered.length}</span> products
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
