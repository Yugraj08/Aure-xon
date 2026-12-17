import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ABOUT_METRICS, COMPANY_PRINCIPLES } from '@/data/company';
import { ABOUT_FAQS } from '@/data/pageFaqs';

export function AboutView() {
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
            <span>About Aurexon Technologies</span>
          </span>
        }
        title="One engineering & growth partner built to eliminate agency silos."
        description="Aurexon Technologies unifies performance marketing, high-speed web engineering, official WhatsApp Business API automation, custom ERPs, and executive KPI dashboards into a single accountable revenue system."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About Us' },
            ]}
          />
        }
      />

      {/* 4-column company metrics hairline strip */}
      <section aria-label="Aurexon at a glance" className="bg-canvas">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gold-primary/20 hairline-b">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.index}
                className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-taupe">
                  <span>{metric.label}</span>
                  <span className="font-mono">{metric.index}</span>
                </div>
                <div className="font-display text-[28px] font-bold tracking-tight text-gold-primary tabular-nums">
                  {metric.value}
                </div>
                <p className="text-[13px] leading-relaxed text-stone">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Principles Ledger */}
      <section aria-label="How we engineer growth" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          eyebrow="Operating Philosophy"
          title="Why founders consolidate marketing and software with Aurexon."
          actionLabel="Explore open roles"
          actionHref="/careers"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20 hairline-b">
          {COMPANY_PRINCIPLES.map((item) => (
            <article
              key={item.index}
              data-scroll-item
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-[12px] text-gold-primary">{item.index}</span>
                <h3 className="font-display text-[22px] font-bold text-pearl leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[15px] font-medium text-pearl/90">{item.summary}</p>
              </div>
              <div className="lg:col-span-4">
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · About Aurexon"
          heading="Common questions about working with our engineering and growth teams."
          items={ABOUT_FAQS}
        />
      </div>

      <CtaBand
        eyebrow="Work With Us"
        title="Ready to connect your acquisition, website, and operations?"
        description="Request a 72-hour technical & funnel audit or explore open roles on our engineering and growth teams."
        primaryLabel="Get a quote"
        primaryHref="/contact"
        secondaryLabel="View Careers"
        secondaryHref="/careers"
        borderedTop={true}
      />
    </>
  );
}
