import { ArrowUpRight, FolderSearch, Handshake, Wrench } from 'lucide-react';
import { ContactRedirectBand } from '@/components/sections/ContactRedirectBand';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { HIRING_PROCESS } from '@/data/company';
import { CAREERS_FAQS } from '@/data/pageFaqs';
import { CareersRoleExplorer } from '@/features/careers/CareersRoleExplorer';

const HIRING_STEP_ICONS = [FolderSearch, Wrench, Handshake] as const;

export function CareersView() {
  return (
    <div className="bg-[#F3F3EC]">
      <PageHeader
        title="Careers at Aurexon Technologies"
        description="Previous engineering, internship, and design openings are now closed. We are currently hiring a Lead Generator in Vadodara—and our general application form remains open."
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

      {/* Interactive Filterable Role Directory */}
      <section
        id="open-roles"
        aria-label="Open positions"
        className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14"
      >
        <CareersRoleExplorer />
      </section>

      {/* 3-Card Minimal Hiring Process */}
      <section
        aria-label="Hiring process"
        className="w-full bg-[#E3E4DB] border-y border-[#111111]/[0.12] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#DB5801]">
              Hiring Process
            </div>
            <h2 className="text-[#111111]">Fast, practical, and respectful of your time.</h2>
          </div>

          <ScrollRevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {HIRING_PROCESS.map((step, idx) => {
              const Icon = HIRING_STEP_ICONS[idx % HIRING_STEP_ICONS.length];
              return (
                <div
                  key={step.title}
                  data-scroll-item
                  className="rounded-[24px] bg-white/95 border border-[#111111]/[0.09] p-6 space-y-3 shadow-[0_10px_28px_rgba(17,17,17,0.04)] touch-manipulation active:scale-[0.985] transition-transform"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF4EC] border border-[#DB5801]/20 text-[#DB5801]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#454840]">{step.detail}</p>
                </div>
              );
            })}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* Contact Us Redirect Card Above FAQ */}
      <ContactRedirectBand
        eyebrow="Work With Aurexon"
        title="Looking to partner with our engineering team on a build?"
        description="If you are scoping custom software, web applications, ERP/CRM systems, API integrations, or supporting digital growth, reach out on our Contact Us page."
        borderedTop={false}
      />

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Careers"
          heading="Common questions about hiring, ownership, and roles at Aurexon."
          items={CAREERS_FAQS}
        />
      </div>
    </div>
  );
}
