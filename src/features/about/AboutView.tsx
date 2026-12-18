'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { COMPANY_PRINCIPLES } from '@/data/company';
import { ABOUT_FAQS } from '@/data/pageFaqs';
import { useGsapContext } from '@/hooks/useGsapContext';

const SERIF_STYLE = {
  fontFamily: 'var(--font-about-serif), Georgia, serif',
} as const;

const PHILOSOPHY_PILLARS = [
  {
    word: 'BUILD.',
    meaning:
      'Durable technical foundations first—pre-rendered Next.js storefronts, clean schemas, and custom ERP cores engineered for sub-2-second speed.',
  },
  {
    word: 'INNOVATE.',
    meaning:
      'Eliminate manual bottlenecks with official WhatsApp Business API automation, server-side CAPI attribution, and real-time executive KPI telemetry.',
  },
  {
    word: 'GROW.',
    meaning:
      'Compound measurable contribution margin through hook-tested creatives, full-funnel Meta & Google acquisition, and zero-silo accountability.',
  },
] as const;

const WORK_STEPS = [
  {
    title: 'Discover',
    detail:
      'Audit historical ad spend, pixel loss, website speed, WhatsApp handling, and spreadsheet bottlenecks within 72 hours.',
  },
  {
    title: 'Strategise',
    detail:
      'Map one connected architecture linking customer acquisition, conversion pages, conversational routing, and ERP data models.',
  },
  {
    title: 'Engineer',
    detail:
      'Build in strict TypeScript sprints—crafting custom web platforms, official WhatsApp API flows, and tailored ERP/BI modules.',
  },
  {
    title: 'Deploy',
    detail:
      'Launch into production with server-side CAPI verification, Core Web Vitals checks, role-based access control, and staff onboarding.',
  },
  {
    title: 'Evolve',
    detail:
      'Iterate weekly on live dashboard telemetry—scaling winning creative hooks, funnel conversion rates, and operational automation.',
  },
] as const;

interface AboutViewProps {
  serifClassName: string;
}

