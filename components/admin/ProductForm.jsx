'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Plus, X, AlertCircle } from 'lucide-react';

export default function ProductForm({ categories, product }) {
  const router = useRouter();
  const isEdit = Boolean(product);

  const [title, setTitle] = useState(product?.title || '');
  const [category, setCategory] = useState(product?.category?._id || categories[0]?._id || '');
  const [brand, setBrand] = useState(product?.brand || '');
  const [price, setPrice] = useState(product?.price ?? '');
  const [description, setDescription] = useState(product?.description || '');
  const [inStock, setInStock] = useState(product?.inStock ?? true);
  const [isActive, setIsActive] = useState(product?.isActive ?? true);
  const [isFeatured, setIsFeatured] = useState(product?.isFeatured ?? false);
  const [specs, setSpecs] = useState(product?.specifications?.length ? product.specifications : [{ key: '', value: '' }]);
  const [existingMedia, setExistingMedia] = useState([...(product?.images || []), ...(product?.videos || [])]);
  const [removedMediaIds, setRemovedMediaIds] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [newVideos, setNewVideos] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function updateSpec(i, field, value) {
    setSpecs((s) => s.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));
  }
  function addSpec() {
    setSpecs((s) => [...s, { key: '', value: '' }]);
  }
  function removeSpec(i) {
    setSpecs((s) => s.filter((_, idx) => idx !== i));
  }

  function removeExisting(publicId) {
    setExistingMedia((m) => m.filter((item) => item.public_id !== publicId));
    setRemovedMediaIds((ids) => [...ids, publicId]);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const form = new FormData();
      form.set('title', title);
      form.set('category', category);
      form.set('brand', brand);
      form.set('price', price);
      form.set('description', description);
      form.set('inStock', String(inStock));
      form.set('isActive', String(isActive));
      form.set('isFeatured', String(isFeatured));
      form.set('specifications', JSON.stringify(specs.filter((s) => s.key && s.value)));
      newImages.forEach((file) => form.append('images', file));
      newVideos.forEach((file) => form.append('videos', file));
      if (isEdit) form.set('removedMediaIds', JSON.stringify(removedMediaIds));

      const res = await fetch(isEdit ? `/api/products/${product._id}` : '/api/products', {
        method: isEdit ? 'PUT' : 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save product');

      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Title</label>
          <input className="input" required value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="label">Category</label>
          <select className="input" required value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Brand</label>
          <input className="input" value={brand} onChange={(e) => setBrand(e.target.value)} />
        </div>
        <div>
          <label className="label">Price (₹)</label>
          <input className="input" type="number" min="0" required value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="label">Description</label>
        <textarea className="input" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-ink-700">
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
          In Stock
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-700">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Visible / Active on Site
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-700">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
          Featured on homepage
        </label>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="label mb-0">Specifications</label>
          <button type="button" onClick={addSpec} className="flex items-center gap-1 text-sm font-medium text-circuit-600">
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {specs.map((spec, i) => (
            <div key={i} className="flex gap-2">
              <input className="input" placeholder="Key (e.g. RAM)" value={spec.key} onChange={(e) => updateSpec(i, 'key', e.target.value)} />
              <input className="input" placeholder="Value (e.g. 16GB)" value={spec.value} onChange={(e) => updateSpec(i, 'value', e.target.value)} />
              <button type="button" onClick={() => removeSpec(i)} className="shrink-0 rounded-lg p-2.5 hover:bg-surface">
                <X className="h-4 w-4 text-ink-500" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Photos</label>
        {existingMedia.filter((m) => !m.url?.includes('/video/')).length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {existingMedia
              .filter((m) => !m.url?.match(/\.(mp4|mov|webm)$/i))
              .map((m) => (
                <div key={m.public_id} className="relative h-20 w-20 overflow-hidden rounded-lg border border-border">
                  <Image src={m.url} alt="" fill sizes="80px" className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExisting(m.public_id)}
                    className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setNewImages(Array.from(e.target.files))}
          className="input"
        />
      </div>

      <div>
        <label className="label">Videos (optional)</label>
        <input
          type="file"
          accept="video/*"
          multiple
          onChange={(e) => setNewVideos(Array.from(e.target.files))}
          className="input"
        />
      </div>

      {error && (
        <p className="flex items-center gap-2 text-sm font-medium text-error-500">
          <AlertCircle className="h-4 w-4" /> {error}
        </p>
      )}

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Product'}
      </button>
    </form>
  );
}
