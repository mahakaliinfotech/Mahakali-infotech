import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { BUSINESS, CATEGORIES } from '@/lib/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border dark-section-bg">
      {/* Top grid section */}
      <div className="container-shop grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <Image
                src="/images/fevicon.png"
                alt="Mahakali Infotech Logo"
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <p className="font-display text-lg font-bold text-white">{BUSINESS.name}</p>
          </div>
          <p className="text-sm leading-relaxed text-ink-400 max-w-xs">{BUSINESS.tagline}</p>

          {/* Phones */}
          <div className="mt-5 flex flex-col gap-2">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-circuit-400"
              >
                <Phone className="h-3.5 w-3.5 text-circuit-500 shrink-0" />
                {phone}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink-500">
            Categories
          </p>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/${cat.slug}`}
                  className="flex items-center gap-2 text-ink-400 transition-colors hover:text-circuit-400 group"
                >
                  <cat.icon className="h-3.5 w-3.5 shrink-0 text-ink-600 group-hover:text-circuit-500 transition-colors" />
                  {cat.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Pages */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink-500">
            Pages
          </p>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-400 transition-colors hover:text-circuit-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink-500">
            Get In Touch
          </p>
          <ul className="space-y-3 text-sm">
            {BUSINESS.emails.map((email) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-ink-400 transition-colors hover:text-circuit-400 break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-circuit-500" />
                  {email}
                </a>
              </li>
            ))}
            <li>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-ink-400 transition-colors hover:text-circuit-400"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-circuit-500" />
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
          <p className="text-xs text-ink-600">
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-600">
            Balasinor, Gujarat 388255 · India
          </p>
        </div>
      </div>
    </footer>
  );
}
