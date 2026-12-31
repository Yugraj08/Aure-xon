import { JsonLd } from '@/components/ui/JsonLd';
import { OPEN_ROLES, OPEN_ROLE_TITLES } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { CareersView } from '@/features/careers/CareersView';
import { buildPageMetadata } from '@/lib/pageMetadata';

const careersTitle = 'Careers at Aurexon Technologies | Open Positions';

export const metadata = buildPageMetadata({
  path: '/careers/',
  title: careersTitle,
  description: `Explore remote internship openings at Aurexon Technologies for ${OPEN_ROLE_TITLES}. Apply online.`,
  imageAlt: 'Careers at Aurexon Technologies',
});

const CAREERS_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE_CONFIG.siteUrl}/careers/`,
  name: careersTitle,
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
        datePosted: role.datePosted,
        validThrough: '2027-06-30',
        employmentType: role.type.toLowerCase().includes('intern') ? 'INTERN' : 'FULL_TIME',
        hiringOrganization: {
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          sameAs: SITE_CONFIG.siteUrl,
        },
        ...(role.location.toLowerCase().includes('remote')
          ? {
              jobLocationType: 'TELECOMMUTE',
              applicantLocationRequirements: {
                '@type': 'Country',
                name: 'IN',
              },
            }
          : {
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
            }),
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
