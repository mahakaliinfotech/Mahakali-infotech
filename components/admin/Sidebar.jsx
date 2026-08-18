'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, FolderTree, Inbox, LogOut } from 'lucide-react';
import clsx from 'clsx';

const LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-border bg-paper">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-4">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src="/images/fevicon.png"
            alt="Mahakali Infotech"
            fill
            sizes="36px"
            className="object-contain"
            priority
          />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-ink-900 leading-tight">Mahakali Infotech</p>
          <p className="text-xs text-ink-500">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {LINKS.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-circuit-50 text-circuit-700 shadow-sm'
                  : 'text-ink-700 hover:bg-surface hover:text-ink-900'
              )}
            >
              <Icon className={clsx('h-4 w-4', active ? 'text-circuit-500' : 'text-ink-500')} />
              {label}
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-circuit-500" />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-error-50 hover:text-error-500 transition-all duration-150"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
