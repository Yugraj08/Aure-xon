import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/navigation';

interface BuildPageMetadataOptions {
  path: string;
  title: string;
  description: string;
  ogDescription?: string;
  imageAlt?: string;
  keywords?: readonly string[];
}

export function buildPageMetadata({
  path,
  title,
  description,
  ogDescription,
  imageAlt,
  keywords,
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const socialDescription = ogDescription ?? description;
  const alt = imageAlt ?? title;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      title,
      description: socialDescription,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: '/images/og-image.png',
          width: 1200,
          height: 630,
          alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: socialDescription,
      images: ['/images/og-image.png'],
    },
  };
}
