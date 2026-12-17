import { Suspense } from 'react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { SITE_CONFIG } from '@/data/navigation';
import { CONTACT_FAQS } from '@/data/pageFaqs';
import { QuoteForm } from '@/features/contact/QuoteForm';

function QuoteFormFallback() {
  return (
    <div className="py-12 hairline-y text-[14px] text-stone">
      Loading interactive capability selector...
    </div>
  );
}

export function ContactView() {
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
            <span>Project Scoping &amp; Audit</span>
          </span>
        }
        title="Scope your unified growth, web & automation build."
        description="Select one or multiple capabilities below. We audit your current acquisition funnel, site speed, and operational workflow—and return an actionable quote within 72 hours."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Get a quote' },
            ]}
          />
        }
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left architectural details column */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="divide-y divide-gold-primary/20 hairline-y">
              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Response SLA
                </div>
                <div className="font-display text-[20px] font-bold text-pearl">
                  72-Hour Technical Scope
                </div>
                <p className="text-[13px]">
                  Every quote includes architecture recommendations, timeline sprints, and clear
                  deliverables.
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Direct Desk
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="block text-[15px] font-medium text-pearl hover:text-gold-primary transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] text-stone hover:text-gold-primary transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Headquarters
                </div>
                <div className="text-[15px] font-medium text-pearl">{SITE_CONFIG.headquarters}</div>
                <p className="text-[13px]">
                  Serving B2B &amp; D2C founders across India, UAE, UK, and North America.
                </p>
              </div>
            </div>
          </aside>

          {/* Right interactive quote form */}
          <div className="lg:col-span-8">
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>
        </div>
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Scoping &amp; Audit"
          heading="Common questions before submitting your project brief."
          items={CONTACT_FAQS}
        />
      </div>
    </>
  );
}
