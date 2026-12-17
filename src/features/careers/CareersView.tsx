import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { HIRING_PROCESS } from '@/data/company';
import { CAREERS_FAQS } from '@/data/pageFaqs';
import { CareersRoleExplorer } from '@/features/careers/CareersRoleExplorer';

export function CareersView() {
  return (
    <>
      <PageHeader
        title="Build systems that scale."
        description="A lean team of engineers, performance marketers, automation builders, and creative strategists shipping measurable impact."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Careers' },
            ]}
          />
        }
        actions={
          <Button href="#open-roles" variant="primary">
            <span>View Open Roles</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Split-Pane Role Explorer */}
      <section id="open-roles" aria-label="Open positions" className="mx-auto max-w-7xl px-6 py-14">
        <CareersRoleExplorer />
      </section>

      {/* 3-Step Hiring Process */}
      <section aria-label="Hiring process" className="mx-auto max-w-7xl px-6 pb-14 hairline-t pt-14">
        <div className="pb-8 hairline-b space-y-2">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
            Hiring Process
          </div>
          <h2>Fast, practical, and respectful of your time.</h2>
        </div>

        <ScrollRevealGroup className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-primary/20 hairline-b">
          {HIRING_PROCESS.map((step) => (
            <div
              key={step.index}
              data-scroll-item
              className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="font-mono text-[12px] text-gold-primary">{step.index}</div>
              <h3 className="font-display text-[19px] font-bold text-pearl">{step.title}</h3>
              <p className="text-[14px]">{step.detail}</p>
            </div>
          ))}
        </ScrollRevealGroup>
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Careers"
          heading="Common questions about hiring, ownership, and roles at Aurexon."
          items={CAREERS_FAQS}
        />
      </div>
    </>
  );
}
