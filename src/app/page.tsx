import type { Metadata } from 'next';
import { HomeView } from '@/features/home/HomeView';

export const metadata: Metadata = {
  title: 'Aurexon Technologies | Digital Marketing, Web & ERP Software',
  description:
    'Digital marketing, sub-2-second website development, WhatsApp Business API automation, custom ERP systems, and live KPI dashboards by Aurexon.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <HomeView />;
}
