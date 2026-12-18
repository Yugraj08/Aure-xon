'use client';

import { Suspense, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { GLOBAL_HUBS, SITE_CONFIG } from '@/data/navigation';
import { CONTACT_FAQS } from '@/data/pageFaqs';
import { QuoteForm } from '@/features/contact/QuoteForm';
import { useGsapContext } from '@/hooks/useGsapContext';

const DIAGNOSTIC_PROMISES = [
  {
    icon: Search,
    title: 'Channel & Stack Audit',
    detail:
      'We inspect ad tracking signal loss, website Core Web Vitals, WhatsApp workflows, and manual spreadsheet leaks.',
  },
  {
    icon: Compass,
    title: 'Sprint & Systems Blueprint',
    detail:
      'Receive concrete technical architecture, API integrations, and milestone sprints mapped to commercial ROI.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Commercials',
    detail:
      'Fixed-milestone scope without agency lock-in—you retain 100% ownership of source code, data, and ad accounts.',
  },
] as const;

function QuoteFormFallback() {
  return (
    <div className="py-16 text-center space-y-3">
      <div className="mx-auto h-6 w-6 rounded-full border-2 border-[#DB5801] border-t-transparent animate-spin" />
      <p className="text-[14px] text-[#454840]">Loading interactive capability configurator...</p>
    </div>
  );
}

export function ContactView() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(containerRef, () => {
    const scope = containerRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const formPanel = scope.querySelector('[data-contact-form-panel]');
      const cards = scope.querySelectorAll('[data-contact-card]');

      if (formPanel) {
        gsap.from(formPanel, {
          y: 26,
          scale: 0.985,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (cards.length > 0) {
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    });

    mm.add('(max-width: 1023px)', () => {
      const formPanel = scope.querySelector('[data-contact-form-panel]');
      const cards = scope.querySelectorAll('[data-contact-card]');

      if (formPanel) {
        gsap.from(formPanel, {
          y: 20,
          opacity: 0,
          duration: 0.58,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      cards.forEach((card) => {
        gsap.from(card, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="bg-[#F3F3EC]">
      <PageHeader
        title="Let’s build your next growth & software leap."
        description="Configure your scope below or reach our engineering leads directly. Receive a tailored technical audit, sprint architecture, and commercial quote within 72 hours."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact Us' },
            ]}
          />
        }
      />

      <section
        aria-label="Contact Us & Project Scoping"
        className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Interactive Project Brief & Configurator Card (first on mobile) */}
          <div
            data-contact-form-panel
            className="order-1 lg:order-2 lg:col-span-7 rounded-[24px] sm:rounded-[28px] bg-white/95 border border-[#111111]/[0.09] shadow-[0_24px_60px_rgba(17,17,17,0.06)] p-5 sm:p-8 lg:p-10 will-change-transform"
          >
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>

          {/* Studio Concierge, Direct Channels & 72h Audit Column */}
          <aside className="order-2 lg:order-1 lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            {/* Instant Channels Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-contact-card
                className="group rounded-2xl bg-white/95 border border-[#111111]/[0.09] hover:border-[#DB5801]/45 hover:bg-[#FBF4EC]/75 p-5 flex items-start justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] touch-manipulation active:scale-[0.985] transition-all duration-200 will-change-transform"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6EE] text-[#176838] border border-[#176838]/15">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                      WhatsApp Direct
                    </div>
                    <div className="font-display text-[17px] font-bold text-[#111111] group-hover:text-[#DB5801] transition-colors">
                      {SITE_CONFIG.whatsappDisplay}
                    </div>
                    <p className="text-[12.5px] leading-snug text-[#454840]">
                      Fastest channel · Typically replies under 2 hours
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 mt-1 text-[#DB5801] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                data-contact-card
                className="group rounded-2xl bg-white/95 border border-[#111111]/[0.09] hover:border-[#DB5801]/45 hover:bg-[#FBF4EC]/75 p-5 flex items-start justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] touch-manipulation active:scale-[0.985] transition-all duration-200 will-change-transform"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF4EC] text-[#DB5801] border border-[#DB5801]/20">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                      Direct Email Desk
                    </div>
                    <div className="font-display text-[17px] font-bold text-[#111111] group-hover:text-[#DB5801] transition-colors truncate">
                      {SITE_CONFIG.email}
                    </div>
                    <p className="text-[12.5px] leading-snug text-[#454840]">
                      Share RFPs, decks, or architecture docs directly
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 mt-1 text-[#DB5801] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* 72-Hour Diagnostic Promise Card */}
            <div
              data-contact-card
              className="rounded-[24px] bg-[#E3E4DB]/85 border border-[#111111]/[0.09] p-5 sm:p-6 space-y-5 will-change-transform"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>72-Hour Diagnostic</span>
                </span>
                <span className="rounded-full bg-white/80 border border-[#111111]/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-[#111111]">
                  Zero cost audit
                </span>
              </div>

              <h2 className="!text-[22px] !leading-snug text-[#111111]">
                What your initial scope &amp; technical audit includes.
              </h2>

              <ul className="space-y-4">
                {DIAGNOSTIC_PROMISES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/90 border border-[#111111]/[0.08] text-[#DB5801]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="space-y-0.5">
                        <div className="text-[13.5px] font-semibold text-[#111111]">
                          {item.title}
                        </div>
                        <p className="text-[12.5px] leading-relaxed text-[#454840]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Studio HQ & Global Delivery Hubs Card */}
            <div
              data-contact-card
              className="rounded-2xl bg-[#FBF4EC]/85 border border-[#DB5801]/20 p-5 sm:p-6 space-y-3.5 will-change-transform"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Studio Headquarters</span>
              </div>
              <div className="text-[14.5px] font-semibold text-[#111111] leading-snug">
                {SITE_CONFIG.headquarters}
              </div>
              <div className="flex flex-wrap gap-2 pt-0.5">
                {GLOBAL_HUBS.map((hub) => (
                  <span
                    key={hub.city}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#111111]/[0.08] px-3 py-1 text-[11px] font-medium text-[#454840]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DB5801]" aria-hidden="true" />
                    <span>
                      {hub.city} · {hub.country}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="border-t border-[#111111]/[0.10]">
        <FaqAccordion
          variant="editorial"
          eyebrow="FAQs · Scoping & Audit"
          heading="Common questions before submitting your project brief."
          items={CONTACT_FAQS}
        />
      </div>
    </div>
  );
}
