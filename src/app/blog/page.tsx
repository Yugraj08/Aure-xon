import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { BlogListView } from '@/features/blog/BlogListView';

export const metadata: Metadata = {
  title: 'Engineering & Growth Insights for Founders | Aurexon',
  description:
    'Practical buyer guides on WhatsApp Business API bots, sub-2-second Core Web Vitals for ad ROAS, custom ERP workflows, and UGC creative strategy.',
  alternates: {
    canonical: '/blog/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/blog/`,
    title: 'Engineering & Growth Insights for Founders | Aurexon',
    description:
      'Field notes and technical buyer guides covering WhatsApp API automation, sub-2s web speed, custom ERPs, and UGC performance creatives.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Aurexon Technologies Insights',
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
      name: 'Insights',
      item: `${SITE_CONFIG.siteUrl}/blog/`,
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <BlogListView />
    </>
  );
}
