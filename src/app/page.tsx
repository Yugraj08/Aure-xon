import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { HOME_FAQS } from '@/data/services';
import { HomeView } from '@/features/home/HomeView';

export const metadata: Metadata = {
  title: 'Aurexon Technologies | Growth, Web & ERP Engineering',
  description:
    'Bring in qualified customers, convert on sub-2-second websites, and automate operations with WhatsApp API bots, custom ERPs, and live KPI dashboards.',
  alternates: {
    canonical: '/',
  },
};

const HOME_FAQ_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={HOME_FAQ_SCHEMA} />
      <HomeView />
    </>
  );
}
