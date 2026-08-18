import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import { BUSINESS } from '@/lib/constants';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS.name} — IT Products & Electronics in Balasinor`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.description,
  keywords: [
    'IT products Balasinor',
    'printer shop Balasinor',
    'laptop shop Balasinor',
    'CCTV camera dealer Balasinor',
    'gaming PC Balasinor',
    'Mahakali Infotech',
  ],
  openGraph: {
    title: BUSINESS.name,
    description: BUSINESS.description,
    url: siteUrl,
    siteName: BUSINESS.name,
    locale: 'en_IN',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#2f6feb',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  description: BUSINESS.description,
  telephone: BUSINESS.phones.map((p) => `+91${p}`),
  email: BUSINESS.emails[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address.line1,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.pincode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng,
  },
  url: siteUrl,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
