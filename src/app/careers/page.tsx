import { JsonLd } from '@/components/ui/JsonLd';
import { OPEN_ROLES } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { CareersView } from '@/features/careers/CareersView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/careers/',
  title: 'Careers at Aurexon | Lead Generator Opening in Vadodara',
  description:
    'Explore current careers at Aurexon Technologies in Vadodara. Open role for a Lead Generator supporting custom software, ERP, web application, and automation growth.',
  ogDescription:
    'Join Aurexon Technologies in Vadodara as a Lead Generator driving qualified B2B software, web engineering, ERP, and automation conversations.',
  imageAlt: 'Careers at Aurexon Technologies',
});

const CAREERS_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE_CONFIG.siteUrl}/careers/`,
  name: 'Careers at Aurexon | Lead Generator Opening in Vadodara',
  isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: OPEN_ROLES.map((role, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'JobPosting',
        title: role.title,
        description: `${role.summary} Requirements: ${role.requirements.join('; ')}.`,
        datePosted: '2026-12-28',
        validThrough: '2027-06-30',
        employmentType: role.type.toLowerCase().includes('intern') ? 'INTERN' : 'FULL_TIME',
        hiringOrganization: {
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          sameAs: SITE_CONFIG.siteUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '401, Shreeji, 4th Floor, Vasna Road',
            addressLocality: 'Vadodara',
            addressRegion: 'Gujarat',
            postalCode: '391410',
            addressCountry: 'IN',
          },
        },
      },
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
