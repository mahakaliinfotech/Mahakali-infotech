import Link from 'next/link';
import Image from 'next/image';
import { Phone, ArrowRight, ShieldCheck, Wrench, Zap, Award, Star, Users, MapPin, ChevronRight } from 'lucide-react';
import Section from '@/components/Section';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import Marquee from '@/components/Marquee';
import { BUSINESS, CATEGORIES } from '@/lib/constants';
import { getFeaturedProductsByCategorySlug } from '@/lib/data';

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Genuine Products',
    desc: 'All major brands, 100% genuine — no fakes, no compromises.',
    color: 'from-circuit-500 to-circuit-600',
  },
  {
    icon: Wrench,
    title: 'CCTV Installation',
    desc: 'On-site CCTV fitting and setup service, not just the hardware.',
    color: 'from-electric-500 to-electric-600',
  },
  {
    icon: Zap,
    title: 'Quick Support',
    desc: 'Fast response for repairs, replacements and product queries.',
    color: 'from-amber-500 to-amber-400',
  },
  {
    icon: Award,
    title: 'Trusted Locally',
    desc: 'A name Balasinor relies on for IT products and service.',
    color: 'from-circuit-600 to-electric-500',
  },
];

const STATS = [
  { value: '500+', label: 'Products', icon: Star },
  { value: '5+', label: 'Years Serving', icon: Award },
  { value: '2', label: 'Phone Lines', icon: Phone },
  { value: 'Balasinor', label: 'Gujarat, India', icon: MapPin },
];

