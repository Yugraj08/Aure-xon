import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { CASE_STUDIES_FAQS } from '@/data/pageFaqs';
import { CaseStudiesGrid } from '@/features/case-studies/CaseStudiesGrid';

export function CaseStudiesView() {
  return (
    <>
      <PageHeader
        title="Verified revenue and ERP deployments."
        description="Real client bottlenecks solved with connected ad tracking, sub-2s storefronts, WhatsApp automation, and custom ERPs."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Case Studies' },
            ]}
          />
        }
      />

      <section id="blueprints" aria-label="Case study blueprints" className="mx-auto max-w-7xl px-6 py-14">
        <CaseStudiesGrid />
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Blueprints"
          heading="Common questions about our verified client deployments."
          items={CASE_STUDIES_FAQS}
        />
      </div>
    </>
  );
}
