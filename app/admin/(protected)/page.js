import Link from 'next/link';
import { Package, FolderTree, Inbox } from 'lucide-react';
import { getDashboardCounts } from '@/lib/data';

export default async function AdminDashboardPage() {
  const counts = await getDashboardCounts();

  const cards = [
    { label: 'Total Products', value: counts.products, icon: Package, href: '/admin/products' },
    { label: 'Total Categories', value: counts.categories, icon: FolderTree, href: '/admin/categories' },
    { label: 'New Enquiries', value: counts.newEnquiries, icon: Inbox, href: '/admin/enquiries' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-500">A quick overview of your store.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="card flex items-center gap-4 p-5">
            <div className="rounded-xl bg-circuit-50 p-3">
              <card.icon className="h-5 w-5 text-circuit-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-ink-900">{card.value}</p>
              <p className="text-sm text-ink-500">{card.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/products/new" className="btn-primary">Add Product</Link>
        <Link href="/admin/categories" className="btn-outline">Manage Categories</Link>
        <Link href="/admin/enquiries" className="btn-outline">View Enquiries</Link>
      </div>
    </div>
  );
}
