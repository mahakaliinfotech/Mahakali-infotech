import { Suspense } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Section from '@/components/Section';
import ContactForm from '@/components/ContactForm';
import { BUSINESS } from '@/lib/constants';

export const metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${BUSINESS.name} in Balasinor, Gujarat — call, email, or send an enquiry.`,
};

export default function ContactPage() {
  return (
    <Section className="pt-12">
      <h1 className="font-display text-3xl font-bold text-ink-900">Contact Us</h1>
      <p className="mt-2 max-w-xl text-sm text-ink-500">
        Questions about a product, price, or the CCTV installation service? Reach out — we usually respond the same day.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <h2 className="font-display text-sm font-semibold text-ink-900">Reach us directly</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-700">
              {BUSINESS.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone}`} className="flex items-center gap-2.5 hover:text-circuit-500">
                    <Phone className="h-4 w-4 text-circuit-500" /> {phone}
                  </a>
                </li>
              ))}
              {BUSINESS.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="flex items-center gap-2.5 hover:text-circuit-500">
                    <Mail className="h-4 w-4 text-circuit-500" /> {email}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-circuit-500"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-circuit-500" /> {BUSINESS.address.full}
                </a>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Mahakali Infotech location"
              src={BUSINESS.mapsEmbedSrc}
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
