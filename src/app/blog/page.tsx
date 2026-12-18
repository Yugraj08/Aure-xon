import { JsonLd } from '@/components/ui/JsonLd';
import { BLOG_POSTS } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/navigation';
import { BlogListView } from '@/features/blog/BlogListView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/blog/',
  title: 'Marketing & Technology Insights | Aurexon Blog',
  description:
    'Practical buyer guides on WhatsApp Business API bots, sub-2-second Core Web Vitals for ad ROAS, custom ERP workflows, and UGC creative strategy.',
  ogDescription:
    'Field notes and technical buyer guides covering WhatsApp API automation, sub-2s web speed, custom ERPs, and UGC performance creatives.',
  imageAlt: 'Aurexon Technologies Insights & Blog',
  keywords: [
    'digital marketing and technology blog',
    'WhatsApp Business API guides',
    'Core Web Vitals ad ROAS insights',
    'custom ERP playbooks',
  ],
});

const BLOG_INDEX_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  url: `${SITE_CONFIG.siteUrl}/blog/`,
  name: 'Marketing & Technology Insights | Aurexon Blog',
  publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
  blogPost: BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${SITE_CONFIG.siteUrl}/blog/${post.slug}/`,
    datePublished: post.publishedAt,
    description: post.seoDescription,
  })),
};

const BREADCRUMB_SCHEMA: Record<string, unknown> = {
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
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={BLOG_INDEX_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <BlogListView />
    </>
  );
}
