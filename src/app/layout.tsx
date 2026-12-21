import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileAppDock } from '@/components/layout/MobileAppDock';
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#E2E4DB',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'Aurexon Technologies | Growth, Web & ERP Engineering',
    template: '%s',
  },
  description:
    'Aurexon Technologies unifies Meta & Google performance marketing, custom websites, WhatsApp Business API bots, ERP management, and live KPI dashboards.',
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Aurexon Technologies — Growth, Web & ERP Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurexon Technologies | Growth, Web & ERP Engineering',
    description:
      'Unified performance marketing, web engineering, WhatsApp API automation, and custom ERP systems.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'EeqLucmNQdvThq4E716fBg644uGDXwR8Jus9My2NNcQ',
  },
};

const ORGANIZATION_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_CONFIG.siteUrl}/#organization`,
  name: SITE_CONFIG.brandName,
  url: `${SITE_CONFIG.siteUrl}/`,
  logo: `${SITE_CONFIG.siteUrl}/icon.png`,
  image: [`${SITE_CONFIG.siteUrl}/images/og-image.png`, `${SITE_CONFIG.siteUrl}/icon.png`],
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.whatsappDisplay,
  slogan: SITE_CONFIG.tagline,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE_CONFIG.whatsappDisplay,
    email: SITE_CONFIG.email,
    contactType: 'sales',
    areaServed: ['IN', 'AE', 'GB', 'US'],
    availableLanguage: ['English', 'Hindi'],
  },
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

const WEBSITE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_CONFIG.siteUrl}/#website`,
  url: `${SITE_CONFIG.siteUrl}/`,
  name: SITE_CONFIG.brandName,
  description:
    'Unified digital marketing, sub-2-second website engineering, official WhatsApp Business API bots, custom ERPs, and executive KPI dashboards.',
  publisher: {
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
  },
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
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-pearl antialiased">
        <JsonLd data={ORGANIZATION_SCHEMA} />
        <JsonLd data={WEBSITE_SCHEMA} />
        <SmoothScrollProvider>
          <ScrollProgress />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileAppDock />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
