import { ShieldCheck, Wrench, Zap } from 'lucide-react';
import Section from '@/components/Section';
import { BUSINESS, CATEGORIES } from '@/lib/constants';

export const metadata = {
  title: 'About Us',
  description: `Learn about ${BUSINESS.name} — an IT retail & services shop in Balasinor, Gujarat.`,
};

export default function AboutPage() {
  return (
    <Section className="pt-12">
      <h1 className="font-display text-3xl font-bold text-ink-900">About {BUSINESS.name}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-700">
        {BUSINESS.name} is an IT retail & services shop based in {BUSINESS.address.city},{' '}
        {BUSINESS.address.state}. We stock printers, laptops, gaming PCs, CCTV cameras and
        trolley speakers from every major brand, and back it up with genuine after-sales support
        — including on-site CCTV installation.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="card p-6">
          <ShieldCheck className="h-6 w-6 text-circuit-500" />
          <p className="mt-3 font-display text-base font-semibold text-ink-900">Genuine Products</p>
          <p className="mt-1 text-sm text-ink-500">Every product is sourced from authorized brand channels.</p>
        </div>
        <div className="card p-6">
          <Wrench className="h-6 w-6 text-circuit-500" />
          <p className="mt-3 font-display text-base font-semibold text-ink-900">Installation Service</p>
          <p className="mt-1 text-sm text-ink-500">CCTV fitting and setup done by our own team, not outsourced.</p>
        </div>
        <div className="card p-6">
          <Zap className="h-6 w-6 text-circuit-500" />
          <p className="mt-3 font-display text-base font-semibold text-ink-900">Fast Support</p>
          <p className="mt-1 text-sm text-ink-500">Call us directly for quick answers on price, stock and service.</p>
        </div>
      </div>

      <div className="mt-10">
        <p className="font-display text-base font-semibold text-ink-900">What we sell</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <li key={cat.slug} className="chip">{cat.name}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
