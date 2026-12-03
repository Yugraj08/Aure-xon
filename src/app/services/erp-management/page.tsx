import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'erp-management' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function ErpManagementPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
