'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, X } from 'lucide-react';
import Badge from '@/components/Badge';

const STATUS_TONE = { new: 'circuit', contacted: 'success', closed: 'neutral' };

export default function EnquiriesTable({ enquiries }) {
  const router = useRouter();
  const [active, setActive] = useState(null);
  const [busyId, setBusyId] = useState(null);

  async function updateStatus(id, status) {
    setBusyId(id);
    await fetch(`/api/enquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setBusyId(null);
    router.refresh();
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
      <table className="w-full min-w-[760px] text-sm">
        <thead>
          <tr className="border-b border-border bg-surface text-left text-xs font-semibold uppercase text-ink-500">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Message</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e._id} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-medium text-ink-900">{e.name}</td>
              <td className="px-4 py-3 text-ink-500">{e.phone}</td>
              <td className="px-4 py-3 text-ink-500">{e.productInterest?.title || '—'}</td>
              <td className="px-4 py-3 text-ink-500">{new Date(e.createdAt).toLocaleDateString('en-IN')}</td>
              <td className="px-4 py-3">
                <select
                  className="input w-auto py-1.5 text-xs"
                  value={e.status}
                  disabled={busyId === e._id}
                  onChange={(ev) => updateStatus(e._id, ev.target.value)}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </td>
              <td className="px-4 py-3 text-right">
                <button type="button" onClick={() => setActive(e)} className="rounded-lg p-2 hover:bg-surface">
                  <Eye className="h-4 w-4 text-ink-500" />
                </button>
              </td>
            </tr>
          ))}
          {enquiries.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center text-ink-500">No enquiries yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-md rounded-2xl bg-paper p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-base font-semibold text-ink-900">{active.name}</p>
                <Badge tone={STATUS_TONE[active.status]} className="mt-1">{active.status}</Badge>
              </div>
              <button type="button" onClick={() => setActive(null)} className="rounded-lg p-1 hover:bg-surface">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-700">{active.message}</p>
            <div className="mt-4 space-y-1 text-xs text-ink-500">
              <p>Phone: {active.phone}</p>
              {active.email && <p>Email: {active.email}</p>}
              {active.productInterest?.title && <p>Product: {active.productInterest.title}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
