import { JsonLd } from '@/components/ui/JsonLd';
import { OPEN_ROLES } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { CareersView } from '@/features/careers/CareersView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/careers/',
  title: 'Careers at Aurexon | Engineering & Growth Roles',
  description:
    'Explore careers at Aurexon Technologies across Next.js software engineering, WhatsApp API automation, performance marketing, and creative roles.',
  ogDescription:
    'Join Aurexon Technologies to build Next.js systems, custom ERPs, WhatsApp Business API bots, and high-ROAS acquisition engines.',
  imageAlt: 'Careers at Aurexon Technologies',
  keywords: [
    'careers at Aurexon',
    'Next.js developer jobs Vadodara',
    'WhatsApp automation engineer roles',
    'performance marketer jobs India',
  ],
});

const CAREERS_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE_CONFIG.siteUrl}/careers/`,
  name: 'Careers at Aurexon | Engineering & Growth Roles',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: OPEN_ROLES.map((role, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: role.title,
      description: role.summary,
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
      name: 'Careers',
      item: `${SITE_CONFIG.siteUrl}/careers/`,
    },
  ],
};

export default function CareersPage() {
  return (
    <>
      <JsonLd data={CAREERS_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <CareersView />
    </>
  );
}
