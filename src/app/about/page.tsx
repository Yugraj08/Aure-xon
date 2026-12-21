import { Instrument_Serif } from 'next/font/google';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { AboutView } from '@/features/about/AboutView';
import { buildPageMetadata } from '@/lib/pageMetadata';

const editorialSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-about-serif',
  display: 'swap',
});

export const metadata = buildPageMetadata({
  path: '/about/',
  title: 'About Aurexon | Software Engineering in Vadodara',
  description:
    'Learn about Aurexon Technologies in Vadodara and how we engineer business software, backend APIs, ERP and CRM systems, AI workflow automation, and dashboards.',
  ogDescription:
    'Software engineering team in Vadodara building custom software, web applications, backend APIs, ERP/CRM integrations, workflow automation, and reporting portals.',
  imageAlt: 'About Aurexon Technologies — Software Engineering in Vadodara',
  keywords: [
    'about Aurexon Technologies',
    'software engineering in Vadodara',
    'custom ERP and API integration team',
    'custom software company Vadodara',
  ],
});

const ABOUT_PAGE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${SITE_CONFIG.siteUrl}/about/`,
  name: 'About Aurexon | Software Engineering in Vadodara',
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
      name: 'About Us',
      item: `${SITE_CONFIG.siteUrl}/about/`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={ABOUT_PAGE_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <AboutView serifClassName={editorialSerif.variable} />
    </>
  );
}
