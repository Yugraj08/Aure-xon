'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

const BRAND_LETTERS = ['A', 'U', 'R', 'E', 'X', 'O', 'N'] as const;

const HEAVY_HEADLINE_STYLE = {
  fontFamily: 'var(--font-hero-heavy), var(--font-display), sans-serif',
  fontWeight: 900,
  fontVariationSettings: "'wght' 900, 'wdth' 110",
} as const;

const HEAVY_WORDMARK_STYLE = {
  fontFamily: 'var(--font-hero-heavy), var(--font-display), sans-serif',
  fontWeight: 900,
  fontVariationSettings: "'wght' 900, 'wdth' 125",
} as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topDividerRef = useRef<HTMLSpanElement>(null);
  const midDividerRef = useRef<HTMLSpanElement>(null);
  const digitalScrollRef = useRef<HTMLSpanElement>(null);
  const impactScrollRef = useRef<HTMLSpanElement>(null);
  const wordmarkBandRef = useRef<HTMLDivElement>(null);
  const wordmarkScrollRef = useRef<HTMLDivElement>(null);
  const magneticBoxRef = useRef<HTMLDivElement>(null);
  const magneticArrowRef = useRef<HTMLSpanElement>(null);
  const letterMoveRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const letterBlackRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const gridCols = scope.querySelectorAll('[data-swiss-col]');
    const revealItems = scope.querySelectorAll('[data-hero-reveal]');
    const headlineItems = scope.querySelectorAll('[data-hero-headline]');
    const brandLetters = scope.querySelectorAll('[data-brand-letter]');

    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });

    if (topDividerRef.current) {
      intro.from(
        topDividerRef.current,
        {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.75,
          ease: 'power3.inOut',
          clearProps: 'transform',
        },
        0
      );
    }

    if (gridCols.length > 0) {
      intro.from(
        gridCols,
        {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.9,
          stagger: 0.05,
          ease: 'power3.inOut',
          clearProps: 'transform',
        },
        0.04
      );
    }

    if (midDividerRef.current) {
      intro.from(
        midDividerRef.current,
        {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.8,
          ease: 'power3.inOut',
          clearProps: 'transform',
        },
        0.16
      );
    }

    if (revealItems.length > 0) {
      intro.from(
        revealItems,
        {
          yPercent: 112,
          duration: 0.85,
          stagger: 0.06,
          clearProps: 'transform',
        },
        0.06
      );
    }

    if (headlineItems.length > 0) {
      intro.from(
        headlineItems,
        {
          yPercent: 115,
          duration: 0.95,
          stagger: 0.1,
          clearProps: 'transform',
        },
        0.12
      );
    }

    if (magneticBoxRef.current) {
      intro.from(
        magneticBoxRef.current,
        {
          scale: 0.88,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.2
      );
    }

    if (brandLetters.length > 0) {
      intro.from(
        brandLetters,
        {
          yPercent: 115,
          duration: 0.95,
          stagger: { each: 0.032, from: 'start' },
          clearProps: 'transform',
        },
        0.24
      );
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (digitalScrollRef.current) {
        gsap.to(digitalScrollRef.current, {
          x: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (impactScrollRef.current) {
        gsap.to(impactScrollRef.current, {
          x: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (wordmarkScrollRef.current) {
        gsap.to(wordmarkScrollRef.current, {
          scale: 1.045,
          xPercent: -2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    });

    mm.add('(max-width: 1023px)', () => {
      if (wordmarkScrollRef.current) {
        gsap.to(wordmarkScrollRef.current, {
          y: -10,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    });
  }, []);

  // Cursor-responsive magnetic orange CTA & overlapping AUREXON wordmark motion
  useEffect(() => {
    const scope = sectionRef.current;
    const band = wordmarkBandRef.current;
    const box = magneticBoxRef.current;
    const arrow = magneticArrowRef.current;
    if (!scope || !band) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const quickY = letterMoveRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' }) : null
    );
    const quickBlackOpacity = letterBlackRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'opacity', { duration: 0.28, ease: 'power2.out' }) : null
    );

    const handleBandPointerMove = (event: PointerEvent) => {
      const bandRect = band.getBoundingClientRect();
      const verticalInfluence = Math.max(
        0,
        1 - Math.abs(event.clientY - (bandRect.top + bandRect.height / 2)) / (bandRect.height * 1.65)
      );

      letterMoveRefs.current.forEach((letterEl, idx) => {
        if (!letterEl) return;
        const rect = letterEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dist = Math.abs(event.clientX - centerX);
        const radius = Math.max(150, bandRect.width * 0.24);
        const raw = Math.max(0, 1 - dist / radius) * verticalInfluence;
        const eased = Math.pow(raw, 1.3);

        quickY[idx]?.(-10 * eased);
        quickBlackOpacity[idx]?.(0.88 * eased);
      });
    };

    const handleBandPointerLeave = () => {
      quickY.forEach((fn) => fn?.(0));
      quickBlackOpacity.forEach((fn) => fn?.(0));
    };

    scope.addEventListener('pointermove', handleBandPointerMove, { passive: true });
    scope.addEventListener('pointerleave', handleBandPointerLeave);

    let boxCleanup: (() => void) | null = null;
    if (box && arrow) {
      const boxX = gsap.quickTo(box, 'x', { duration: 0.45, ease: 'power3.out' });
      const boxY = gsap.quickTo(box, 'y', { duration: 0.45, ease: 'power3.out' });
      const arrowX = gsap.quickTo(arrow, 'x', { duration: 0.35, ease: 'power3.out' });
      const arrowY = gsap.quickTo(arrow, 'y', { duration: 0.35, ease: 'power3.out' });

      const onBoxMove = (event: PointerEvent) => {
        const rect = box.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        boxX(dx * 0.26);
        boxY(dy * 0.26);
        arrowX(dx * 0.14 + 3);
        arrowY(dy * 0.14 - 3);
      };

      const onBoxLeave = () => {
        boxX(0);
        boxY(0);
        arrowX(0);
        arrowY(0);
      };

      box.addEventListener('pointermove', onBoxMove, { passive: true });
      box.addEventListener('pointerleave', onBoxLeave);
      boxCleanup = () => {
        box.removeEventListener('pointermove', onBoxMove);
        box.removeEventListener('pointerleave', onBoxLeave);
      };
    }

    return () => {
      scope.removeEventListener('pointermove', handleBandPointerMove);
      scope.removeEventListener('pointerleave', handleBandPointerLeave);
      boxCleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Aurexon Technologies — Digital Impact"
      className="relative w-full lg:h-[100dvh] lg:min-h-[660px] flex flex-col justify-between overflow-hidden bg-[#E3E4DB] text-[#111111] border-b border-[#111111]/12 pt-20 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 flex-1 flex flex-col justify-between min-h-0">
        {/* Top Swiss Metadata Row */}
        <div className="relative pb-2.5 sm:pb-3 shrink-0">
          <div className="overflow-hidden">
            <div
              data-hero-reveal
              className="flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em]"
            >
              <span className="inline-flex items-center gap-2 text-[#111111]">
                <span className="h-2 w-2 bg-[#111111] shrink-0" aria-hidden="true" />
                <span>AUREXON — TECHNOLOGY &amp; ENGINEERING</span>
              </span>
              <span className="font-mono text-[#111111]/55 shrink-0">01 / INTRO</span>
            </div>
          </div>
          <span
            ref={topDividerRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-px bg-[#111111]/15 will-change-transform"
          />
        </div>

        {/* Main Swiss 6-Column Editorial Frame */}
        <div className="relative flex-1 flex flex-col justify-between pt-4 sm:pt-6 lg:pt-7 pb-5 lg:pb-6 min-h-0">
          {/* Subtle Vertical Swiss Grid Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:grid grid-cols-6"
          >
            <div data-swiss-col className="border-r border-[#111111]/[0.07] h-full will-change-transform" />
            <div data-swiss-col className="border-r border-[#111111]/[0.07] h-full will-change-transform" />
            <div data-swiss-col className="border-r border-[#111111]/[0.07] h-full will-change-transform" />
            <div data-swiss-col className="border-r border-[#111111]/[0.07] h-full will-change-transform" />
            <div data-swiss-col className="border-r border-[#111111]/[0.07] h-full will-change-transform" />
            <div className="h-full" />
          </div>

          {/* Upper Headline & Magnetic Orange Square Block */}
          <div className="relative z-10 space-y-1 sm:space-y-1.5">
            <div className="overflow-hidden">
              <p
                data-hero-reveal
                className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#111111]/75"
              >
                WE ENGINEER
              </p>
            </div>

            <div className="flex items-start justify-between gap-4 sm:gap-6">
              <h1
                style={HEAVY_HEADLINE_STYLE}
                className="font-black uppercase tracking-[-0.06em] leading-[0.82] flex-1"
              >
                <span className="block overflow-hidden">
                  <span ref={digitalScrollRef} className="inline-block will-change-transform">
                    <span
                      data-hero-headline
                      className="inline-block text-[clamp(3.6rem,min(12.2vw,16.2dvh),10.5rem)] text-[#111111] will-change-transform"
                    >
                      DIGITAL.
                    </span>
                  </span>
                </span>

                <span className="block overflow-hidden pl-[8%] sm:pl-[16.666%] mt-0.5 sm:mt-1">
                  <span ref={impactScrollRef} className="inline-block will-change-transform">
                    <span
                      data-hero-headline
                      className="inline-block text-[clamp(3.6rem,min(12.2vw,16.2dvh),10.5rem)] text-[#CC6B32] will-change-transform"
                    >
                      IMPACT.
                    </span>
                  </span>
                </span>
              </h1>

              {/* Large Burnt-Orange Square CTA -> /contact with bold 70% geometric arrow */}
              <div ref={magneticBoxRef} className="shrink-0 mt-0.5 will-change-transform">
                <Link
                  href="/contact"
                  aria-label="Get a quote — Aurexon Technologies"
                  className="group flex h-20 w-20 sm:h-28 sm:w-28 lg:h-[clamp(6.75rem,15.5dvh,9.5rem)] lg:w-[clamp(6.75rem,15.5dvh,9.5rem)] items-center justify-center bg-[#CC6B32] text-white transition-colors duration-300 hover:bg-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <span
                    ref={magneticArrowRef}
                    className="inline-flex h-[70%] w-[70%] items-center justify-center will-change-transform"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    >
                      <path
                        d="M22 14H86V78H73V36.2L22.6 86.6L13.4 77.4L63.8 27H22V14Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Minimal Supporting Row Beneath Headline */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6 pt-5 sm:pt-7 lg:pt-6 items-end">
            <div className="md:col-span-3 space-y-1">
              <div className="overflow-hidden">
                <div
                  data-hero-reveal
                  className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#111111]/65"
                >
                  BUILD / INNOVATE / GROW
                </div>
              </div>
              <div className="overflow-hidden">
                <p
                  data-hero-reveal
                  className="text-[13px] sm:text-[14px] font-medium text-[#111111]"
                >
                  Technology built around business.
                </p>
              </div>
            </div>

            <div className="md:col-start-5 md:col-span-2 space-y-1">
              <div className="overflow-hidden">
                <p
                  data-hero-reveal
                  className="text-[13px] sm:text-[14px] font-normal text-[#111111]/85"
                >
                  Products. Automation. Performance.
                </p>
              </div>
              <div className="overflow-hidden">
                <a
                  href="#capabilities"
                  data-hero-reveal
                  className="group relative inline-flex items-center gap-1.5 pb-0.5 text-[13px] sm:text-[14px] font-semibold text-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC6B32]"
                >
                  <span>Explore capabilities</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#111111] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#CC6B32] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </div>
            </div>
          </div>

          <span
            ref={midDividerRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-px bg-[#111111]/15 will-change-transform"
          />
        </div>
      </div>

      {/* Centered Scroll Anchor Disc + Full-Width Heavy Overlapping AUREXON Wordmark */}
      <div className="relative mx-auto w-full max-w-7xl px-6 shrink-0">
        <div className="flex justify-center -mt-3.5 mb-1 relative z-20">
          <a
            href="#capabilities"
            aria-label="Scroll to capabilities"
            className="group inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-[#E3E4DB] transition-colors duration-200 hover:bg-[#CC6B32] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC6B32]"
          >
            <ArrowDown
              className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div ref={wordmarkBandRef} className="overflow-hidden pt-2 pb-1">
          <div ref={wordmarkScrollRef} className="origin-bottom will-change-transform">
            <div
              aria-hidden="true"
              style={HEAVY_WORDMARK_STYLE}
              className="flex w-full items-baseline justify-center font-black text-[clamp(3.2rem,min(17.2vw,24.5dvh),15.5rem)] leading-[0.8] tracking-[-0.06em] select-none"
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <span
                  key={letter}
                  ref={(el) => {
                    letterMoveRefs.current[idx] = el;
                  }}
                  className={`relative inline-block cursor-default text-[#CC6B32]/90 mix-blend-multiply will-change-transform ${
                    idx > 0 ? '-ml-[0.065em]' : ''
                  }`}
                >
                  <span data-brand-letter className="relative inline-block will-change-transform">
                    <span>{letter}</span>
                    <span
                      ref={(el) => {
                        letterBlackRefs.current[idx] = el;
                      }}
                      className="pointer-events-none absolute inset-0 text-[#111111] opacity-0 will-change-[opacity]"
                    >
                      {letter}
                    </span>
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Swiss Bar */}
        <div className="pt-2 pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em]">
          <span className="text-[#111111]/65">ENGINEERED IN INDIA. BUILT FOR SCALE.</span>
          <a
            href="#capabilities"
            className="group inline-flex items-center gap-1.5 font-semibold text-[#CC6B32] hover:text-[#111111] transition-colors"
          >
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown
              className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
