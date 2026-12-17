import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CASE_STUDIES } from '@/data/caseStudies';
import { CASE_STUDIES_FAQS } from '@/data/pageFaqs';
import { getServiceBySlug, HOME_CASE_PREVIEWS } from '@/data/services';

export function CaseStudiesView() {
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
            <span>Transformation Blueprints</span>
          </span>
        }
        title="From fragmented tools to measurable revenue and ERP velocity."
        description="Every blueprint follows a strict architectural sequence: isolate the commercial bottleneck, deploy connected acquisition and automation infrastructure, and verify results in live metrics."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Case Studies' },
            ]}
          />
        }
      />

      {/* Verified Deployments Summary Ledger (moved from Homepage) */}
      <section
        aria-label="Selected transformation blueprints"
        className="mx-auto max-w-7xl px-6 pt-16 pb-12 hairline-b"
      >
        <SectionHeader
          eyebrow="Verified Deployments · Bottleneck → Outcome"
          title="Built to connect ad spend directly to operational truth."
          actionLabel="Full blueprints"
          actionHref="#blueprints"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20">
          {HOME_CASE_PREVIEWS.map((study) => {
            const matchedStudy = CASE_STUDIES.find((item) => item.index === study.index);
            return (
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
                    {matchedStudy ? (
                      <Link
                        href={`#${matchedStudy.slug}`}
                        className="hover:text-gold-primary transition-colors"
                      >
                        {study.title}
                      </Link>
                    ) : (
                      study.title
                    )}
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
            );
          })}
        </ScrollRevealGroup>
      </section>

      <section id="blueprints" className="mx-auto max-w-7xl px-6 py-20">
        <ScrollRevealGroup className="divide-y divide-gold-primary/20 hairline-b">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.slug}
              id={study.slug}
              data-scroll-item
              className="py-14 first:pt-4 space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-taupe">
                    <span className="font-mono text-gold-primary">{study.index}</span>
                    <span>{study.clientSector}</span>
                    <span>· {study.region}</span>
                  </div>
                  <h2>{study.title}</h2>
                </div>

                {/* Horizontal metrics strip without enclosed boxes */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold-primary/20 hairline-y">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1"
                    >
                      <div className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                        {metric.label}
                      </div>
                      <div className="font-display text-[26px] font-bold text-gold-primary tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottleneck -> Architecture -> Outcome 3-column hairline ledger */}
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-primary/20 hairline-t">
                <div className="pt-6 md:pt-8 md:pr-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    01 · Bottleneck
                  </div>
                  <p>{study.bottleneck}</p>
                </div>
                <div className="pt-6 md:pt-8 md:px-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    02 · Architecture
                  </div>
                  <p>{study.architecture}</p>
                </div>
                <div className="pt-6 md:pt-8 md:pl-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    03 · Outcome
                  </div>
                  <p className="text-pearl/90">{study.outcome}</p>
                </div>
              </div>

              {/* Linked Capabilities Deployed */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-taupe mr-1">
                    Capabilities Deployed:
                  </span>
                  {study.serviceSlugs.map((slug) => {
                    const service = getServiceBySlug(slug);
                    return (
                      <Link
                        key={slug}
                        href={service.href}
                        className="text-[12px] font-medium text-gold-primary hover:text-gold-starlight border-b border-gold-primary/30 pb-0.5 transition-colors"
                      >
                        {service.name}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href={`/contact?service=${study.serviceSlugs[0]}`}
                  className="nav-link inline-flex items-center gap-1.5 text-pearl hover:text-gold-primary transition-colors"
                >
                  <span>Scope a similar build</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Blueprints"
          heading="Common questions about our verified client deployments."
          items={CASE_STUDIES_FAQS}
        />
      </div>

      <CtaBand
        eyebrow="Your Roadmap"
        title="Need an integrated growth and automation blueprint?"
        description="Select the capabilities your business needs and receive a structured technical scope within 72 hours."
      />
    </>
  );
}
