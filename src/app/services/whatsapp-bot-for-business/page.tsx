import { ServicePageTemplate } from '@/features/services/ServicePageTemplate';
import { getServiceBySlug } from '@/data/services';
import { buildServiceMetadata } from '@/lib/serviceMetadata';

const SLUG = 'whatsapp-bot-for-business' as const;

export const metadata = buildServiceMetadata(SLUG);

export default function WhatsappBotForBusinessPage() {
  return <ServicePageTemplate service={getServiceBySlug(SLUG)} />;
}
