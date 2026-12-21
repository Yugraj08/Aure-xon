import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { ContactView } from '@/features/contact/ContactView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/contact/',
  title: 'Contact Aurexon | Discuss Your Software Project',
  description:
    'Contact Aurexon Technologies in Vadodara to discuss your software, ERP, API integration, website or AI automation project.',
  ogDescription:
    'Contact Aurexon Technologies in Vadodara to discuss your software, ERP, CRM, backend API integration, website, dashboard, or AI automation project.',
  imageAlt: 'Contact Aurexon Technologies — Discuss Your Software Project',
  keywords: [
    'contact Aurexon',
    'software development company Vadodara',
    'custom ERP consultation Vadodara',
    'API integration and AI automation consultation',
  ],
});

const CONTACT_PAGE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_CONFIG.siteUrl}/contact/`,
  name: 'Contact Aurexon | Discuss Your Software Project',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  mainEntity: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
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
      name: 'Contact Us',
      item: `${SITE_CONFIG.siteUrl}/contact/`,
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={CONTACT_PAGE_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ContactView />
    </>
  );
}
