import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { JsonLd } from '@/components/ui/JsonLd';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { SITE_CONFIG } from '@/data/navigation';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'Aurexon Technologies | Growth, Web & ERP Engineering',
    template: '%s',
  },
  description:
    'Aurexon Technologies unifies Meta & Google performance marketing, custom websites, WhatsApp Business API bots, ERP management, and live KPI dashboards.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: 'Aurexon Technologies | Build · Innovate · Grow',
    description:
      'End-to-end growth engineering, bespoke websites, WhatsApp Business API bots, ERP management, and executive KPI dashboards.',
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Aurexon Technologies obsidian and champagne-gold architectural emblem',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurexon Technologies | Growth, Web & ERP Engineering',
    description:
      'Unified performance marketing, web engineering, WhatsApp API automation, and custom ERP systems.',
    images: ['/images/hero-landscape.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'EeqLucmNQdvThq4E716fBg644uGDXwR8Jus9My2NNcQ',
  },
};

const ORGANIZATION_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.brandName,
  url: SITE_CONFIG.siteUrl,
  logo: `${SITE_CONFIG.siteUrl}/icon.png`,
  email: SITE_CONFIG.email,
  slogan: SITE_CONFIG.tagline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '401, Shreeji, 4th Floor, Vasna Road',
    addressLocality: 'Vadodara',
    addressRegion: 'Gujarat',
    postalCode: '391410',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'AE', 'GB', 'US'],
  knowsAbout: [
    'Performance Marketing',
    'Social Media Marketing',
    'Branding and Creative',
    'Website Development',
    'WhatsApp Business API Automation',
    'ERP Implementation and Management',
    'Custom Business Intelligence Dashboards',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-pearl antialiased">
        <JsonLd data={ORGANIZATION_SCHEMA} />
        <SmoothScrollProvider>
          <ScrollProgress />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
