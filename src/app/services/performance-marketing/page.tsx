import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'performance-marketing' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function PerformanceMarketingPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
