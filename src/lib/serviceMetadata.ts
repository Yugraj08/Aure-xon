import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug, type ServiceSlug } from '@/data/services';

export function buildServiceMetadata(slug: ServiceSlug): Metadata {
  const service = getServiceBySlug(slug);
  const canonicalPath = `${service.href}/`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: [...service.keywords],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      url: `${SITE_CONFIG.siteUrl}${canonicalPath}`,
      title: service.seoTitle,
      description: service.seoDescription,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: '/images/hero-landscape.webp',
          width: 1376,
          height: 768,
          alt: `${service.name} — ${SITE_CONFIG.brandName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seoTitle,
      description: service.seoDescription,
      images: ['/images/hero-landscape.webp'],
    },
  };
}
