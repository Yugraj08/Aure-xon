import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import type { BlogPost } from '@/data/blogPosts';
import { BLOG_ARTICLE_FAQS } from '@/data/pageFaqs';
import type { ServiceDefinition } from '@/data/services';

interface BlogArticleViewProps {
  post: BlogPost;
  relatedServices: ServiceDefinition[];
}

export function BlogArticleView({ post, relatedServices }: BlogArticleViewProps) {
  return (
    <article className="bg-canvas">
      <header className="mx-auto max-w-4xl px-4 sm:px-6 pt-20 pb-7 sm:pt-24 sm:pb-8 hairline-b space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Insights', href: '/blog' },
            { label: post.category },
          ]}
        />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-gold-primary">
            <span>{post.category}</span>
            <span className="text-taupe">· {post.publishedAt}</span>
            <span className="text-taupe">· {post.readTime}</span>
          </div>

          <h1 className="!text-[clamp(26px,6.4vw,42px)] !leading-[1.12]">{post.title}</h1>

          <p className="text-pearl/85">{post.excerpt}</p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-10 space-y-7 sm:space-y-9">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4 pb-8 hairline-b last:border-b-0">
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
                  className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight border-b border-gold-primary/35 pb-1 transition-colors"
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

          <div className="divide-y divide-gold-primary/20 hairline-y">
            {relatedServices.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group py-5 sm:py-6 px-2 flex items-start justify-between gap-4 sm:gap-6 hover:bg-elevated touch-manipulation active:scale-[0.99] transition-all"
              >
                <div className="space-y-1">
                    <span className="font-display text-[19px] font-bold text-pearl group-hover:text-gold-starlight">
                      {service.name}
                    </span>
                  <p className="text-[14px]">{service.summary}</p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 mt-1 shrink-0 text-gold-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href="/blog"
              className="nav-link inline-flex items-center gap-1.5 text-stone hover:text-pearl touch-manipulation active:scale-95 transition-all"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Insights</span>
            </Link>
            <Button
              href={`/contact?service=${relatedServices[0].slug}`}
              variant="primary"
              className="w-full sm:w-auto justify-center touch-manipulation"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </section>
      </div>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Implementation"
          heading="Applying this playbook to your growth and operations stack."
          items={BLOG_ARTICLE_FAQS}
        />
      </div>
    </article>
  );
}
