import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'custom-dashboards' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function CustomDashboardsPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
