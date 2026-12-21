import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug, type ServiceSlug } from '@/data/services';
import { buildPageMetadata } from '@/lib/pageMetadata';

export function buildServiceMetadata(slug: ServiceSlug): Metadata {
  const service = getServiceBySlug(slug);

  return buildPageMetadata({
    path: service.href,
    title: service.seoTitle,
    description: service.seoDescription,
    imageAlt: `${service.name} — ${SITE_CONFIG.brandName}`,
  });
}
