'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_PRINCIPLES } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { AboutHero } from '@/features/about/AboutHero';
import { useGsapContext } from '@/hooks/useGsapContext';

const SERIF_STYLE = {
  fontFamily: 'var(--font-about-serif), Georgia, serif',
} as const;

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    word: 'BUILD.',
    meaning:
      'Durable technical foundations first—pre-rendered Next.js storefronts, clean schemas, and custom ERP cores engineered for sub-2-second speed.',
  },
  {
    index: '02',
    word: 'INNOVATE.',
    meaning:
      'Eliminate manual bottlenecks with official WhatsApp Business API automation, server-side CAPI attribution, and real-time executive KPI telemetry.',
  },
  {
    index: '03',
    word: 'GROW.',
    meaning:
      'Compound measurable contribution margin through hook-tested creatives, full-funnel Meta & Google acquisition, and zero-silo accountability.',
  },
] as const;

const WORK_STEPS = [
  {
    index: '01',
    title: 'Discover',
    detail:
      'Audit historical ad spend, pixel loss, website speed, WhatsApp handling, and spreadsheet bottlenecks within 72 hours.',
  },
  {
    index: '02',
    title: 'Strategise',
    detail:
      'Map one connected architecture linking customer acquisition, conversion pages, conversational routing, and ERP data models.',
  },
  {
    index: '03',
    title: 'Engineer',
    detail:
      'Build in strict TypeScript sprints—crafting custom web platforms, official WhatsApp API flows, and tailored ERP/BI modules.',
  },
  {
    index: '04',
    title: 'Deploy',
    detail:
      'Launch into production with server-side CAPI verification, Core Web Vitals checks, role-based access control, and staff onboarding.',
  },
  {
    index: '05',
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
  const closingCtaRef = useRef<HTMLDivElement>(null);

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

    // Philosophy horizontal scroll-driven word displacement on desktop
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

  // Magnetic attraction on closing circular CTA
  useEffect(() => {
    const el = closingCtaRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      xTo((event.clientX - (rect.left + rect.width / 2)) * 0.3);
      yTo((event.clientY - (rect.top + rect.height / 2)) * 0.3);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className={`${serifClassName} bg-[#E3E4DB] text-[#111111]`}>
      {/* 1. Layered Editorial Hero */}
      <AboutHero />

      {/* 2. Who We Are & Our Story */}
      <section aria-label="Who we are and our story" className="bg-[#F4F4EE] border-b border-[#111111]/12 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 space-y-14">
          <div data-about-reveal className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
            <span className="h-1.5 w-1.5 bg-[#CC6B32]" aria-hidden="true" />
            <span>01 · Who We Are &amp; Our Story</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div data-about-reveal className="lg:col-span-7">
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.5rem,5.8vw,5rem)] leading-[0.95] tracking-[-0.025em] !text-[#111111]"
              >
                One unified partner replacing disconnected agencies with{' '}
                <span className="italic text-[#CC6B32]">engineered systems.</span>
              </h2>
            </div>

            <div data-about-reveal className="lg:col-start-9 lg:col-span-4 space-y-5 lg:pt-3">
              <p className="text-[15px] leading-relaxed !text-[#111111]/80">
                Most growing businesses hire one vendor for paid ads, another for their website,
                and spreadsheets to hold daily operations together. Leads fall through the cracks,
                page speed slows down campaigns, and founders lack live financial visibility.
              </p>
              <p className="text-[15px] leading-relaxed !text-[#111111]/80">
                From our headquarters in Vadodara, Aurexon Technologies bridges growth and
                software—uniting Meta &amp; Google acquisition, high-speed web products, official
                WhatsApp Business API bots, custom ERPs, and live KPI dashboards under one
                product-driven engineering roof.
              </p>
              <div className="pt-2 border-t border-[#111111]/12 text-[11px] font-mono uppercase tracking-[0.16em] text-[#111111]/60">
                {SITE_CONFIG.headquarters}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision — Modular Artistic Panels */}
      <section aria-label="Mission and Vision" className="bg-[#E3E4DB] py-24 sm:py-32 border-b border-[#111111]/12">
        <div className="mx-auto max-w-7xl px-6 space-y-12">
          <div data-about-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
                02 · Purpose &amp; Direction
              </div>
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Mission <span className="italic text-[#CC6B32]">&amp;</span> Vision
              </h2>
            </div>
            <p className="max-w-sm text-[14px] !text-[#111111]/72">
              Two anchors guiding every line of code, creative sprint, and automation pipeline we
              ship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission Panel (Near-Black with Burnt-Orange organic cutout) */}
            <article
              data-mv-panel
              className="relative flex flex-col justify-between min-h-[380px] sm:min-h-[430px] rounded-[28px] bg-[#111111] text-[#F4F4EE] p-8 sm:p-11 overflow-hidden"
            >
              <div className="relative z-10 space-y-5 max-w-md">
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
                <p className="text-[15px] leading-relaxed !text-[#F4F4EE]/78">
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
                className="pointer-events-none mt-8 -mb-11 -mx-11 w-[calc(100%+5.5rem)] h-32 sm:h-36"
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
              className="relative flex flex-col justify-between min-h-[380px] sm:min-h-[430px] rounded-[28px] bg-[#CC6B32] text-[#F4F4EE] p-8 sm:p-11 overflow-hidden"
            >
              <div className="relative z-10 space-y-5 max-w-md">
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
                className="pointer-events-none mt-8 -mb-11 -mx-11 w-[calc(100%+5.5rem)] h-32 sm:h-36"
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
      <section aria-label="Our Philosophy" className="bg-[#111111] text-[#F4F4EE] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 space-y-12">
          <div data-about-reveal className="flex items-center justify-between border-b border-white/12 pb-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
              03 · Our Philosophy
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#F4F4EE]/55">
              Three Compounding Principles
            </span>
          </div>

          <div className="divide-y divide-white/12 border-b border-white/12">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.word}
                data-about-reveal
                className="group py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center overflow-hidden"
              >
                <div className="lg:col-span-1 font-mono text-[12px] text-[#CC6B32]">
                  {pillar.index}
                </div>

                <div className="lg:col-span-6 overflow-hidden">
                  <div
                    data-philosophy-word
                    style={SERIF_STYLE}
                    className="text-[clamp(3.2rem,8.8vw,7rem)] leading-[0.86] tracking-[-0.03em] text-[#F4F4EE] group-hover:text-[#CC6B32] transition-colors duration-300 will-change-transform"
                  >
                    {pillar.word}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-relaxed !text-[#F4F4EE]/76 group-hover:!text-[#F4F4EE] transition-colors duration-300">
                    {pillar.meaning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What Makes Us Different — Minimal Editorial Blocks */}
      <section aria-label="What makes Aurexon different" className="bg-[#E3E4DB] py-24 sm:py-32 border-b border-[#111111]/12">
        <div className="mx-auto max-w-7xl px-6 space-y-14">
          <div data-about-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
                04 · What Makes Us Different
              </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#111111]/12">
            {COMPANY_PRINCIPLES.map((item, idx) => (
              <article
                key={item.index}
                data-about-reveal
                className={`py-10 sm:py-12 border-b border-[#111111]/12 space-y-4 ${
                  idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-[#111111]/12' : 'md:pl-10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    style={SERIF_STYLE}
                    className="text-[42px] leading-none text-[#CC6B32] italic"
                  >
                    {item.index}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#111111]/55">
                    {item.summary}
                  </span>
                </div>
                <h3
                  style={SERIF_STYLE}
                  className="font-normal text-[28px] sm:text-[32px] leading-[1.08] text-[#111111]"
                >
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed !text-[#111111]/76">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How We Work — Discover -> Strategise -> Engineer -> Deploy -> Evolve */}
      <section aria-label="How we work" className="bg-[#F4F4EE] py-24 sm:py-32 border-b border-[#111111]/12">
        <div className="mx-auto max-w-7xl px-6 space-y-14">
          <div data-about-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
                05 · How We Work
              </div>
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Five disciplined stages from audit to scale.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111111] hover:text-[#CC6B32] transition-colors"
            >
              <span>Inspect deployed blueprints</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#CC6B32] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="relative pt-8">
            <span
              ref={processLineRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-0 left-0 right-0 h-[1.5px] bg-[#CC6B32] will-change-transform"
            />
            <span
              aria-hidden="true"
              className="lg:hidden absolute top-0 left-0 right-0 h-px bg-[#111111]/15"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
              {WORK_STEPS.map((step) => (
                <div key={step.index} data-work-step className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#CC6B32]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#CC6B32]" aria-hidden="true" />
                    <span>{step.index}</span>
                  </div>
                  <h3
                    style={SERIF_STYLE}
                    className="font-normal text-[30px] leading-none text-[#111111]"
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

      {/* 7. Closing Editorial CTA */}
      <section aria-label="Start a conversation" className="bg-[#E3E4DB] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-about-reveal className="lg:col-span-8 space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#CC6B32]">
                06 · Next Step
              </div>
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.8rem,7vw,6.25rem)] leading-[0.9] tracking-[-0.03em] !text-[#111111]"
              >
                Let&apos;s build something{' '}
                <span className="italic text-[#CC6B32]">meaningful.</span>
              </h2>
              <p className="max-w-xl text-[15px] !text-[#111111]/78">
                Share your acquisition, website, WhatsApp automation, or ERP goals—we will return a
                scoped technical &amp; growth blueprint within 72 hours.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-5">
              <div ref={closingCtaRef} className="inline-flex will-change-transform">
                <Link
                  href="/contact"
                  className="group flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-[#111111] text-[#F4F4EE] transition-colors duration-300 hover:bg-[#CC6B32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC6B32]"
                >
                  <span className="inline-flex flex-col items-center text-center text-[12px] font-medium uppercase tracking-[0.08em]">
                    <span>Get a</span>
                    <span className="inline-flex items-center gap-0.5">
                      <span>Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </div>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[13px] font-mono text-[#111111]/75 hover:text-[#CC6B32] border-b border-[#111111]/25 pb-0.5 transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
