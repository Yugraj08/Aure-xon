import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BLOG_POSTS } from '@/data/blogPosts';
import { BLOG_LIST_FAQS } from '@/data/pageFaqs';
import { getServiceBySlug, HOME_BLOG_PREVIEWS } from '@/data/services';

export function BlogListView() {
  return (
    <>
      <PageHeader
        title="Engineering & growth playbooks."
        description="Practical field notes on WhatsApp Cloud API, sub-2s web performance, custom ERPs, and UGC creative strategy."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights' },
            ]}
          />
        }
      />

      {/* Field Notes Quick Index (moved from Homepage) */}
      <section
        aria-label="Technical and growth insights"
        className="mx-auto max-w-7xl px-6 pt-12 pb-8 hairline-b"
      >
        <SectionHeader
          eyebrow="Insights · Field Notes"
          title="Practical playbooks for founders scaling revenue and systems."
          actionLabel="All articles"
          actionHref="#articles"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20">
          {HOME_BLOG_PREVIEWS.map((post) => (
            <div
              key={post.slug}
              data-scroll-item
              className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
            >
              <div className="lg:col-span-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-taupe">
                <span className="text-gold-primary whitespace-nowrap">{post.category}</span>
                <span className="whitespace-nowrap">· {post.readTime}</span>
              </div>

              <div className="lg:col-span-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-display text-[18px] font-semibold text-pearl hover:text-gold-starlight transition-colors"
                >
                  {post.title}
                </Link>
              </div>

              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href={post.targetServiceHref}
                  className="text-[12px] text-stone hover:text-gold-primary transition-colors"
                >
                  Related: {post.targetServiceLabel} →
                </Link>
              </div>
            </div>
          ))}
        </ScrollRevealGroup>
      </section>

      <section id="articles" className="mx-auto max-w-7xl px-6 py-14">
        <ScrollRevealGroup className="divide-y divide-gold-primary/20 hairline-b">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              data-scroll-item
              className="group relative py-8 px-2 sm:px-4 hover:bg-elevated transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-gold-primary/55 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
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
                          className="text-[11px] text-stone hover:text-gold-primary border-b border-gold-primary/20 pb-0.5 transition-colors"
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

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Insights"
          heading="Common questions about our engineering and growth guides."
          items={BLOG_LIST_FAQS}
        />
      </div>
    </>
  );
}
