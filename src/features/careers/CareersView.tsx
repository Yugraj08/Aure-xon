import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HIRING_PROCESS, OPEN_ROLES } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { CAREERS_FAQS } from '@/data/pageFaqs';

export function CareersView() {
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
            <span>Careers at Aurexon</span>
          </span>
        }
        title="Build systems that turn ad spend and operations into measurable scale."
        description="We are a lean, high-ownership team of engineers, performance marketers, automation builders, and creative strategists. No bloat layers—direct collaboration and shipped impact."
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

      {/* Open Roles Ledger */}
      <section id="open-roles" aria-label="Open positions" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          eyebrow={`Open Positions · ${OPEN_ROLES.length} Active Roles`}
          title="Join the engineering, automation, and growth teams."
          actionLabel="About Aurexon"
          actionHref="/about"
        />

        <ScrollRevealGroup className="divide-y divide-gold-primary/20 hairline-b">
          {OPEN_ROLES.map((role) => {
            const mailSubject = encodeURIComponent(`Application: ${role.title}`);
            return (
              <article
                key={role.slug}
                data-scroll-item
                className="group relative py-10 px-2 sm:px-4 hover:bg-elevated/60 transition-colors duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-taupe">
                      <span className="font-mono text-gold-primary">{role.index}</span>
                      <span className="text-gold-primary font-semibold">{role.department}</span>
                      <span>· {role.type}</span>
                    </div>
                    <h3 className="font-display text-[22px] font-bold text-pearl leading-snug">
                      {role.title}
                    </h3>
                    <div className="text-[13px] text-stone">{role.location}</div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-pearl/90">{role.summary}</p>
                    <ul className="space-y-1.5 pl-4 list-disc marker:text-gold-primary">
                      {role.requirements.map((req) => (
                        <li key={req} className="text-[13px] text-stone leading-relaxed">
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 flex lg:justify-end">
                    <Button
                      href={`mailto:${SITE_CONFIG.email}?subject=${mailSubject}`}
                      variant="secondary"
                      size="sm"
                    >
                      <span>Apply via Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </ScrollRevealGroup>
      </section>

      {/* 3-Step Hiring Process */}
      <section aria-label="Hiring process" className="mx-auto max-w-7xl px-6 pb-8">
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

      <CtaBand
        eyebrow="Don't See Your Role?"
        title="Send your portfolio or GitHub directly to our team."
        description={`Email ${SITE_CONFIG.email} with links to work you are proud of—we regularly create roles for exceptional builders and strategists.`}
        primaryLabel="Send General Application"
        primaryHref={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('General Application — Aurexon')}`}
        secondaryLabel="Learn About Us"
        secondaryHref="/about"
        borderedTop={true}
      />
    </>
  );
}