export default async function HomePage() {
  const featuredByCategory = await Promise.all(
    CATEGORIES.map(async (cat) => ({
      category: cat,
      products: await getFeaturedProductsByCategorySlug(cat.slug, 3),
    }))
  );
  const anyFeatured = featuredByCategory.some((f) => f.products.length > 0);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden hero-bg grid-bg">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-circuit-500/8 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-electric-500/6 blur-3xl" />

        <div className="container-shop relative py-20 sm:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: copy */}
            <Reveal>
              <span className="chip-glow">
                <Zap className="h-3 w-3" />
                IT Products &amp; Electronics · Balasinor, Gujarat
              </span>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
                Everything IT,{' '}
                <span className="gradient-text">from one trusted</span>{' '}
                shop in Balasinor
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
                Printers, laptops, gaming PCs, CCTV cameras and trolley speakers — genuine
                products from every major brand, plus CCTV installation service and
                friendly, fast support.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#featured"
                  className="shimmer-btn btn text-white shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5"
                  id="hero-browse-btn"
                >
                  Browse Products <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${BUSINESS.phones[0]}`}
                  className="btn border border-border bg-paper text-ink-900 hover:bg-surface hover:-translate-y-0.5"
                  id="hero-call-btn"
                >
                  <Phone className="h-4 w-4 text-circuit-500" /> Call Now
                </a>
              </div>

              {/* Trust pills */}
              <div className="mt-8 flex flex-wrap gap-2">
                {['100% Genuine', 'CCTV Installation', 'Fast Support', 'Local Shop'].map((tag) => (
                  <span key={tag} className="chip">
                    <span className="h-1.5 w-1.5 rounded-full bg-circuit-500" />
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Right: decorative card */}
            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-circuit-500/20 to-electric-500/20 blur-xl" />

                <div className="relative overflow-hidden rounded-3xl border border-border bg-paper shadow-card-hover">
                  {/* Top gradient bar */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-circuit-500 via-electric-500 to-amber-500" />

                  <div className="p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl shadow-glow animate-float">
                      <Image
                        src="/images/fevicon.png"
                        alt="Mahakali Infotech"
                        fill
                        sizes="48px"
                        className="object-contain"
                        priority
                      />
                    </div>
                      <div>
                        <p className="font-display text-lg font-bold text-ink-900">{BUSINESS.name}</p>
                        <p className="text-xs text-ink-500">Balasinor, Gujarat</p>
                      </div>
                    </div>

                    {/* Category grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {CATEGORIES.slice(0, 6).map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/category/${cat.slug}`}
                          className="group flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5 text-xs font-medium text-ink-700 transition-all hover:border-circuit-200 hover:bg-circuit-50 hover:text-circuit-600"
                        >
                          <cat.icon className="h-3.5 w-3.5 shrink-0 text-ink-500 group-hover:text-circuit-500 transition-colors" />
                          <span className="truncate">{cat.shortName}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl bg-gradient-to-r from-circuit-50 to-electric-400/5 p-3">
                      <p className="text-xs font-medium text-ink-700">{BUSINESS.tagline}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ───────────────────────────────────────────────── */}
      <div className="border-y border-border bg-surface">
        <div className="container-shop">
          <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.05}>
                <div className="stat-item text-center">
                  <div className="mb-1 flex items-center justify-center gap-1.5">
                    <stat.icon className="h-4 w-4 text-circuit-500" />
                    <span className="font-display text-2xl font-bold text-ink-900">{stat.value}</span>
                  </div>
                  <p className="text-xs text-ink-500">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured products ──────────────────────────────────────────── */}
      <div id="featured">
        {anyFeatured ? (
          featuredByCategory
            .filter((f) => f.products.length > 0)
            .map(({ category, products }) => (
              <Section key={category.slug} className="border-t border-border py-12 sm:py-16">
                <Reveal>
                  <div className="mb-8 flex items-end justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-circuit-500 to-electric-500 shadow-glow">
                        <category.icon className="h-4.5 w-4.5 text-white" />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-ink-900">{category.name}</h2>
                        <p className="text-xs text-ink-500 mt-0.5">{category.description}</p>
                      </div>
                    </div>
                    <Link
                      href={`/${category.slug}`}
                      className="group flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold text-circuit-600 transition-all hover:border-circuit-200 hover:bg-circuit-50"
                    >
                      View All <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </Reveal>
                <Marquee products={products} categorySlug={category.slug} />
              </Section>
            ))
        ) : (
          <Section className="border-t border-border">
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-circuit-50">
                <Zap className="h-8 w-8 text-circuit-500" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-900">Products Coming Soon</p>
                <p className="mt-1 text-sm text-ink-500">
                  Featured products will appear here shortly — check back soon.
                </p>
              </div>
            </div>
          </Section>
        )}
      </div>

      {/* ── Why choose us ─────────────────────────────────────────────── */}
      <section className="border-t border-border bg-gradient-to-b from-surface to-paper py-16 sm:py-20">
        <div className="container-shop">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="chip-glow">
                <Award className="h-3 w-3" />
                Why Mahakali Infotech
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                Your trusted IT partner
              </h2>
              <p className="mt-3 text-ink-500">
                Serving Balasinor with genuine products, expert advice and on-site installation since day one.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="card group relative h-full overflow-hidden p-6 hover:shadow-glow">
                  {/* Top accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${point.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                  <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${point.color} shadow-glow transition-transform duration-300 group-hover:scale-110`}>
                    <point.icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="font-display text-base font-semibold text-ink-900">{point.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{point.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CCTV Service Banner ────────────────────────────────────────── */}
      <section className="border-t border-border py-12 sm:py-14">
        <div className="container-shop">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-circuit-600 to-circuit-700 p-8 sm:p-10 shadow-glow-lg">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10 grid-bg" />
              <div className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full bg-electric-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-circuit-400/20 blur-3xl" />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    <Wrench className="h-3 w-3" />
                    Installation Service
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    CCTV Camera Installation &amp; Fitting
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-circuit-100">
                    We don&apos;t just sell CCTV cameras — our team installs and configures them at your home or shop.
                    Full setup, cable management and remote access configuration included.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <Link
                    href="/cctv-cameras"
                    className="btn-glass whitespace-nowrap"
                    id="cctv-cta-btn"
                  >
                    View CCTV Cameras <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`tel:${BUSINESS.phones[0]}`}
                    className="text-center text-xs text-circuit-100 hover:text-white transition-colors"
                  >
                    Call {BUSINESS.phones[0]} for installation enquiry
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────────────── */}
      <section className="border-t border-border dark-section-bg py-16 sm:py-20">
        <div className="container-shop">
          <Reveal>
            <div className="relative mx-auto max-w-2xl text-center">
              {/* Glow */}
              <div className="pointer-events-none absolute inset-0 -z-10 m-auto h-32 w-32 rounded-full bg-circuit-500/20 blur-3xl" />

              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-circuit-500/20 border border-circuit-500/30">
                <Phone className="h-7 w-7 text-circuit-400" />
              </div>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Have a question?
              </h2>
              <p className="mt-4 text-ink-300">
                Call us directly or send an enquiry — we&apos;re happy to help with product selection,
                pricing or CCTV installation bookings.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="shimmer-btn btn text-white shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5"
                  id="contact-cta-btn"
                >
                  Send an Enquiry <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${BUSINESS.phones[0]}`}
                  className="btn border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5"
                  id="contact-call-btn"
                >
                  <Phone className="h-4 w-4" /> {BUSINESS.phones[0]}
                </a>
              </div>

              {/* Second phone */}
              <p className="mt-4 text-xs text-ink-500">
                Also reachable at{' '}
                <a href={`tel:${BUSINESS.phones[1]}`} className="text-ink-400 hover:text-white transition-colors">
                  {BUSINESS.phones[1]}
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
