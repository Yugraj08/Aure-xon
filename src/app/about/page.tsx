import type { Metadata } from 'next';
import { Instrument_Serif } from 'next/font/google';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { AboutView } from '@/features/about/AboutView';

const editorialSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-about-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'About Us | Aurexon Technologies',
  description:
    'Learn how Aurexon Technologies unifies performance marketing, sub-2-second websites, WhatsApp Business API bots, custom ERPs, and live KPI dashboards.',
  alternates: {
    canonical: '/about/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/about/`,
    title: 'About Us | Aurexon Technologies',
    description:
      'One engineering and growth partner eliminating agency silos across Meta/Google Ads, web speed, WhatsApp automation, and custom ERPs.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Aurexon Technologies',
      },
    ],
  },
};

const BREADCRUMB_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_CONFIG.siteUrl}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'About Us',
      item: `${SITE_CONFIG.siteUrl}/about/`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <AboutView serifClassName={editorialSerif.variable} />
    </>
  );
}
