import { ShieldCheck, Wrench, Zap, MapPin, Phone, Mail, Star, Clock } from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import { BUSINESS, CATEGORIES } from '@/lib/constants';

export const metadata = {
  title: `About Us | ${BUSINESS.name} — IT Shop in Balasinor`,
  description: `Learn about ${BUSINESS.name} — a trusted IT retail & services shop in Balasinor, Gujarat. Genuine products, CCTV installation, and fast support.`,
  openGraph: {
    title: `About ${BUSINESS.name}`,
    description: `Trusted IT & electronics shop in Balasinor, Gujarat since years. Printers, laptops, gaming PCs, CCTV, and more.`,
  },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Genuine Products',
    desc: 'Every product is sourced from authorized brand channels — zero compromise on authenticity.',
    gradient: 'from-circuit-500 to-circuit-600',
  },
  {
    icon: Wrench,
    title: 'CCTV Installation',
    desc: 'CCTV fitting done by our own trained team, with remote access setup and full testing.',
    gradient: 'from-electric-500 to-electric-600',
  },
  {
    icon: Zap,
    title: 'Fast Support',
    desc: 'Call us for quick answers on price, stock, repairs and service — we pick up.',
    gradient: 'from-amber-500 to-amber-400',
  },
  {
    icon: Star,
    title: 'Local Trust',
    desc: 'Serving Balasinor and nearby areas for years — a name the community relies on.',
    gradient: 'from-circuit-600 to-electric-500',
  },
];

const HIGHLIGHTS = [
  { value: '500+', label: 'Products in Stock' },
  { value: '6', label: 'Product Categories' },
  { value: '2', label: 'Phone Lines' },
  { value: '1', label: 'Trusted Local Shop' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border hero-bg grid-bg">
        <div className="container-shop py-14 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2 text-xs text-ink-500 mb-4">
              <a href="/" className="hover:text-circuit-500 transition-colors">Home</a>
              <span>/</span>
              <span className="text-ink-900 font-medium">About Us</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl lg:text-5xl">
              About{' '}
              <span className="gradient-text">{BUSINESS.name}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">
              {BUSINESS.name} is a trusted IT retail and services shop based in{' '}
              {BUSINESS.address.city}, {BUSINESS.address.state}. We stock printers, laptops,
              gaming PCs, CCTV cameras and trolley speakers from every major brand, backed up
              with genuine after-sales support — including on-site CCTV installation.
            </p>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-4">
              {HIGHLIGHTS.map((h) => (
                <div key={h.label} className="card px-5 py-4 text-center min-w-[110px]">
                  <p className="font-display text-2xl font-bold gradient-text">{h.value}</p>
                  <p className="mt-0.5 text-xs text-ink-500">{h.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Values */}
      <Section className="py-14 sm:py-18">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            Why customers choose us
          </h2>
          <p className="mt-2 text-ink-500 max-w-xl">
            We&apos;re not just a product store — we&apos;re a service partner.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07}>
              <div className="card group relative h-full overflow-hidden p-6 hover:shadow-glow">
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${v.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${v.gradient} shadow-glow transition-transform duration-300 group-hover:scale-110`}>
                  <v.icon className="h-5 w-5 text-white" />
                </div>
                <p className="font-display text-base font-semibold text-ink-900">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* What we sell */}
      <section className="border-t border-border bg-surface py-14 sm:py-18">
        <div className="container-shop">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
              What we sell
            </h2>
            <p className="mt-2 text-ink-500">Browse our product categories:</p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.06}>
                <Link
                  href={`/${cat.slug}`}
                  className="card group flex flex-col items-center gap-3 p-5 text-center hover:shadow-glow hover:-translate-y-1"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-circuit-50 transition-all duration-300 group-hover:bg-circuit-500">
                    <cat.icon className="h-5 w-5 text-circuit-500 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <span className="text-xs font-semibold text-ink-700 group-hover:text-circuit-600 transition-colors">
                    {cat.shortName}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact info */}
      <section className="border-t border-border py-14 sm:py-18">
        <div className="container-shop">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
                Visit or Contact Us
              </h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-circuit-50">
                    <MapPin className="h-4.5 w-4.5 text-circuit-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-900">Address</p>
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 text-sm text-ink-500 hover:text-circuit-500 transition-colors"
                    >
                      {BUSINESS.address.full}
                    </a>
                  </div>
                </div>

                {BUSINESS.phones.map((phone) => (
                  <div key={phone} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-circuit-50">
                      <Phone className="h-4.5 w-4.5 text-circuit-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-900">Phone</p>
                      <a
                        href={`tel:${phone}`}
                        className="text-sm text-ink-500 hover:text-circuit-500 transition-colors"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>
                ))}

                {BUSINESS.emails.map((email) => (
                  <div key={email} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-circuit-50">
                      <Mail className="h-4.5 w-4.5 text-circuit-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-900">Email</p>
                      <a
                        href={`mailto:${email}`}
                        className="text-sm text-ink-500 hover:text-circuit-500 transition-colors break-all"
                      >
                        {email}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-circuit-50">
                    <Clock className="h-4.5 w-4.5 text-circuit-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-900">Hours</p>
                    <p className="text-sm text-ink-500">Mon – Sat: 9:00 AM – 8:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="btn-primary"
                  id="about-contact-btn"
                >
                  Send an Enquiry
                </Link>
              </div>
            </Reveal>

            {/* Map */}
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-border shadow-card h-80 lg:h-full min-h-[280px]">
                <iframe
                  title="Mahakali Infotech location map"
                  src={BUSINESS.mapsEmbedSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
