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
    'trolley speaker Balasinor',
    'Mahakali Infotech',
    'computer shop Balasinor Gujarat',
  ],
  authors: [{ name: BUSINESS.name, url: siteUrl }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  icons: {
    icon: [
      { url: '/images/fevicon.png', sizes: 'any', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/images/fevicon.png',
  },
  openGraph: {
    title: `${BUSINESS.name} — IT Products & Electronics in Balasinor`,
    description: BUSINESS.description,
    url: siteUrl,
    siteName: BUSINESS.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/fevicon.png',
        width: 400,
        height: 400,
        alt: `${BUSINESS.name} Logo`,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: `${BUSINESS.name} — IT Products & Electronics in Balasinor`,
    description: BUSINESS.description,
    images: ['/images/fevicon.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: '#2f6feb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  description: BUSINESS.description,
  image: `${siteUrl}/images/fevicon.png`,
  logo: `${siteUrl}/images/fevicon.png`,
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
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '10:00',
      closes: '17:00',
    },
  ],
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
