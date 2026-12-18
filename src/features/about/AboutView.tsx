'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ContactRedirectBand } from '@/components/sections/ContactRedirectBand';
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

    // Mission & Vision sculptural panel entrance + liquid wave & orb choreography
    const panels = scope.querySelectorAll('[data-mv-panel]');
    if (panels.length > 0) {
      gsap.from(panels, {
        y: 44,
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: panels[0],
          start: 'top 84%',
          once: true,
        },
      });

      const mvTexts = scope.querySelectorAll('[data-mv-text]');
      if (mvTexts.length > 0) {
        gsap.from(mvTexts, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: panels[0],
            start: 'top 84%',
            once: true,
          },
        });
      }
    }

    // Continuous organic wave swell & orb levitation (idle breathing)
    const backWaves = scope.querySelectorAll('[data-mv-wave-back]');
    backWaves.forEach((wave, idx) => {
      gsap.fromTo(
        wave,
        { xPercent: idx % 2 === 0 ? -4 : 4, y: 2 },
        {
          xPercent: idx % 2 === 0 ? 4 : -4,
          y: -3,
          duration: 6.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    });

    const frontWaves = scope.querySelectorAll('[data-mv-wave-front]');
    frontWaves.forEach((wave, idx) => {
      gsap.fromTo(
        wave,
        { xPercent: idx % 2 === 0 ? 3 : -3, y: -2 },
        {
          xPercent: idx % 2 === 0 ? -4 : 4,
          y: 3,
          duration: 4.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    });

    const orbs = scope.querySelectorAll('[data-mv-orb]');
    orbs.forEach((orb, idx) => {
      gsap.fromTo(
        orb,
        { y: idx % 2 === 0 ? -5 : 5, x: idx % 2 === 0 ? -3 : 3, scale: 0.97 },
        {
          y: idx % 2 === 0 ? 5 : -5,
          x: idx % 2 === 0 ? 3 : -3,
          scale: 1.04,
          duration: 3.6 + idx * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    });

    // Bidirectional scroll-driven wave & orb creation from the bottom edge (scroll down = rises/builds, scroll up = recedes)
    panels.forEach((panel, idx) => {
      const waveRiseBack = panel.querySelector<HTMLElement>('[data-mv-wave-rise-back]');
      const waveRiseFront = panel.querySelector<HTMLElement>('[data-mv-wave-rise-front]');
      const orbScroll = panel.querySelector<HTMLElement>('[data-mv-orb-scroll]');
      const waveSurge = panel.querySelector<HTMLElement>('[data-mv-wave-surge]');

      if (!waveRiseBack || !waveRiseFront || !orbScroll) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          start: 'bottom 98%',
          end: 'bottom 18%',
          scrub: 0.4,
        },
      });

      // Phase 1 (0 -> 0.6): Waves & orb sculpt and rise upward out of the bottom edge
      tl.fromTo(
        waveRiseBack,
        { yPercent: 88, scaleY: 0.25, xPercent: idx % 2 === 0 ? -8 : 8, transformOrigin: 'bottom center' },
        { yPercent: 0, scaleY: 1, xPercent: 0, duration: 0.55, ease: 'power2.out' },
        0
      )
        .fromTo(
          waveRiseFront,
          { yPercent: 100, scaleY: 0.18, xPercent: idx % 2 === 0 ? 10 : -10, transformOrigin: 'bottom center' },
          { yPercent: 0, scaleY: 1, xPercent: 0, duration: 0.6, ease: 'power2.out' },
          0.05
        )
        .fromTo(
          orbScroll,
          { y: 74, scale: 0.3, opacity: 0.15 },
          { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.4)' },
          0.12
        )
        // Phase 2 (0.6 -> 1): Gentle lateral flow & crest swell while scrolling past
        .to(
          waveRiseBack,
          { xPercent: idx % 2 === 0 ? 5 : -5, scaleY: 1.07, duration: 0.4, ease: 'none' },
          0.6
        )
        .to(
          waveRiseFront,
          { xPercent: idx % 2 === 0 ? -5 : 5, scaleY: 1.05, duration: 0.4, ease: 'none' },
          0.6
        )
        .to(
          orbScroll,
          { y: -12, duration: 0.4, ease: 'none' },
          0.6
        );

      // Reactive scroll-velocity liquid surge on scroll up & down
      if (waveSurge) {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = self.getVelocity();
            const clampedY = Math.max(-10, Math.min(10, vel * -0.005));
            const stretch = 1 + Math.min(0.14, Math.abs(vel) * 0.00005);
            gsap.to(waveSurge, {
              y: clampedY,
              scaleY: stretch,
              transformOrigin: 'bottom center',
              duration: 0.35,
              ease: 'power2.out',
              overwrite: 'auto',
              onComplete: () => {
                gsap.to(waveSurge, {
                  y: 0,
                  scaleY: 1,
                  duration: 0.65,
                  ease: 'elastic.out(1, 0.55)',
                  overwrite: 'auto',
                });
              },
            });
          },
        });
      }
    });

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

  const handlePanelPointerMove = (
    event: PointerEvent<HTMLElement>,
    accentColor: string
  ) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const panel = event.currentTarget;
    const rect = panel.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const nx = (px / rect.width - 0.5) * 2;
    const ny = (py / rect.height - 0.5) * 2;

    const glow = panel.querySelector<HTMLElement>('[data-mv-glow]');
    if (glow) {
      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(420px circle at ${px}px ${py}px, ${accentColor}, transparent 68%)`;
    }

    const orbTrack = panel.querySelector<HTMLElement>('[data-mv-orb-track]');
    if (orbTrack) {
      gsap.to(orbTrack, {
        x: nx * 16,
        y: ny * 12,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handlePanelPointerLeave = (event: PointerEvent<HTMLElement>) => {
    const panel = event.currentTarget;
    const glow = panel.querySelector<HTMLElement>('[data-mv-glow]');
    if (glow) {
      glow.style.opacity = '0';
    }

    const orbTrack = panel.querySelector<HTMLElement>('[data-mv-orb-track]');
    if (orbTrack) {
      gsap.to(orbTrack, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.55)',
        overwrite: 'auto',
      });
    }
  };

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
            {/* Mission Panel (Near-Black with Animated Burnt-Orange Liquid Wave & Tracking Orb) */}
            <article
              data-mv-panel
              onPointerMove={(e) => handlePanelPointerMove(e, 'rgba(204, 107, 50, 0.22)')}
              onPointerLeave={handlePanelPointerLeave}
              className="group relative flex flex-col justify-between min-h-[320px] sm:min-h-[430px] rounded-[24px] sm:rounded-[28px] bg-[#111111] text-[#F4F4EE] p-6 sm:p-11 overflow-hidden touch-manipulation active:scale-[0.99] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(17,17,17,0.22)]"
            >
              <span
                data-mv-glow
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 space-y-4 sm:space-y-5 max-w-md">
                <div
                  data-mv-text
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#CC6B32]"
                >
                  Our Mission
                </div>
                <h3
                  data-mv-text
                  style={SERIF_STYLE}
                  className="font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] text-[#F4F4EE]"
                >
                  Turn fragmented marketing and manual ops into one{' '}
                  <span className="italic text-[#CC6B32] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                    accountable
                  </span>{' '}
                  engine.
                </h3>
                <p
                  data-mv-text
                  className="text-[15px] leading-relaxed !text-[#F4F4EE]/80"
                >
                  We help B2B firms and D2C brands attract qualified buyers, convert them on fast
                  web experiences, and automate follow-ups, inventory, and billing through connected
                  software.
                </p>
              </div>

              {/* Full-Bleed Animated Liquid Organic Cutout */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mt-6 sm:mt-8 -mb-6 sm:-mb-11 -mx-6 sm:-mx-11 h-28 sm:h-36 overflow-hidden"
              >
                <div data-mv-wave-surge className="absolute inset-0 will-change-transform">
                  <div
                    data-mv-wave-rise-back
                    className="absolute inset-0 will-change-transform"
                  >
                    {/* Counter-phase Back Wave */}
                    <svg
                      data-mv-wave-back
                      viewBox="0 0 600 160"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute bottom-0 -left-[12%] w-[124%] h-full will-change-transform opacity-30"
                    >
                      <path
                        d="M0 160V90C75 38 155 48 225 96C295 144 375 112 445 58C505 14 555 24 600 66V160H0Z"
                        fill="#EA6A15"
                      />
                    </svg>
                  </div>

                  <div
                    data-mv-wave-rise-front
                    className="absolute inset-0 will-change-transform"
                  >
                    {/* Primary Burnt-Orange Wave */}
                    <svg
                      data-mv-wave-front
                      viewBox="0 0 600 160"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute bottom-0 -left-[12%] w-[124%] h-full will-change-transform"
                    >
                      <path
                        d="M0 160V94C65 44 140 36 205 84C260 124 315 118 365 72C420 20 510 14 600 70V160H0Z"
                        fill="#CC6B32"
                      />
                    </svg>
                  </div>
                </div>

                {/* Scroll-Created, Floating & Pointer-Tracking Sculptural Orb */}
                <div
                  data-mv-orb-scroll
                  className="absolute right-[18%] bottom-[22%] will-change-transform"
                >
                  <div data-mv-orb-track className="will-change-transform">
                    <span
                      data-mv-orb
                      className="block h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.22)] ring-1 ring-[#F4F4EE]/10 will-change-transform"
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* Vision Panel (Burnt-Orange with Animated Cream Liquid Wave & Tracking Orb) */}
            <article
              data-mv-panel
              onPointerMove={(e) => handlePanelPointerMove(e, 'rgba(244, 244, 238, 0.24)')}
              onPointerLeave={handlePanelPointerLeave}
              className="group relative flex flex-col justify-between min-h-[320px] sm:min-h-[430px] rounded-[24px] sm:rounded-[28px] bg-[#CC6B32] text-[#F4F4EE] p-6 sm:p-11 overflow-hidden touch-manipulation active:scale-[0.99] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(204,107,50,0.28)]"
            >
              <span
                data-mv-glow
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 space-y-4 sm:space-y-5 max-w-md">
                <div
                  data-mv-text
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#111111]"
                >
                  Our Vision
                </div>
                <h3
                  data-mv-text
                  style={SERIF_STYLE}
                  className="font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] text-[#F4F4EE]"
                >
                  A standard where software precision powers every{' '}
                  <span className="italic text-[#111111] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                    growth
                  </span>{' '}
                  decision.
                </h3>
                <p
                  data-mv-text
                  className="text-[15px] leading-relaxed !text-[#F4F4EE]/90"
                >
                  To be the long-term engineering and growth partner of choice for founders across
                  India and global markets—making high-speed web infrastructure, WhatsApp API
                  automation, and live ERP clarity effortless.
                </p>
              </div>

              {/* Full-Bleed Animated Cream Liquid Cutout */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mt-6 sm:mt-8 -mb-6 sm:-mb-11 -mx-6 sm:-mx-11 h-28 sm:h-36 overflow-hidden"
              >
                <div data-mv-wave-surge className="absolute inset-0 will-change-transform">
                  <div
                    data-mv-wave-rise-back
                    className="absolute inset-0 will-change-transform"
                  >
                    {/* Counter-phase Translucent Cream Wave */}
                    <svg
                      data-mv-wave-back
                      viewBox="0 0 600 160"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute bottom-0 -left-[12%] w-[124%] h-full will-change-transform opacity-40"
                    >
                      <path
                        d="M0 160V72C85 22 185 38 255 92C315 138 395 118 465 62C520 20 565 28 600 58V160H0Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>

                  <div
                    data-mv-wave-rise-front
                    className="absolute inset-0 will-change-transform"
                  >
                    {/* Primary Warm Cream Wave */}
                    <svg
                      data-mv-wave-front
                      viewBox="0 0 600 160"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute bottom-0 -left-[12%] w-[124%] h-full will-change-transform"
                    >
                      <path
                        d="M0 160V64C95 18 190 32 258 88C312 134 388 128 450 78C502 36 555 34 600 54V160H0Z"
                        fill="#F4F4EE"
                      />
                    </svg>
                  </div>
                </div>

                {/* Scroll-Created, Floating & Pointer-Tracking Sculptural Orb */}
                <div
                  data-mv-orb-scroll
                  className="absolute left-[22%] bottom-[20%] will-change-transform"
                >
                  <div data-mv-orb-track className="will-change-transform">
                    <span
                      data-mv-orb
                      className="block h-11 w-11 sm:h-14 sm:w-14 rounded-full bg-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.18)] ring-1 ring-[#111111]/10 will-change-transform"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Our Philosophy — BUILD. INNOVATE. GROW. */}
      <section aria-label="Our Philosophy" className="bg-[#111111] text-[#F4F4EE] py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-14">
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-14">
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

      <div className="bg-[#F4F4EE]">
        <ContactRedirectBand
          eyebrow="Partner With Us"
          title="Ready to unify marketing and software under one roof?"
          description="Share your project requirements on our Contact Us page and receive a structured technical roadmap within 72 hours."
          borderedTop={false}
        />
      </div>

      <FaqAccordion
        variant="editorial"
        eyebrow="FAQs · About Aurexon"
        heading="Common questions before partnering with Aurexon."
        items={ABOUT_FAQS}
      />
    </div>
  );
}
