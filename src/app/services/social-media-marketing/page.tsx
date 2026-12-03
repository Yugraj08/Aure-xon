import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'social-media-marketing' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function SocialMediaMarketingPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
