import { JsonLd } from '@/components/ui/JsonLd';
import { BLOG_POSTS } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/navigation';
import { BlogListView } from '@/features/blog/BlogListView';
import { buildPageMetadata } from '@/lib/pageMetadata';

export const metadata = buildPageMetadata({
  path: '/blog/',
  title: 'Software Engineering & Technology Insights | Aurexon',
  description:
    'Technical guides on custom ERP software, REST API integrations, WhatsApp Business API automation, Core Web Vitals, and supporting digital growth systems.',
  ogDescription:
    'Practical engineering and operational guides covering custom ERPs, WhatsApp Business API automation, web architecture, and supporting growth workflows.',
  imageAlt: 'Aurexon Technologies — Software Engineering & Technology Insights',
  keywords: [
    'software engineering insights blog',
    'custom ERP software guides',
    'WhatsApp Business API integration',
    'Core Web Vitals and web performance',
  ],
});

const BLOG_INDEX_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  url: `${SITE_CONFIG.siteUrl}/blog/`,
  name: 'Software Engineering & Technology Insights | Aurexon',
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
