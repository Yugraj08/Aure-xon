import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { CareersView } from '@/features/careers/CareersView';

export const metadata: Metadata = {
  title: 'Careers at Aurexon | Engineering & Growth Roles',
  description:
    'Explore careers at Aurexon Technologies across Next.js software engineering, WhatsApp API automation, performance marketing, and creative roles.',
  alternates: {
    canonical: '/careers/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/careers/`,
    title: 'Careers at Aurexon | Engineering & Growth Roles',
    description:
      'Join Aurexon Technologies to build Next.js systems, custom ERPs, WhatsApp Business API bots, and high-ROAS acquisition engines.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Careers at Aurexon Technologies',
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
      name: 'Careers',
      item: `${SITE_CONFIG.siteUrl}/careers/`,
    },
  ],
};

export default function CareersPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <CareersView />
    </>
  );
}
