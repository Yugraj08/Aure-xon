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
  title: 'About Aurexon | Growth Marketing, Web & ERP Studio',
  description:
    'Learn about Aurexon Technologies and how we unify performance marketing, sub-2-second websites, WhatsApp Business API bots, custom ERPs, and KPI dashboards.',
  ogDescription:
    'One engineering and growth partner eliminating agency silos across Meta/Google Ads, web speed, WhatsApp automation, and custom ERPs.',
  imageAlt: 'About Aurexon Technologies',
  keywords: [
    'about Aurexon Technologies',
    'growth and software engineering agency Vadodara',
    'unified digital marketing and ERP team',
  ],
});

const ABOUT_PAGE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${SITE_CONFIG.siteUrl}/about/`,
  name: 'About Aurexon | Growth Marketing, Web & ERP Studio',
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
