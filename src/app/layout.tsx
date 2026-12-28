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
    default: 'Software Development Company in Vadodara | Aurexon Technologies',
    template: '%s',
  },
  description:
    'Aurexon Technologies develops business websites, custom software, backend APIs, ERP and CRM systems, AI automation, and dashboards in Vadodara, supported by digital growth services.',
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  icons: {
    icon: [
      { url: '/aurexon-icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/aurexon-icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/aurexon-icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.ico?v=2', sizes: 'any' },
    ],
    shortcut: '/aurexon-icon-48x48.png',
    apple: [{ url: '/aurexon-apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: 'Aurexon Technologies | Software Engineering, ERP & AI Automation',
    description:
      'Based in Vadodara, Aurexon engineers custom software, backend APIs, custom ERP/CRM platforms, AI workflow automation, and business dashboards, supported by digital growth services.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Aurexon Technologies — Software Development Company in Vadodara',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurexon Technologies | Software Engineering, ERP & AI Automation',
    description:
      'Custom software, web applications, backend APIs, ERP/CRM systems, AI workflow automation, and dashboards engineered in Vadodara.',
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
  logo: `${SITE_CONFIG.siteUrl}/aurexon-icon-192x192.png`,
  image: [
    `${SITE_CONFIG.siteUrl}/images/og-image.png`,
    `${SITE_CONFIG.siteUrl}/aurexon-icon-512x512.png`,
  ],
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
  description:
    'Aurexon Technologies is a software development company in Vadodara building custom software, web applications, backend APIs, ERP and CRM systems, AI workflow automation, and business dashboards, supported by digital growth services.',
  areaServed: ['IN', 'AE', 'GB', 'US'],
  knowsAbout: [
    'Custom Software Development',
    'Website and Web Application Development',
    'Backend and REST API Engineering',
    'Custom ERP and CRM Software',
    'AI Workflow Automation',
    'WhatsApp Business API Integration',
    'Custom Business Dashboards and BI Reporting',
    'Performance Marketing',
    'Social Media Marketing',
    'Branding and Creative',
  ],
};

const WEBSITE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_CONFIG.siteUrl}/#website`,
  url: `${SITE_CONFIG.siteUrl}/`,
  name: SITE_CONFIG.brandName,
  description:
    'Software development company in Vadodara building business websites, custom ERP software, AI automation, backend APIs, and custom dashboards, supported by digital growth services.',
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
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M7H6QTRQ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "1006ctcutpb");`,
          }}
        />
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
