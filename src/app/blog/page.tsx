import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { JsonLd } from '@/components/ui/JsonLd';
import { BLOG_POSTS } from '@/data/blogPosts';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug } from '@/data/services';

export const metadata: Metadata = {
  title: 'Engineering & Growth Insights for Founders | Aurexon',
  description:
    'Practical buyer guides on WhatsApp Business API bots, sub-2-second Core Web Vitals for ad ROAS, custom ERP workflows, and UGC creative strategy.',
  alternates: {
    canonical: '/blog/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/blog/`,
    title: 'Engineering & Growth Insights for Founders | Aurexon',
    description:
      'Field notes and technical buyer guides covering WhatsApp API automation, sub-2s web speed, custom ERPs, and UGC performance creatives.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Aurexon Technologies Insights',
      },
    ],
  },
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
      <JsonLd data={BREADCRUMB_SCHEMA} />

      <section className="relative bg-[#050506] hairline-b">
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-20 space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-taupe">
            <Link href="/" className="hover:text-pearl transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-primary">Insights</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-primary">
              <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
              <span>Insights · Field Notes</span>
            </div>
            <h1>Engineering &amp; growth playbooks without agency fluff.</h1>
            <p className="max-w-2xl text-pearl/85">
              Technical buyer guides written for founders, marketing leaders, and operations teams
              building durable revenue and ERP systems.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <ScrollRevealGroup className="divide-y divide-[#E5C39C]/[0.14] hairline-b">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              data-scroll-item
              className="group relative py-10 px-2 sm:px-4 hover:bg-[#14110E] transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-[#E5C39C]/[0.55] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 space-y-1.5 text-[11px] uppercase tracking-[0.14em] text-taupe">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-gold-primary">{post.index}</span>
                    <span className="text-gold-primary">{post.category}</span>
                  </div>
                  <div>
                    {post.publishedAt} · {post.readTime}
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <h2 className="group-hover:text-gold-starlight transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p>{post.excerpt}</p>
                </div>

                <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="nav-link inline-flex items-center gap-1.5 text-gold-primary group-hover:text-gold-starlight"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <div className="flex flex-wrap lg:justify-end gap-3">
                    {post.relatedServiceSlugs.map((slug) => {
                      const service = getServiceBySlug(slug);
                      return (
                        <Link
                          key={slug}
                          href={service.href}
                          className="text-[11px] text-stone hover:text-gold-primary border-b border-[#E5C39C]/[0.2] pb-0.5 transition-colors"
                        >
                          {service.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>
    </>
  );
}
