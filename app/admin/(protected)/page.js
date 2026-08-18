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
      <p className="mt-1 text-sm text-ink-500">Quick overview and administration hub of Mahakali Infotech.</p>

      <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link 
            key={card.label} 
            href={card.href} 
            className="card group flex items-center gap-4 p-6 hover:-translate-y-1 hover:shadow-glow bg-paper border border-border transition-all duration-300"
          >
            <div className="rounded-2xl bg-circuit-50 group-hover:bg-circuit-500 p-4 shrink-0 transition-colors duration-300">
              <card.icon className="h-6 w-6 text-circuit-500 group-hover:text-white transition-colors duration-300" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-ink-900 leading-none">{card.value}</p>
              <p className="text-xs sm:text-sm font-semibold text-ink-600 mt-1 truncate">{card.label}</p>
              <span className="text-2xs font-extrabold text-circuit-500 mt-2 block group-hover:translate-x-1 transform transition-transform duration-200">
                View &amp; Edit &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 border-t border-border pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-400 mb-4">Quick Actions</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/products/new" className="btn-primary py-2.5 px-5 text-xs shadow-glow">Add New Product</Link>
          <Link href="/admin/categories" className="btn-outline py-2.5 px-5 text-xs bg-paper">Manage Categories</Link>
          <Link href="/admin/gallery" className="btn-outline py-2.5 px-5 text-xs bg-paper">Manage CCTV Gallery</Link>
          <Link href="/admin/enquiries" className="btn-outline py-2.5 px-5 text-xs bg-paper">View Enquiries</Link>
        </div>
      </div>
    </div>
  );
}
