import type { Metadata } from 'next';
import { JsonLd } from '@/components/ui/JsonLd';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug } from '@/data/services';
import { BlogArticleView } from '@/features/blog/BlogArticleView';

interface BlogArticlePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogArticlePageProps): Metadata {
  const post = getBlogPostBySlug(params.slug);
  const canonicalPath = `/blog/${post.slug}/`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: [...post.keywords],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      url: `${SITE_CONFIG.siteUrl}${canonicalPath}`,
      title: post.seoTitle,
      description: post.seoDescription,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: '/images/hero-landscape.webp',
          width: 1376,
          height: 768,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
      images: ['/images/hero-landscape.webp'],
    },
  };
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const post = getBlogPostBySlug(params.slug);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${post.slug}/`;
  const relatedServices = post.relatedServiceSlugs.map((slug) => getServiceBySlug(slug));

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.siteUrl}/icon.png`,
      },
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_CONFIG.siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Insights',
        item: `${SITE_CONFIG.siteUrl}/blog/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <BlogArticleView post={post} relatedServices={relatedServices} />
    </>
  );
}
