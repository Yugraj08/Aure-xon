import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { ContactView } from '@/features/contact/ContactView';

export const metadata: Metadata = {
  title: 'Get a Quote & System Audit | Aurexon Technologies',
  description:
    'Request a scoped quote and 72-hour technical audit for Meta and Google Ads, custom websites, WhatsApp Business API bots, ERP, or KPI dashboards.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/contact/`,
    title: 'Get a Quote & System Audit | Aurexon Technologies',
    description:
      'Scope your performance marketing, custom website, WhatsApp API automation, ERP management, or KPI dashboard deployment.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Aurexon Technologies',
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
      name: 'Get a quote',
      item: `${SITE_CONFIG.siteUrl}/contact/`,
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ContactView />
    </>
  );
}
