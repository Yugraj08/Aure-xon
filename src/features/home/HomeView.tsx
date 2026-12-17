import Link from 'next/link';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { CtaBand } from '@/components/ui/CtaBand';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  getServiceBySlug,
  HOME_BLOG_PREVIEWS,
  HOME_CASE_PREVIEWS,
  HOME_FAQS,
} from '@/data/services';
import { CapabilityLedger } from '@/features/home/CapabilityLedger';
import { HeroSection } from '@/features/home/HeroSection';
import { KpiLedger } from '@/features/home/KpiLedger';

export function HomeView() {
  return (
    <>
      <HeroSection />
      <KpiLedger />
      <CapabilityLedger />

      {/* Featured Case Studies Hairline Ledger */}
      <section aria-label="Selected transformation blueprints" className="mx-auto max-w-7xl px-6 py-20 hairline-t">
        <SectionHeader
          eyebrow="Verified Deployments · Bottleneck → Outcome"
          title="Built to connect ad spend directly to operational truth."
          actionLabel="View all case studies"
          actionHref="/case-studies"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20">
          {HOME_CASE_PREVIEWS.map((study) => (
            <article
              key={study.index}
              data-scroll-item
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-taupe">
                  <span className="font-mono text-gold-primary">{study.index}</span>
                  <span>{study.sector}</span>
                </div>
                <h3 className="font-display text-[20px] font-bold text-pearl leading-snug">
                  {study.title}
                </h3>
              </div>

              <div className="lg:col-span-5">
                <p>{study.outcome}</p>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-x-4 gap-y-2">
                {study.serviceSlugs.map((slug) => {
                  const service = getServiceBySlug(slug);
                  return (
                    <Link
                      key={slug}
                      href={service.href}
                      className="text-[12px] font-medium text-gold-primary hover:text-gold-starlight border-b border-gold-primary/30 pb-0.5 transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>

      {/* Insights & Technical Guides Hairline Ledger */}
      <section aria-label="Technical and growth insights" className="mx-auto max-w-7xl px-6 py-20 hairline-t">
        <SectionHeader
          eyebrow="Insights · Field Notes"
          title="Practical playbooks for founders scaling revenue and systems."
          actionLabel="Read all articles"
          actionHref="/blog"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20">
          {HOME_BLOG_PREVIEWS.map((post) => (
            <div
              key={post.slug}
              data-scroll-item
              className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
            >
              <div className="lg:col-span-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-taupe">
                <span className="text-gold-primary">{post.category}</span>
                <span>· {post.readTime}</span>
              </div>

              <div className="lg:col-span-7">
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

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="Decision Clarity"
          heading="Common questions before consolidating your growth & operations stack."
          items={HOME_FAQS}
        />
      </div>

      <CtaBand
        eyebrow="Ready to Consolidate"
        title="Turn fragmented marketing and spreadsheets into one compound system."
        description="Tell us which bottlenecks you want solved first—Meta & Google acquisition, web speed, WhatsApp automation, ERP unification, or executive dashboards."
      />
    </>
  );
}
