import { ContactRedirectBand } from '@/components/sections/ContactRedirectBand';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { BLOG_LIST_FAQS } from '@/data/pageFaqs';
import { InsightsBentoGrid } from '@/features/blog/InsightsBentoGrid';

export function BlogListView() {
  return (
    <>
      <PageHeader
        title="Software engineering & systems insights."
        description="Practical guides on custom ERP and CRM software, REST API integrations, WhatsApp Business API automation, web performance, and supporting growth."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights' },
            ]}
          />
        }
      />

      <section id="articles" aria-label="Playbooks and field notes" className="mx-auto max-w-7xl px-4 sm:px-6 py-9 sm:py-14">
        <InsightsBentoGrid />
      </section>

      <ContactRedirectBand
        eyebrow="Need Technical Help?"
        title="Apply these software architectures directly to your operations."
        description="Talk with our Vadodara engineering team about custom ERP workflows, backend APIs, web applications, or scoped automation."
      />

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
