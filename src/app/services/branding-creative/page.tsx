import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'branding-creative' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function BrandingCreativePage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
