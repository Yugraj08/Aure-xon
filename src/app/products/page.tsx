import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { ProductsView } from '@/features/products/ProductsView';

export const metadata: Metadata = {
  title: 'Business Software & AI Products | Aurexon Technologies',
  description:
    'Explore business software products, KPI dashboards, WhatsApp API automation tools, and ERP connectors engineered by Aurexon Technologies.',
  alternates: {
    canonical: '/products/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/products/`,
    title: 'Business Software & AI Products | Aurexon Technologies',
    description:
      'Purpose-built software tools, automation engines, and operational systems engineered by Aurexon Technologies — releasing soon.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Our Products — Aurexon Technologies',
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
      name: 'Products',
      item: `${SITE_CONFIG.siteUrl}/products/`,
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ProductsView />
    </>
  );
}
