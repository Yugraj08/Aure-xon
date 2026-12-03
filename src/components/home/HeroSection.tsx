'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

const HeroOrbitalScene = dynamic(() => import('@/components/three/HeroOrbitalScene'), {
  ssr: false,
});

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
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
      className="relative w-full aspect-[16/9] min-h-[580px] lg:min-h-[82svh] max-h-[920px] overflow-hidden bg-[#050506] hairline-b flex items-center"
    >
      {/* Inline Obsidian & Champagne-Gold SVG fallback layer */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      >
        <defs>
          <linearGradient id="heroFallbackBg" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#050506" />
            <stop offset="60%" stopColor="#0E0C0A" />
            <stop offset="100%" stopColor="#050506" />
          </linearGradient>
          <linearGradient id="heroFallbackGold" x1="900" y1="900" x2="1880" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8895A" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#E5C39C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFF8EE" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#heroFallbackBg)" />
        <path d="M980 1080L1920 140V220L1060 1080H980Z" fill="#0E0C0A" />
        <line x1="980" y1="1080" x2="1920" y2="140" stroke="url(#heroFallbackGold)" strokeWidth="2.5" />
        <line x1="1260" y1="1080" x2="1920" y2="420" stroke="url(#heroFallbackGold)" strokeWidth="1.5" />
      </svg>

      {/* Primary 16:9 landscape visual rendered immediately for LCP */}
      {!imageFailed ? (
        <Image
          src="/images/hero-landscape.webp"
          alt="Aurexon obsidian architectural planes edged with brushed champagne gold"
          width={1376}
          height={768}
          priority
          unoptimized
          fetchPriority="high"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70 pointer-events-none select-none"
        />
      ) : null}

      {/* Procedural Three.js Orbital Scene mounted dynamically after hydration at z-0 */}
      <HeroOrbitalScene />

      {/* Seamless edge blending vignettes into #050506 canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#050506] via-[#050506]/78 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#050506]/80 via-transparent to-[#050506]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_72%_48%,transparent_15%,#050506_85%)]"
      />

      {/* Static HTML editorial copy + masked line entrance reveal */}
      <div
        ref={textLayerRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 md:py-24 will-change-transform"
      >
        <div className="max-w-2xl space-y-6">
          <div className="overflow-hidden">
            <div
              data-hero-reveal
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-primary"
            >
              <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
              <span>Revenue &amp; Operations Engineering</span>
            </div>
          </div>

          <div className="overflow-hidden">
            <h1 data-hero-reveal>
              One integrated engine to bring customers, convert them &amp; automate operations.
            </h1>
          </div>

          <div className="overflow-hidden">
            <p data-hero-reveal className="max-w-xl text-pearl/85">
              Stop losing leads across disconnected ad agencies, slow websites, and manual
              spreadsheets. Aurexon unifies Meta &amp; Google acquisition, high-speed web
              engineering, official WhatsApp API bots, and custom ERP &amp; KPI dashboards under one
              accountable roof.
            </p>
          </div>

          <div className="overflow-hidden pt-2">
            <div data-hero-reveal className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-primary">
                <span>Get a quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#capabilities" className="btn-secondary">
                <span>Explore 7 Capabilities</span>
                <ArrowDownRight className="h-4 w-4 text-gold-primary" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
