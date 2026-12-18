import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { ContactView } from '@/features/contact/ContactView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/contact/',
  title: 'Contact Us & System Audit | Aurexon Technologies',
  description:
    'Contact Aurexon Technologies for a scoped quote and 72-hour technical audit across performance ads, custom websites, WhatsApp bots, ERP, or KPI dashboards.',
  ogDescription:
    'Scope your performance marketing, custom website, WhatsApp API automation, ERP management, or KPI dashboard deployment with Aurexon.',
  imageAlt: 'Contact Aurexon Technologies',
  keywords: [
    'contact Aurexon',
    'digital marketing audit quote',
    'WhatsApp Business API consultation',
    'custom ERP consultation Vadodara',
  ],
});

const CONTACT_PAGE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_CONFIG.siteUrl}/contact/`,
  name: 'Contact Us & System Audit | Aurexon Technologies',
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
