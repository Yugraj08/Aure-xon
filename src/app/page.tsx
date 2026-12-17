import type { Metadata } from 'next';
import { HomeView } from '@/features/home/HomeView';

export const metadata: Metadata = {
  title: 'Aurexon Technologies | Growth, Web & ERP Engineering',
  description:
    'Bring in qualified customers, convert on sub-2-second websites, and automate operations with WhatsApp API bots, custom ERPs, and live KPI dashboards.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <HomeView />;
}
