import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { CaseStudiesView } from '@/features/case-studies/CaseStudiesView';

export const metadata: Metadata = {
  title: 'Case Studies & Transformation Blueprints | Aurexon',
  description:
    'Explore measurable B2B and D2C growth, sub-2-second web engineering, WhatsApp Business API, custom ERP, and KPI dashboard deployments by Aurexon.',
  alternates: {
    canonical: '/case-studies/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/case-studies/`,
    title: 'Case Studies & Transformation Blueprints | Aurexon',
    description:
      'Verified Bottleneck -> Architecture -> Outcome blueprints uniting Meta/Google acquisition, fast websites, WhatsApp automation, and ERP dashboards.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Aurexon Technologies Case Studies',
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
      name: 'Case Studies',
      item: `${SITE_CONFIG.siteUrl}/case-studies/`,
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <CaseStudiesView />
    </>
  );
}
