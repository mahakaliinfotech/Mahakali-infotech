'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, LayoutDashboard, Package, FolderTree, Inbox, Camera, LogOut } from 'lucide-react';
import clsx from 'clsx';

const LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/gallery', label: 'CCTV Gallery', icon: Camera },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
];

export default function AdminLayoutClient({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  const NavLinks = ({ onClick }) => (
    <nav className="space-y-1 p-3">
      {LINKS.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onClick}
            className={clsx(
              'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
              active
                ? 'bg-circuit-50 text-circuit-700 shadow-sm'
                : 'text-ink-700 hover:bg-surface hover:text-ink-900'
            )}
          >
            <Icon className={clsx('h-4.5 w-4.5', active ? 'text-circuit-500' : 'text-ink-500')} />
            <span>{label}</span>
            {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-circuit-500" />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-paper sticky top-0 h-screen">
        <div className="flex items-center gap-3 border-b border-border px-4 py-4.5">
          <div className="relative h-12 w-44 shrink-0 overflow-hidden">
            <Image
              src="/images/bg2.png"
              alt="Mahakali Infotech"
              fill
              sizes="176px"
              className="object-contain object-left"
              priority
            />
          </div>
        </div>
        <div className="flex-grow overflow-y-auto">
          <NavLinks />
        </div>
        <div className="border-t border-border p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-error-50 hover:text-error-500 transition-all duration-150"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <header className="lg:hidden flex items-center justify-between border-b border-border bg-paper px-4 py-3 sticky top-0 z-40">
          <Link href="/admin" className="flex items-center">
            <div className="relative h-9 w-32 shrink-0 overflow-hidden">
              <Image
                src="/images/bg2.png"
                alt="Mahakali Infotech"
                fill
                sizes="128px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl border border-border p-2 hover:bg-surface text-ink-900 focus:outline-none"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {/* Page content wrapper */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={clsx(
          'fixed bottom-0 top-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col bg-paper border-r border-border shadow-2xl transition-transform duration-300 ease-out lg:hidden',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="relative h-9 w-32 shrink-0 overflow-hidden">
            <Image
              src="/images/bg2.png"
              alt="Mahakali Infotech"
              fill
              sizes="128px"
              className="object-contain object-left"
              priority
            />
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 hover:bg-surface text-ink-600 focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto">
          <NavLinks onClick={() => setSidebarOpen(false)} />
        </div>

        <div className="border-t border-border p-3">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              handleLogout();
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-error-50 hover:text-error-500 transition-all"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