export function AboutView({ serifClassName }: AboutViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const processLineRef = useRef<HTMLSpanElement>(null);

  useGsapContext(containerRef, () => {
    const scope = containerRef.current;
    if (!scope) return;

    // Reveal editorial text blocks on scroll
    const fadeBlocks = scope.querySelectorAll('[data-about-reveal]');
    fadeBlocks.forEach((block) => {
      gsap.from(block, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: block,
          start: 'top 84%',
          once: true,
        },
      });
    });

    // Mission & Vision sculptural panel entrance
    const panels = scope.querySelectorAll('[data-mv-panel]');
    if (panels.length > 0) {
      gsap.from(panels, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: panels[0],
          start: 'top 82%',
          once: true,
        },
      });
    }

    // Philosophy word displacement on desktop & tactile lift on mobile
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const words = scope.querySelectorAll('[data-philosophy-word]');
      words.forEach((word, idx) => {
        gsap.fromTo(
          word,
          { x: idx % 2 === 0 ? -24 : 24 },
          {
            x: idx % 2 === 0 ? 16 : -16,
            ease: 'none',
            scrollTrigger: {
              trigger: word,
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.6,
            },
          }
        );
      });
    });

    mm.add('(max-width: 1023px)', () => {
      const words = scope.querySelectorAll('[data-philosophy-word]');
      if (words.length) {
        gsap.from(words, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: words[0],
            start: 'top 86%',
            once: true,
          },
        });
      }
    });

    // 5-stage process progress bar + sequential step reveals
    if (processLineRef.current) {
      gsap.from(processLineRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.1,
        ease: 'power3.inOut',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: processLineRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }

    const workSteps = scope.querySelectorAll('[data-work-step]');
    if (workSteps.length > 0) {
      gsap.from(workSteps, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: workSteps[0],
          start: 'top 84%',
          once: true,
        },
      });
    }
  }, []);

  return (
    <div ref={containerRef} className={`${serifClassName} bg-[#E3E4DB] text-[#111111]`}>
      {/* 1. Compact Case-Studies-Aligned Intro */}
      <PageHeader
        title="Engineering unified growth and software systems."
        description="Aurexon Technologies unifies performance marketing, high-speed web engineering, official WhatsApp Business API automation, custom ERPs, and executive KPI dashboards under one roof."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About Us' },
            ]}
          />
        }
      />

      {/* 2. Mission & Vision — Modular Artistic Panels */}
      <section aria-label="Mission and Vision" className="bg-[#E3E4DB] py-10 sm:py-14 border-b border-[#111111]/[0.12]">
        <div className="mx-auto max-w-7xl px-6 space-y-7">
          <div data-about-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              style={SERIF_STYLE}
              className="font-normal text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
            >
              Mission <span className="italic text-[#CC6B32]">&amp;</span> Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission Panel (Near-Black with Burnt-Orange organic cutout) */}
            <article
              data-mv-panel
              className="relative flex flex-col justify-between min-h-[310px] sm:min-h-[420px] rounded-[24px] sm:rounded-[28px] bg-[#111111] text-[#F4F4EE] p-6 sm:p-11 overflow-hidden touch-manipulation active:scale-[0.99] transition-transform duration-200"
            >
              <div className="relative z-10 space-y-4 sm:space-y-5 max-w-md">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#CC6B32]">
                  Our Mission
                </div>
                <h3
                  style={SERIF_STYLE}
                  className="font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] text-[#F4F4EE]"
                >
                  Turn fragmented marketing and manual ops into one{' '}
                  <span className="italic text-[#CC6B32]">accountable</span> engine.
                </h3>
                <p className="text-[15px] leading-relaxed !text-[#F4F4EE]/80">
                  We help B2B firms and D2C brands attract qualified buyers, convert them on fast
                  web experiences, and automate follow-ups, inventory, and billing through connected
                  software.
                </p>
              </div>

              {/* Abstract organic cutout inspired by Reference 1 */}
              <svg
                viewBox="0 0 420 140"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none mt-6 sm:mt-8 -mb-6 sm:-mb-11 -mx-6 sm:-mx-11 w-[calc(100%+3rem)] sm:w-[calc(100%+5.5rem)] h-28 sm:h-36"
              >
                <path
                  d="M0 140V84C42 48 96 42 138 78C174 108 214 104 246 66C282 24 346 18 420 64V140H0Z"
                  fill="#CC6B32"
                />
                <circle cx="318" cy="82" r="22" fill="#111111" />
              </svg>
            </article>

            {/* Vision Panel (Burnt-Orange with Off-White & Ink-Black organic forms) */}
            <article
              data-mv-panel
              className="relative flex flex-col justify-between min-h-[310px] sm:min-h-[420px] rounded-[24px] sm:rounded-[28px] bg-[#CC6B32] text-[#F4F4EE] p-6 sm:p-11 overflow-hidden touch-manipulation active:scale-[0.99] transition-transform duration-200"
            >
              <div className="relative z-10 space-y-4 sm:space-y-5 max-w-md">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#111111]">
                  Our Vision
                </div>
                <h3
                  style={SERIF_STYLE}
                  className="font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] text-[#F4F4EE]"
                >
                  A standard where software precision powers every{' '}
                  <span className="italic text-[#111111]">growth</span> decision.
                </h3>
                <p className="text-[15px] leading-relaxed !text-[#F4F4EE]/90">
                  To be the long-term engineering and growth partner of choice for founders across
                  India and global markets—making high-speed web infrastructure, WhatsApp API
                  automation, and live ERP clarity effortless.
                </p>
              </div>

              <svg
                viewBox="0 0 420 140"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none mt-6 sm:mt-8 -mb-6 sm:-mb-11 -mx-6 sm:-mx-11 w-[calc(100%+3rem)] sm:w-[calc(100%+5.5rem)] h-28 sm:h-36"
              >
                <path
                  d="M0 140V58C68 18 136 32 184 82C222 122 276 116 320 74C354 40 390 36 420 52V140H0Z"
                  fill="#F4F4EE"
                />
                <circle cx="116" cy="96" r="24" fill="#111111" />
              </svg>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Our Philosophy — BUILD. INNOVATE. GROW. */}
      <section aria-label="Our Philosophy" className="bg-[#111111] text-[#F4F4EE] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.word}
                data-about-reveal
                className="group py-8 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center overflow-hidden"
              >
                <div className="lg:col-span-7 overflow-hidden">
                  <div
                    data-philosophy-word
                    style={SERIF_STYLE}
                    className="text-[clamp(3rem,8.8vw,7rem)] leading-[0.86] tracking-[-0.03em] text-[#F4F4EE] group-hover:text-[#CC6B32] transition-colors duration-300 will-change-transform"
                  >
                    {pillar.word}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-relaxed !text-[#F4F4EE]/75 group-hover:!text-[#F4F4EE] transition-colors duration-300">
                    {pillar.meaning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What Makes Us Different — Minimal Editorial Blocks */}
      <section aria-label="What makes Aurexon different" className="bg-[#E3E4DB] py-14 sm:py-24 lg:py-28 border-b border-[#111111]/[0.12]">
        <div className="mx-auto max-w-7xl px-6 space-y-10 sm:space-y-14">
          <div data-about-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Engineering-first rigor, built for <span className="italic">commercial</span> proof.
              </h2>
            </div>
            <p className="lg:col-start-9 lg:col-span-4 text-[14px] !text-[#111111]/75">
              Four structural commitments separating Aurexon from siloed creative or software
              vendors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#111111]/[0.12]">
            {COMPANY_PRINCIPLES.map((item, idx) => (
              <article
                key={item.title}
                data-about-reveal
                className={`py-8 sm:py-12 border-b border-[#111111]/[0.12] space-y-3 ${
                  idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-[#111111]/[0.12]' : 'md:pl-10'
                }`}
              >
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#CC6B32]">
                  {item.summary}
                </div>
                <h3
                  style={SERIF_STYLE}
                  className="font-normal text-[28px] sm:text-[32px] leading-[1.08] text-[#111111]"
                >
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed !text-[#111111]/75">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How We Work — Discover -> Strategise -> Engineer -> Deploy -> Evolve */}
      <section aria-label="How we work" className="bg-[#F4F4EE] py-14 sm:py-24 lg:py-28 border-b border-[#111111]/[0.12]">
        <div className="mx-auto max-w-7xl px-6 space-y-10 sm:space-y-14">
          <div data-about-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Five disciplined stages from audit to scale.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111111] hover:text-[#CC6B32] transition-colors touch-manipulation active:scale-95"
            >
              <span>Inspect deployed blueprints</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#CC6B32] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="relative pt-6 sm:pt-8">
            <span
              ref={processLineRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-0 left-0 right-0 h-[1.5px] bg-[#CC6B32] will-change-transform"
            />
            <span
              aria-hidden="true"
              className="lg:hidden absolute top-0 left-0 right-0 h-px bg-[#111111]/15"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-8 lg:gap-6">
              {WORK_STEPS.map((step) => (
                <div
                  key={step.title}
                  data-work-step
                  className="space-y-2.5 sm:space-y-3 rounded-2xl sm:rounded-none bg-white/75 sm:bg-transparent border border-[#111111]/[0.08] sm:border-0 p-5 sm:p-0 touch-manipulation active:scale-[0.99] transition-transform"
                >
                  <h3
                    style={SERIF_STYLE}
                    className="font-normal text-[28px] sm:text-[30px] leading-none text-[#111111]"
                  >
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed !text-[#111111]/75">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        variant="editorial"
        eyebrow="FAQs · About Aurexon"
        heading="Common questions before partnering with Aurexon."
        items={ABOUT_FAQS}
      />
    </div>
  );
}
