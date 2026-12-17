'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useGsapContext } from '@/hooks/useGsapContext';

const HeroOrbitalScene = dynamic(() => import('@/components/three/HeroOrbitalScene'), {
  ssr: false,
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);

  useGsapContext(sectionRef, () => {
    const revealTargets = sectionRef.current?.querySelectorAll('[data-hero-reveal]');
    if (revealTargets && revealTargets.length > 0) {
      gsap.from(revealTargets, {
        yPercent: 105,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.12,
        clearProps: 'transform',
      });
    }

    if (textLayerRef.current && sectionRef.current) {
      gsap.to(textLayerRef.current, {
        y: -32,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Aurexon Revenue and Operations Engineering"
      className="relative w-full min-h-[600px] lg:min-h-[82svh] max-h-[900px] overflow-hidden bg-canvas hairline-b flex items-center"
    >
      {/* Crisp architectural engineering grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(13,13,15,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,13,15,0.04)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      {/* Warm brand-orange ambient glow behind the 3D orbital emblem */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_74%_48%,rgba(219,88,1,0.12)_0%,rgba(219,88,1,0.04)_36%,transparent_68%)]"
      />

      {/* Procedural Three.js Orbital Scene mounted dynamically after hydration */}
      <HeroOrbitalScene />

      {/* Left-edge readability fade into pure gallery white */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-canvas via-canvas/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-canvas/50 via-transparent to-canvas/90"
      />

      {/* Static HTML editorial copy + masked line entrance reveal */}
      <div
        ref={textLayerRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-20 md:pt-32 md:pb-28 will-change-transform"
      >
        <div className="max-w-2xl space-y-6">
          <div className="overflow-hidden">
            <div
              data-hero-reveal
              className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-primary"
            >
              <span className="h-[2px] w-8 bg-gold-primary" aria-hidden="true" />
              <span>Revenue &amp; Operations Engineering</span>
            </div>
          </div>

          <div className="overflow-hidden">
            <h1 data-hero-reveal>
              One integrated engine to bring customers, convert them &amp; automate operations.
            </h1>
          </div>

          <div className="overflow-hidden">
            <p data-hero-reveal className="max-w-xl text-[16px] text-stone leading-relaxed">
              Stop losing leads across disconnected ad agencies, slow websites, and manual
              spreadsheets. Aurexon unifies Meta &amp; Google acquisition, high-speed web
              engineering, official WhatsApp API bots, and custom ERP &amp; KPI dashboards under one
              accountable roof.
            </p>
          </div>

          <div className="overflow-hidden pt-2">
            <div data-hero-reveal className="flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="primary">
                <span>Get a quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#capabilities" variant="secondary">
                <span>Explore 7 Capabilities</span>
                <ArrowDownRight className="h-4 w-4 text-gold-primary" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
