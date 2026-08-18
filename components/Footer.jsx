import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { BUSINESS, CATEGORIES as DEFAULT_CATEGORIES } from '@/lib/constants';
import * as Icons from 'lucide-react';

export default function Footer({ categories = [] }) {
  const year = new Date().getFullYear();
  const footerCategories = categories.length > 0 ? categories : DEFAULT_CATEGORIES;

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
    <footer className="border-t border-border dark-section-bg">
      {/* Top grid section */}
      <div className="container-shop grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="mb-4">
            <div className="relative h-14 w-52 overflow-hidden">
              <Image
                src="/images/bg2.png"
                alt="Mahakali Infotech"
                fill
                sizes="208px"
                className="object-contain object-left brightness-0 invert"
              />
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-300 max-w-xs">{BUSINESS.tagline}</p>

          {/* Phones */}
          <div className="mt-5 flex flex-col gap-2">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-circuit-400"
              >
                <Phone className="h-3.5 w-3.5 text-circuit-400 shrink-0" />
                {phone}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Categories
          </p>
          <ul className="space-y-2.5 text-sm">
            {footerCategories.map((cat) => {
              const Icon = getIconComponent(cat);
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="flex items-center gap-2 text-slate-300 transition-colors hover:text-circuit-400 group"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-circuit-400 transition-colors" />
                    {cat.shortName || cat.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Pages */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Pages
          </p>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Home', href: '/' },
              { label: 'CCTV Gallery', href: '/gallery' },
              { label: 'About Us', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-300 transition-colors hover:text-circuit-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Get In Touch
          </p>
          <ul className="space-y-3 text-sm">
            {BUSINESS.emails.map((email) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-slate-300 transition-colors hover:text-circuit-400 break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-circuit-400" />
                  {email}
                </a>
              </li>
            ))}
            <li>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-slate-300 transition-colors hover:text-circuit-400"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-circuit-400" />
                <span>{BUSINESS.address.full}</span>
                <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 opacity-50" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-shop flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Balasinor, Gujarat 388255 · India
          </p>
        </div>
      </div>
    </footer>
  );
}
