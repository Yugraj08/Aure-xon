'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Rocket,
  SearchCheck,
  TrendingUp,
} from 'lucide-react';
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
      'Clean software foundations first: structured data models, typed web applications, backend APIs, and custom ERP/CRM modules built to stay maintainable.',
  },
  {
    word: 'INNOVATE.',
    meaning:
      'Connect isolated systems with reliable API integrations, official WhatsApp Business workflows, and scoped AI automation with clear human oversight.',
  },
  {
    word: 'GROW.',
    meaning:
      'Support operational software with executive reporting dashboards and targeted digital marketing when customer acquisition is the next priority.',
  },
] as const;

const WORK_STEPS = [
  {
    title: 'Discover',
    tag: 'Workflow & Stack Audit',
    icon: SearchCheck,
    detail:
      'Map operational bottlenecks, manual spreadsheet workarounds, existing ERP/CRM data models, and website or integration constraints.',
    highlights: ['Workflow Audit', 'Data & API Review'],
    gridSpan: 'lg:col-span-2',
  },
  {
    title: 'Strategise',
    tag: 'System Architecture',
    icon: Compass,
    detail:
      'Design a unified technical blueprint covering database entities, REST APIs, user roles, integrations, and milestone scope.',
    highlights: ['Database & API Spec', 'Access & Workflow Design'],
    gridSpan: 'lg:col-span-2',
  },
  {
    title: 'Engineer',
    tag: 'Sprint Delivery',
    icon: Code2,
    detail:
      'Build web applications, backend services, official WhatsApp API webhooks, scoped AI workflows, and tailored ERP or dashboard modules.',
    highlights: ['Custom Web & APIs', 'ERP, CRM & Automation'],
    gridSpan: 'lg:col-span-2',
  },
  {
    title: 'Deploy',
    tag: 'Release & Handover',
    icon: Rocket,
    detail:
      'Verify integration tests, role-based access control, retry handling, and team documentation before launching into production.',
    highlights: ['Automated Checks', 'Role-Based Access', 'Team Onboarding'],
    gridSpan: 'lg:col-span-3',
  },
  {
    title: 'Evolve',
    tag: 'Iterate & Support',
    icon: TrendingUp,
    detail:
      'Extend software features cleanly as business operations change by adding custom dashboards, automations, or supporting growth campaigns.',
    highlights: ['Reporting Portals', 'Workflow Extensions', 'Growth Support'],
    gridSpan: 'md:col-span-2 lg:col-span-3',
  },
] as const;

interface AboutViewProps {
  serifClassName: string;
}

