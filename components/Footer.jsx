import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS, CATEGORIES } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-shop grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-ink-900">{BUSINESS.name}</p>
          <p className="mt-2 max-w-xs text-sm text-ink-500">{BUSINESS.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink-900">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-500">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/${cat.slug}`} className="hover:text-circuit-500">
                  {cat.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="hover:text-circuit-500">About</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-circuit-500">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink-900">Contact</p>
          <ul className="mt-3 space-y-2.5 text-sm text-ink-500">
            {BUSINESS.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-circuit-500">
                  <Phone className="h-4 w-4 shrink-0" /> {phone}
                </a>
              </li>
            ))}
            {BUSINESS.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-circuit-500">
                  <Mail className="h-4 w-4 shrink-0" /> {email}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink-900">Visit Us</p>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-start gap-2 text-sm text-ink-500 hover:text-circuit-500"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {BUSINESS.address.full}
          </a>
        </div>
      </div>

      <div className="border-t border-border py-6">
        <p className="container-shop text-center text-xs text-ink-500">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
