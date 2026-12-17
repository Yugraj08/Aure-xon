import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { CareersView } from '@/features/careers/CareersView';

export const metadata: Metadata = {
  title: 'Careers & Open Roles | Aurexon Technologies',
  description:
    'Explore open engineering, automation, performance marketing, and creative roles at Aurexon Technologies in Vadodara and remote across India.',
  alternates: {
    canonical: '/careers/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/careers/`,
    title: 'Careers & Open Roles | Aurexon Technologies',
    description:
      'Join Aurexon Technologies to build Next.js systems, custom ERPs, WhatsApp Business API bots, and high-ROAS acquisition engines.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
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
