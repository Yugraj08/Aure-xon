import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'website-development' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function WebsiteDevelopmentPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
