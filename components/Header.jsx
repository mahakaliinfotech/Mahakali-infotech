'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS, CATEGORIES as DEFAULT_CATEGORIES } from '@/lib/constants';
import * as Icons from 'lucide-react';

export default function Header({ categories = [] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerCategories = categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Helper to get category icon component dynamically
  const getIconComponent = (cat) => {
    if (cat.icon && typeof cat.icon !== 'string') {
      return cat.icon;
    }
    const iconName = cat.iconName || '';
    const IconComponent = Icons[iconName];
    return IconComponent || Icons.Package;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-paper/80 shadow-card backdrop-blur-xl'
          : 'border-b border-transparent bg-paper/60 backdrop-blur-md'
      }`}
    >
      <div className="container-shop flex h-16 items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center group" id="header-logo">
          <div className="relative h-12 w-44 shrink-0 overflow-hidden transition-opacity duration-200 group-hover:opacity-90">
            <Image
              src="/images/bg2.png"
              alt="Mahakali Infotech"
              fill
              sizes="176px"
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {headerCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="relative rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-all duration-200 hover:text-circuit-500 hover:bg-circuit-50 group"
            >
              {cat.shortName || cat.name}
              <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-circuit-500 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
          <Link
            href="/gallery"
            className="relative rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-all duration-200 hover:text-circuit-500 hover:bg-circuit-50 group"
          >
            Gallery
            <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-circuit-500 transition-transform duration-200 group-hover:scale-x-100" />
          </Link>
          <Link
            href="/about"
            className="relative rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-all duration-200 hover:text-circuit-500 hover:bg-circuit-50 group"
          >
            About
            <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-circuit-500 transition-transform duration-200 group-hover:scale-x-100" />
          </Link>
          <Link
            href="/contact"
            className="relative rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-all duration-200 hover:text-circuit-500 hover:bg-circuit-50 group"
          >
            Contact
            <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-circuit-500 transition-transform duration-200 group-hover:scale-x-100" />
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Desktop Search */}
          <form action="/search" method="get" className="relative max-w-[180px] xl:max-w-[220px]">
            <Icons.Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              name="q"
              placeholder="Search products..."
              className="w-full rounded-xl border border-border bg-surface/50 pl-9 pr-3 py-1.5 text-2xs font-medium text-ink-900 placeholder-ink-400 focus:border-circuit-500 focus:bg-paper focus:outline-none focus:ring-2 focus:ring-circuit-100 transition-all"
            />
          </form>

          <a
            href={`tel:${BUSINESS.phones[0]}`}
            className="btn-call"
            id="header-call-btn"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink-900 transition-all duration-200 hover:bg-circuit-50 hover:text-circuit-500 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          id="mobile-menu-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border bg-paper/95 backdrop-blur-lg lg:hidden"
          >
            <div className="container-shop flex flex-col gap-0.5 py-3">
              {/* Logo row in mobile menu */}
              <div className="flex items-center gap-3 px-3 py-2 mb-2 border-b border-border">
                <div className="relative h-10 w-36 shrink-0 overflow-hidden">
                  <Image
                    src="/images/bg2.png"
                    alt="Mahakali Infotech Logo"
                    fill
                    sizes="144px"
                    className="object-contain object-left"
                  />
                </div>
              </div>

              {/* Mobile Search input */}
              <form action="/search" method="get" onSubmit={() => setOpen(false)} className="relative px-3 mb-3">
                <Icons.Search className="pointer-events-none absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-border bg-surface/50 pl-10 pr-3 py-2 text-xs font-medium text-ink-900 placeholder-ink-400 focus:border-circuit-500 focus:bg-paper focus:outline-none focus:ring-2 focus:ring-circuit-100 transition-all"
                />
              </form>

              {headerCategories.map((cat) => {
                const Icon = getIconComponent(cat);
                return (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition-all hover:bg-circuit-50 hover:text-circuit-500"
                  >
                    <Icon className="h-4 w-4 text-ink-500" />
                    {cat.shortName || cat.name}
                  </Link>
                );
              })}
              <Link
                href="/gallery"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition-all hover:bg-circuit-50 hover:text-circuit-500"
              >
                Gallery
              </Link>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition-all hover:bg-circuit-50 hover:text-circuit-500"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition-all hover:bg-circuit-50 hover:text-circuit-500"
              >
                Contact
              </Link>
              <div className="mt-2 border-t border-border pt-3">
                <a
                  href={`tel:${BUSINESS.phones[0]}`}
                  className="btn-call w-full justify-center"
                  id="mobile-call-btn"
                >
                  <Phone className="h-4 w-4" />
                  Call Now — {BUSINESS.phones[0]}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
