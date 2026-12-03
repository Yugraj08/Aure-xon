import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JsonLd } from '@/components/ui/JsonLd';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug } from '@/data/services';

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
        url: `${SITE_CONFIG.siteUrl}/favicon.svg`,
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

      <article className="bg-[#050506]">
        <header className="mx-auto max-w-4xl px-6 pt-14 pb-12 hairline-b space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-taupe">
            <Link href="/" className="hover:text-pearl transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-pearl transition-colors">
              Insights
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-primary">{post.category}</span>
          </nav>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-gold-primary">
              <span>{post.category}</span>
              <span className="text-taupe">· {post.publishedAt}</span>
              <span className="text-taupe">· {post.readTime}</span>
            </div>

            <h1>{post.title}</h1>

            <p className="text-pearl/85">{post.excerpt}</p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-6 py-14 space-y-12">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-5 pb-10 hairline-b last:border-b-0">
              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {section.bullets ? (
                <ul className="space-y-2.5 pt-2 pl-5 list-disc marker:text-gold-primary">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="text-[15px] leading-relaxed text-stone">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.inlineLink ? (
                <div className="pt-2">
                  <Link
                    href={section.inlineLink.href}
                    className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight border-b border-[#E5C39C]/[0.35] pb-1 transition-colors"
                  >
                    <span>{section.inlineLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </section>
          ))}

          {/* Target Service Landing Pages Cross-Links */}
          <section aria-label="Related Aurexon capabilities" className="pt-8 hairline-t space-y-6">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Recommended Engineering &amp; Growth Pillars
            </div>

            <div className="divide-y divide-[#E5C39C]/[0.14] hairline-y">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="group py-6 px-2 flex items-start justify-between gap-6 hover:bg-[#14110E] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] text-taupe group-hover:text-gold-primary">
                        {service.index}
                      </span>
                      <span className="font-display text-[19px] font-bold text-pearl group-hover:text-gold-starlight">
                        {service.name}
                      </span>
                    </div>
                    <p className="text-[14px]">{service.summary}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 mt-1 shrink-0 text-gold-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="nav-link inline-flex items-center gap-1.5 text-stone hover:text-pearl transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Insights</span>
              </Link>
              <Link href={`/contact?service=${relatedServices[0].slug}`} className="btn-primary">
                <span>Get a quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
