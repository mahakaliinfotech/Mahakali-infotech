'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2 } from 'lucide-react';

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
}

export default function ProductsTable({ products, categories }) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [busyId, setBusyId] = useState(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !categoryFilter || p.category?._id === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  async function toggleFeatured(product) {
    setBusyId(product._id);
    await fetch(`/api/products/${product._id}/feature`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isFeatured: !product.isFeatured }),
    });
    setBusyId(null);
    router.refresh();
  }

  async function deleteProduct(product) {
    if (!confirm(`Delete "${product.title}"? This cannot be undone.`)) return;
    setBusyId(product._id);
    await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
    setBusyId(null);
    router.refresh();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <input
          className="input w-auto flex-1 min-w-[180px]"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input w-auto" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <Link href="/admin/products/new" className="btn-primary ml-auto">Add Product</Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border bg-surface text-left text-xs font-semibold uppercase text-ink-500">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p._id} className="border-b border-border last:border-0">
                <td className="flex items-center gap-3 px-4 py-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface">
                    {p.images?.[0]?.url && (
                      <Image src={p.images[0].url} alt="" fill sizes="40px" className="object-cover" />
                    )}
                  </div>
                  <span className="font-medium text-ink-900">{p.title}</span>
                </td>
                <td className="px-4 py-3 text-ink-500">{p.category?.name || '—'}</td>
                <td className="px-4 py-3 text-ink-900">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    disabled={busyId === p._id}
                    onClick={() => toggleFeatured(p)}
                    className={`relative h-6 w-11 rounded-full transition ${p.isFeatured ? 'bg-circuit-500' : 'bg-border'}`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${p.isFeatured ? 'left-5' : 'left-0.5'}`}
                    />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/products/${p._id}/edit`} className="rounded-lg p-2 hover:bg-surface">
                      <Pencil className="h-4 w-4 text-ink-500" />
                    </Link>
                    <button
                      type="button"
                      disabled={busyId === p._id}
                      onClick={() => deleteProduct(p)}
                      className="rounded-lg p-2 hover:bg-surface"
                    >
                      <Trash2 className="h-4 w-4 text-error-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-ink-500">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