export function AboutView({ serifClassName }: AboutViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<string>(WORK_STEPS[0].title);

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

    // Sequential tactile card reveal across the 5 operating cadence stages
    const workSteps = scope.querySelectorAll('[data-work-step]');
    if (workSteps.length > 0) {
      gsap.from(workSteps, {
        y: 30,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: workSteps[0],
          start: 'top 86%',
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
        title="Building Software for Real Business Problems"
        description="Based in Vadodara, Aurexon Technologies builds custom business software, backend APIs, ERP and CRM systems, workflow automation, and reporting dashboards, supported by digital growth services."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About Us' },
            ]}
          />
        }
      />

      {/* 2. Mission & Vision - Modular Artistic Panels */}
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
                  Replace fragmented tools and manual work with{' '}
                  <span className="italic text-[#CC6B32] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                    connected
                  </span>{' '}
                  software.
                </h3>
                <p
                  data-mv-text
                  className="text-[15px] leading-relaxed !text-[#F4F4EE]/80"
                >
                  We help businesses connect data and simplify operations through custom software,
                  backend APIs, ERP and CRM workflows, practical AI automation, and clear reporting
                  dashboards.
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
                    operational
                  </span>{' '}
                  workflow.
                </h3>
                <p
                  data-mv-text
                  className="text-[15px] leading-relaxed !text-[#F4F4EE]/90"
                >
                  To be a trusted software engineering partner from Vadodara for teams across India
                  and global markets, building reliable web applications, API integrations, ERP/CRM
                  systems, and AI automation backed by growth execution when needed.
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

      {/* 4. Our Philosophy - BUILD. INNOVATE. GROW. */}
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

      {/* 5. What Makes Us Different - Minimal Editorial Blocks */}
      <section aria-label="What makes Aurexon different" className="bg-[#E3E4DB] py-14 sm:py-24 lg:py-28 border-b border-[#111111]/[0.12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-14">
          <div data-about-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Software-first rigor, built for <span className="italic">operational</span> clarity.
              </h2>
            </div>
            <p className="lg:col-start-9 lg:col-span-4 text-[14px] !text-[#111111]/75">
              Four engineering commitments guiding how Aurexon architectures, integrates, and
              maintains business systems.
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

      {/* 6. How We Work - Interactive 5-Stage Bento Pipeline */}
      <section
        aria-label="How we work"
        className="bg-[#F4F4EE] py-14 sm:py-24 lg:py-28 border-b border-[#111111]/[0.12]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8 sm:space-y-12">
          <div
            data-about-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#111111]/[0.08] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#CC6B32]">
                <span>Operating Cadence</span>
              </div>
              <h2
                style={SERIF_STYLE}
                className="font-normal text-[clamp(2.35rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] !text-[#111111]"
              >
                Five disciplined stages from <span className="italic text-[#CC6B32]">discovery</span> to{' '}
                release.
              </h2>
            </div>

            <Link
              href="/case-studies"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white border border-[#111111]/[0.10] hover:border-[#CC6B32]/50 px-5 py-3 text-[13px] font-semibold text-[#111111] hover:text-[#CC6B32] shadow-[0_6px_20px_rgba(17,17,17,0.04)] transition-all duration-200 touch-manipulation active:scale-95"
            >
              <span>Inspect deployed blueprints</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#CC6B32] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Interactive Connected Pipeline Rail */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {WORK_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isSelected = activeStage === step.title;
              return (
                <div key={step.title} className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveStage(step.title)}
                    onMouseEnter={() => setActiveStage(step.title)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold touch-manipulation active:scale-95 transition-colors duration-200 ${
                      isSelected
                        ? 'text-white'
                        : 'bg-white/85 border border-[#111111]/[0.09] text-[#454840] hover:text-[#111111] hover:border-[#CC6B32]/35'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="about-cadence-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_8px_20px_rgba(17,17,17,0.16)]"
                      />
                    ) : null}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 ${
                        isSelected ? 'text-[#E3854F]' : 'text-[#CC6B32]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{step.title}</span>
                  </button>

                  {index < WORK_STEPS.length - 1 ? (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#111111]/25 shrink-0 hidden sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* 3-over-2 Editorial Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
            {WORK_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isHighlighted = activeStage === step.title;
              return (
                <article
                  key={step.title}
                  data-work-step
                  onMouseEnter={() => setActiveStage(step.title)}
                  onClick={() => setActiveStage(step.title)}
                  className={`group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 cursor-pointer touch-manipulation active:scale-[0.99] ${step.gridSpan} ${
                    isHighlighted
                      ? 'bg-white border-[#CC6B32]/50 shadow-[0_22px_50px_rgba(17,17,17,0.08)] -translate-y-0.5'
                      : 'bg-white/80 border-[#111111]/[0.09] hover:bg-white hover:border-[#CC6B32]/35 shadow-[0_8px_24px_rgba(17,17,17,0.03)]'
                  }`}
                >
                  {/* Subtle top accent progress sheen */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-6 right-6 h-[2px] rounded-full transition-opacity duration-300 ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-[#CC6B32] via-[#E3854F] to-transparent opacity-100'
                        : 'bg-[#CC6B32]/40 opacity-0 group-hover:opacity-60'
                    }`}
                  />

                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors duration-200 ${
                          isHighlighted
                            ? 'bg-[#CC6B32] border-[#CC6B32] text-white shadow-[0_8px_18px_rgba(204,107,50,0.28)]'
                            : 'bg-[#FBF4EC] border-[#CC6B32]/20 text-[#CC6B32]'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4EE] border border-[#111111]/[0.07] px-3 py-1 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#454840]">
                        <span>{step.tag}</span>
                        {index < WORK_STEPS.length - 1 ? (
                          <ArrowRight
                            className={`h-3 w-3 transition-transform duration-200 ${
                              isHighlighted
                                ? 'text-[#CC6B32] translate-x-0.5'
                                : 'text-[#111111]/35'
                            }`}
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3
                        style={SERIF_STYLE}
                        className="font-normal text-[30px] sm:text-[34px] leading-[1.02] text-[#111111]"
                      >
                        {step.title}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed !text-[#111111]/75">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#111111]/[0.07] flex flex-wrap items-center gap-2">
                    {step.highlights.map((chip) => (
                      <span
                        key={chip}
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors duration-200 ${
                          isHighlighted
                            ? 'bg-[#FBF4EC] text-[#111111] border border-[#CC6B32]/25'
                            : 'bg-[#F4F4EE]/90 text-[#454840] border border-[#111111]/[0.06]'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bg-[#F4F4EE]">
        <ContactRedirectBand
          eyebrow="Work With Aurexon"
          title="Need custom software, ERP modules, or API integrations?"
          description="Share your operational requirements on our Contact Us page to discuss system architecture, timelines, and deliverables with our Vadodara engineering team."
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
