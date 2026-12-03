import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { KpiLedger } from '@/components/home/KpiLedger';
import { CapabilityLedger } from '@/components/home/CapabilityLedger';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { JsonLd } from '@/components/ui/JsonLd';
import {
  getServiceBySlug,
  HOME_BLOG_PREVIEWS,
  HOME_CASE_PREVIEWS,
  HOME_FAQS,
} from '@/data/services';

export const metadata: Metadata = {
  title: 'Aurexon Technologies | Growth, Web & ERP Engineering',
  description:
    'Bring in qualified customers, convert them on sub-2-second websites, and automate operations with WhatsApp Business API bots, custom ERPs, and live KPI dashboards.',
  alternates: {
    canonical: '/',
  },
};

const HOME_FAQ_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={HOME_FAQ_SCHEMA} />

      <HeroSection />
      <KpiLedger />
      <CapabilityLedger />

      {/* Featured Case Studies Hairline Ledger */}
      <section aria-label="Selected transformation blueprints" className="mx-auto max-w-7xl px-6 py-20 hairline-t">
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Verified Deployments · Bottleneck → Outcome
            </div>
            <h2>Built to connect ad spend directly to operational truth.</h2>
          </div>
          <Link
            href="/case-studies"
            className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight transition-colors"
          >
            <span>View all case studies</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ScrollRevealGroup className="divide-y divide-[#E5C39C]/[0.14]">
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
                      className="text-[12px] font-medium text-gold-primary hover:text-gold-starlight border-b border-[#E5C39C]/[0.3] pb-0.5 transition-colors"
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
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Insights · Field Notes
            </div>
            <h2>Practical playbooks for founders scaling revenue and systems.</h2>
          </div>
          <Link
            href="/blog"
            className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight transition-colors"
          >
            <span>Read all articles</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ScrollRevealGroup className="divide-y divide-[#E5C39C]/[0.14]">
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

      {/* Bottom Executive Consultation Strip */}
      <section aria-label="Start a project audit" className="mx-auto max-w-7xl px-6 pt-8">
        <div className="py-16 hairline-y flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Ready to Consolidate
            </div>
            <h2>Turn fragmented marketing and spreadsheets into one compound system.</h2>
            <p>
              Tell us which bottlenecks you want solved first—Meta &amp; Google acquisition, web
              speed, WhatsApp automation, ERP unification, or executive dashboards.
            </p>
          </div>
          <div className="shrink-0">
            <Link href="/contact" className="btn-primary">
              <span>Get a quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
