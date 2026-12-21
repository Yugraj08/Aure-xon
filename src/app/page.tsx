import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES } from '@/data/services';
import { HomeView } from '@/features/home/HomeView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/',
  title: 'Software Development Company in Vadodara | Aurexon',
  description:
    'Aurexon Technologies develops business websites, custom ERP software, AI automation and dashboards in Vadodara, supported by digital growth services.',
  ogDescription:
    'Based in Vadodara, Aurexon develops custom software, backend APIs, custom ERP and CRM systems, AI workflow automation, and business dashboards, supported by digital growth services.',
  imageAlt: 'Aurexon Technologies — Software Development Company in Vadodara',
  keywords: [
    'software development company in Vadodara',
    'custom software development Vadodara',
    'custom ERP software',
    'backend API development',
    'AI workflow automation',
    'custom business dashboards',
  ],
});

const HOME_SERVICE_CATALOG_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_CONFIG.siteUrl}/#webpage`,
  url: `${SITE_CONFIG.siteUrl}/`,
  name: 'Software Development Company in Vadodara | Aurexon',
  description:
    'Aurexon Technologies develops business websites, custom ERP software, AI automation and dashboards in Vadodara, supported by digital growth services.',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  about: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
  mainEntity: {
    '@type': 'ItemList',
    name: 'Aurexon Software Engineering & Growth Capabilities',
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
