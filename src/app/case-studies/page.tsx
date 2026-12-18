import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { HOME_CASE_PREVIEWS } from '@/data/services';
import { CaseStudiesView } from '@/features/case-studies/CaseStudiesView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/case-studies/',
  title: 'Client Case Studies & Blueprints | Aurexon Technologies',
  description:
    'Explore measurable B2B and D2C growth, sub-2-second web engineering, WhatsApp Business API, custom ERP, and KPI dashboard deployments by Aurexon.',
  ogDescription:
    'Verified Bottleneck -> Architecture -> Outcome blueprints uniting Meta/Google acquisition, fast websites, WhatsApp automation, and ERP dashboards.',
  imageAlt: 'Aurexon Technologies Case Studies',
  keywords: [
    'digital transformation case studies',
    'performance marketing ROAS case studies',
    'WhatsApp Business API case study',
    'custom ERP case study India',
  ],
});

const CASE_STUDIES_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE_CONFIG.siteUrl}/case-studies/`,
  name: 'Client Case Studies & Blueprints | Aurexon Technologies',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: HOME_CASE_PREVIEWS.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.title,
      description: item.outcome,
    })),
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
      <JsonLd data={CASE_STUDIES_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <CaseStudiesView />
    </>
  );
}
