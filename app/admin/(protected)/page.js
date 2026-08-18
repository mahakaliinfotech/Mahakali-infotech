import Link from 'next/link';
import { Package, FolderTree, Inbox, Camera } from 'lucide-react';
import { getDashboardCounts } from '@/lib/data';

export default async function AdminDashboardPage() {
  const counts = await getDashboardCounts();

  const cards = [
    { label: 'Total Products', value: counts.products, icon: Package, href: '/admin/products' },
    { label: 'Total Categories', value: counts.categories, icon: FolderTree, href: '/admin/categories' },
    { label: 'CCTV Projects', value: counts.projects, icon: Camera, href: '/admin/gallery' },
    { label: 'New Enquiries', value: counts.newEnquiries, icon: Inbox, href: '/admin/enquiries' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-500">A quick overview of your store.</p>

      <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="card flex items-center gap-4 p-5 hover:shadow-glow transition-all duration-300">
            <div className="rounded-xl bg-circuit-50 p-3 shrink-0">
              <card.icon className="h-5 w-5 text-circuit-500" />
            </div>
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-bold text-ink-900 leading-none">{card.value}</p>
              <p className="text-xs sm:text-sm text-ink-500 mt-1 truncate">{card.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/products/new" className="btn-primary py-2 px-4 text-xs">Add Product</Link>
        <Link href="/admin/categories" className="btn-outline py-2 px-4 text-xs">Manage Categories</Link>
        <Link href="/admin/gallery" className="btn-outline py-2 px-4 text-xs">Manage CCTV Gallery</Link>
        <Link href="/admin/enquiries" className="btn-outline py-2 px-4 text-xs">View Enquiries</Link>
      </div>
    </div>
  );
}
