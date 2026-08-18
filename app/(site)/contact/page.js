import { Suspense } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2 } from 'lucide-react';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { BUSINESS } from '@/lib/constants';

export const metadata = {
  title: `Contact Us | ${BUSINESS.name} — Balasinor`,
  description: `Contact ${BUSINESS.name} in Balasinor, Gujarat — call, WhatsApp, email, or send an online enquiry. We respond the same day.`,
  openGraph: {
    title: `Contact — ${BUSINESS.name}`,
    description: `Reach out to ${BUSINESS.name} for product enquiries, CCTV installation bookings or general questions.`,
  },
};

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Call / WhatsApp',
    lines: BUSINESS.phones.map((p) => ({ text: p, href: `tel:${p}` })),
    gradient: 'from-circuit-500 to-circuit-600',
  },
  {
    icon: Mail,
    label: 'Email Us',
    lines: BUSINESS.emails.map((e) => ({ text: e, href: `mailto:${e}` })),
    gradient: 'from-electric-500 to-electric-600',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    lines: [{ text: BUSINESS.address.full, href: BUSINESS.mapsUrl, external: true }],
    gradient: 'from-amber-500 to-amber-400',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    lines: [
      { text: 'Mon – Sat: 9:00 AM – 8:00 PM', href: null },
      { text: 'Sunday: 10:00 AM – 5:00 PM', href: null },
    ],
    gradient: 'from-circuit-600 to-electric-500',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border hero-bg grid-bg">
        <div className="container-shop py-12 sm:py-16">
          <Reveal>
            <div className="flex items-center gap-2 text-xs text-ink-500 mb-4">
              <a href="/" className="hover:text-circuit-500 transition-colors">Home</a>
              <span>/</span>
              <span className="text-ink-900 font-medium">Contact</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-circuit-500 to-electric-500 shadow-glow">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl lg:text-4xl">
                  Get in Touch
                </h1>
                <p className="mt-1 text-sm text-ink-500">
                  Questions about products, prices or CCTV installation? We respond same-day.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Section className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">

          {/* Form */}
          <div className="lg:col-span-3">
            <Reveal>
              <div className="card overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-circuit-500 via-electric-500 to-amber-500" />
                <div className="p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-ink-900">
                    Send an Enquiry
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-500">
                    Fill in the form and we&apos;ll get back to you via phone or email.
                  </p>

                  <div className="mt-6">
                    <Suspense fallback={
                      <div className="flex items-center justify-center py-8">
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-circuit-500 border-t-transparent" />
                      </div>
                    }>
                      <ContactForm />
                    </Suspense>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Trust note */}
            <Reveal delay={0.06}>
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-success-50 bg-success-50 p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" />
                <p className="text-xs leading-relaxed text-ink-700">
                  Your enquiry is saved securely and emailed to our team immediately.
                  We typically respond within a few hours during business hours.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Contact details sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <Reveal delay={0.08}>
              <h2 className="font-display text-lg font-bold text-ink-900">
                Contact Details
              </h2>
            </Reveal>

            {CONTACT_ITEMS.map((item, i) => (
              <Reveal key={item.label} delay={0.08 + i * 0.06}>
                <div className="card p-5 hover:shadow-glow group">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-glow transition-transform duration-300 group-hover:scale-105`}>
                      <item.icon className="h-4.5 w-4.5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{item.label}</p>
                      <div className="mt-1.5 space-y-1">
                        {item.lines.map((line) =>
                          line.href ? (
                            <a
                              key={line.text}
                              href={line.href}
                              target={line.external ? '_blank' : undefined}
                              rel={line.external ? 'noopener noreferrer' : undefined}
                              className="block text-sm font-medium text-ink-900 hover:text-circuit-500 transition-colors break-all"
                            >
                              {line.text}
                            </a>
                          ) : (
                            <p key={line.text} className="text-sm text-ink-700">{line.text}</p>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Map */}
            <Reveal delay={0.32}>
              <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                <iframe
                  title="Mahakali Infotech location"
                  src={BUSINESS.mapsEmbedSrc}
                  width="100%"
                  height="220"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
