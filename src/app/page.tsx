import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES } from '@/data/services';
import { HomeView } from '@/features/home/HomeView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/',
  title: 'Aurexon Technologies | Digital Marketing, Web & ERP Software',
  description:
    'Digital marketing, sub-2-second website development, WhatsApp Business API automation, custom ERP systems, and live KPI dashboards by Aurexon.',
  ogDescription:
    'Bring in qualified customers, convert on sub-2-second websites, and automate operations with WhatsApp API bots, custom ERPs, and live KPI dashboards.',
  imageAlt: 'Aurexon Technologies — Digital Marketing, Web & ERP Engineering',
  keywords: [
    'digital marketing and software development',
    'performance marketing agency India',
    'custom website development Next.js',
    'WhatsApp Business API automation',
    'custom ERP development and KPI dashboards',
  ],
});

const HOME_SERVICE_CATALOG_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_CONFIG.siteUrl}/#webpage`,
  url: `${SITE_CONFIG.siteUrl}/`,
  name: 'Aurexon Technologies | Digital Marketing, Web & ERP Software',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  about: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
  mainEntity: {
    '@type': 'ItemList',
    name: 'Aurexon Capabilities',
    itemListElement: SERVICES.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.name,
      url: `${SITE_CONFIG.siteUrl}${service.href}/`,
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={HOME_SERVICE_CATALOG_SCHEMA} />
      <HomeView />
    </>
  );
}
