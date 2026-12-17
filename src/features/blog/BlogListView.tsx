import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { BLOG_LIST_FAQS } from '@/data/pageFaqs';
import { InsightsBentoGrid } from '@/features/blog/InsightsBentoGrid';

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

      <section id="articles" aria-label="Playbooks and field notes" className="mx-auto max-w-7xl px-6 py-14">
        <InsightsBentoGrid />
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
