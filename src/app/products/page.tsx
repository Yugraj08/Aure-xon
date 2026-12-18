import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { ProductsView } from '@/features/products/ProductsView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/products/',
  title: 'Business Software & AI Products | Aurexon Technologies',
  description:
    'Explore business software products, KPI dashboards, WhatsApp API automation tools, and ERP connectors engineered by Aurexon Technologies.',
  ogDescription:
    'Purpose-built software tools, automation engines, and operational systems engineered by Aurexon Technologies.',
  imageAlt: 'Business Software & AI Products — Aurexon Technologies',
  keywords: [
    'business software products',
    'Aurexon Pulse BI dashboard',
    'Aurexon Flow WhatsApp API',
    'Aurexon Core ERP sync',
  ],
});

const PRODUCTS_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE_CONFIG.siteUrl}/products/`,
  name: 'Business Software & AI Products | Aurexon Technologies',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Aurexon Pulse BI',
        description: 'Live ROAS, WhatsApp SLA & ERP cashflow telemetry portal.',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Aurexon Flow API',
        description: 'Official WhatsApp Cloud API qualification, booking & cart recovery engine.',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Aurexon Core Sync',
        description: 'Zero-manual-entry order, inventory & GST invoice synchronization.',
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
      <JsonLd data={PRODUCTS_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ProductsView />
    </>
  );
}
