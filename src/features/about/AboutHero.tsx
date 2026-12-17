'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

const SERIF_STYLE = {
  fontFamily: 'var(--font-about-serif), Georgia, serif',
} as const;

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sculptureWrapRef = useRef<HTMLDivElement>(null);
  const sculptureOrganicRef = useRef<HTMLDivElement>(null);
  const fgArcRef = useRef<HTMLDivElement>(null);
  const lineOneParallaxRef = useRef<HTMLSpanElement>(null);
  const lineTwoParallaxRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const ctaInnerRef = useRef<HTMLSpanElement>(null);

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const reveals = scope.querySelectorAll('[data-about-hero-reveal]');
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });

    if (sculptureWrapRef.current) {
      intro.from(
        sculptureWrapRef.current,
        {
          scale: 0.84,
          rotation: -10,
          opacity: 0,
          duration: 1.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.04
      );
    }

    if (fgArcRef.current) {
      intro.from(
        fgArcRef.current,
        {
          scale: 0.88,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.1
      );
    }

    if (reveals.length > 0) {
      intro.from(
        reveals,
        {
          yPercent: 115,
          duration: 0.95,
          stagger: 0.09,
          clearProps: 'transform',
        },
        0.08
      );
    }

    if (ctaWrapRef.current) {
      intro.from(
        ctaWrapRef.current,
        {
          scale: 0.72,
          opacity: 0,
          duration: 0.75,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
        },
        0.34
      );
    }

    // Layered scroll parallax between headline planes and burnt-orange sculpture
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (sculptureWrapRef.current) {
        gsap.to(sculptureWrapRef.current, {
          y: -44,
          rotation: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (fgArcRef.current) {
        gsap.to(fgArcRef.current, {
          y: -60,
          x: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (lineOneParallaxRef.current) {
        gsap.to(lineOneParallaxRef.current, {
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

      if (lineTwoParallaxRef.current) {
        gsap.to(lineTwoParallaxRef.current, {
          x: 26,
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
  }, []);

  // Cursor-responsive organic movement on sculpture + magnetic circular CTA
  useEffect(() => {
    const scope = sectionRef.current;
    const organic = sculptureOrganicRef.current;
    const fgArc = fgArcRef.current;
    const ctaWrap = ctaWrapRef.current;
    const ctaInner = ctaInnerRef.current;
    if (!scope) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const sculptX = organic
      ? gsap.quickTo(organic, 'x', { duration: 0.85, ease: 'power3.out' })
      : null;
    const sculptY = organic
      ? gsap.quickTo(organic, 'y', { duration: 0.85, ease: 'power3.out' })
      : null;
    const sculptRot = organic
      ? gsap.quickTo(organic, 'rotation', { duration: 0.9, ease: 'power3.out' })
      : null;
    const sculptScaleX = organic
      ? gsap.quickTo(organic, 'scaleX', { duration: 0.9, ease: 'power3.out' })
      : null;
    const sculptScaleY = organic
      ? gsap.quickTo(organic, 'scaleY', { duration: 0.9, ease: 'power3.out' })
      : null;

    const arcX = fgArc
      ? gsap.quickTo(fgArc, 'x', { duration: 0.75, ease: 'power3.out' })
      : null;
    const arcY = fgArc
      ? gsap.quickTo(fgArc, 'y', { duration: 0.75, ease: 'power3.out' })
      : null;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = scope.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

      sculptX?.(nx * 36);
      sculptY?.(ny * 26);
      sculptRot?.(nx * 9 - ny * 5);
      sculptScaleX?.(1 + nx * 0.045);
      sculptScaleY?.(1 - ny * 0.04);

      arcX?.(nx * 48);
      arcY?.(ny * 32);
    };

    const handlePointerLeave = () => {
      sculptX?.(0);
      sculptY?.(0);
      sculptRot?.(0);
      sculptScaleX?.(1);
      sculptScaleY?.(1);
      arcX?.(0);
      arcY?.(0);
    };

    scope.addEventListener('pointermove', handlePointerMove, { passive: true });
    scope.addEventListener('pointerleave', handlePointerLeave);

    let ctaCleanup: (() => void) | null = null;
    if (ctaWrap && ctaInner) {
      const cx = gsap.quickTo(ctaWrap, 'x', { duration: 0.45, ease: 'power3.out' });
      const cy = gsap.quickTo(ctaWrap, 'y', { duration: 0.45, ease: 'power3.out' });
      const ix = gsap.quickTo(ctaInner, 'x', { duration: 0.35, ease: 'power3.out' });
      const iy = gsap.quickTo(ctaInner, 'y', { duration: 0.35, ease: 'power3.out' });

      const onCtaMove = (event: PointerEvent) => {
        const rect = ctaWrap.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        cx(dx * 0.32);
        cy(dy * 0.32);
        ix(dx * 0.14);
        iy(dy * 0.14);
      };

      const onCtaLeave = () => {
        cx(0);
        cy(0);
        ix(0);
        iy(0);
      };

      ctaWrap.addEventListener('pointermove', onCtaMove, { passive: true });
      ctaWrap.addEventListener('pointerleave', onCtaLeave);
      ctaCleanup = () => {
        ctaWrap.removeEventListener('pointermove', onCtaMove);
        ctaWrap.removeEventListener('pointerleave', onCtaLeave);
      };
    }

    return () => {
      scope.removeEventListener('pointermove', handlePointerMove);
      scope.removeEventListener('pointerleave', handlePointerLeave);
      ctaCleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About Aurexon Technologies — Engineering Tomorrow"
      className="relative w-full min-h-[88svh] lg:min-h-[92svh] flex flex-col justify-between overflow-hidden bg-[#E3E4DB] text-[#111111] border-b border-[#111111]/12 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-7xl px-6 flex-1 flex flex-col justify-between gap-10">
        {/* Top Centered Manifesto */}
        <div className="flex flex-col items-center gap-2 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#111111]/55">
            <Link href="/" className="hover:text-[#CC6B32] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#111111]">About</span>
          </nav>

          <div className="overflow-hidden">
            <p
              data-about-hero-reveal
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#111111]"
            >
              ENGINEERING. AUTOMATION. GROWTH.
            </p>
          </div>
        </div>

        {/* Centerpiece Layered Editorial Serif + Abstract Burnt-Orange Aurexon Sculpture */}
        <div className="relative my-auto py-8 sm:py-12 lg:py-14 flex items-center justify-center">
          {/* Layer 1 (Back): Abstract Burnt-Orange Sculpture inspired by Aurexon A + orbital lobe */}
          <div
            ref={sculptureWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-10 will-change-transform"
          >
            <div
              ref={sculptureOrganicRef}
              className="w-[290px] sm:w-[420px] md:w-[500px] lg:w-[560px] will-change-transform"
            >
              <svg viewBox="0 0 560 440" fill="none" className="w-full h-auto">
                {/* Sculpted orbital crescent & crossbar-free A core */}
                <path
                  d="M286 38C178 38 112 114 112 208C112 292 174 366 266 386C346 404 432 362 454 288C466 246 446 202 396 190C342 176 286 210 248 232C212 252 176 244 176 208C176 154 224 112 288 112C338 112 376 138 398 170L452 126C416 70 356 38 286 38Z"
                  fill="#CC6B32"
                />
                {/* Organic twin core accent inspired by Reference 2 */}
                <ellipse
                  cx="352"
                  cy="274"
                  rx="82"
                  ry="68"
                  transform="rotate(-14 352 274)"
                  fill="#CC6B32"
                  fillOpacity="0.88"
                />
                <circle cx="352" cy="274" r="30" fill="#B55823" fillOpacity="0.65" />
              </svg>
            </div>
          </div>

          {/* Layer 2 (Middle): Oversized High-Contrast Editorial Serif H1 */}
          <h1
            style={SERIF_STYLE}
            className="relative z-20 text-center font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(3.6rem,11vw,9.25rem)] select-none"
          >
            <span className="block overflow-hidden">
              <span ref={lineOneParallaxRef} className="inline-block will-change-transform">
                <span data-about-hero-reveal className="inline-block will-change-transform">
                  <span className="text-[#CC6B32] md:text-[#111111]">Engineering</span>
                </span>
              </span>
            </span>

            <span className="block overflow-hidden mt-1 sm:mt-2 md:pl-[10%]">
              <span ref={lineTwoParallaxRef} className="inline-block will-change-transform">
                <span
                  data-about-hero-reveal
                  className="inline-block italic text-[#111111] will-change-transform"
                >
                  Tomorrow<span className="text-[#CC6B32] not-italic">.</span>
                </span>
              </span>
            </span>
          </h1>

          {/* Layer 3 (Front): Sweeping Aurexon Orbital Ribbon intersecting in front of text */}
          <div
            ref={fgArcRef}
            aria-hidden="true"
            className="pointer-events-none hidden md:flex absolute inset-0 items-center justify-center z-30 will-change-transform"
          >
            <svg
              viewBox="0 0 560 440"
              fill="none"
              className="w-[420px] md:w-[500px] lg:w-[560px] h-auto"
            >
              <path
                d="M118 336C188 264 294 196 446 140C328 198 228 268 158 346C140 366 102 352 118 336Z"
                fill="#CC6B32"
              />
              <path
                d="M452 116L458 134L476 140L458 146L452 164L446 146L428 140L446 134L452 116Z"
                fill="#F4F4EE"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Asymmetrical Row: Magnetic Circular Contact CTA (Left) + Company Intro (Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-4">
          <div className="md:col-span-5 flex justify-start md:pl-8 order-2 md:order-1">
            <div ref={ctaWrapRef} className="inline-flex will-change-transform">
              <Link
                href="/contact"
                className="group flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-[#111111] text-[#F4F4EE] transition-colors duration-300 hover:bg-[#CC6B32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC6B32]"
              >
                <span
                  ref={ctaInnerRef}
                  className="inline-flex flex-col items-center gap-0.5 text-center text-[11px] font-medium tracking-[0.06em] uppercase will-change-transform"
                >
                  <span>Start a</span>
                  <span className="inline-flex items-center gap-0.5">
                    <span>Project</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <div className="md:col-start-8 md:col-span-5 order-1 md:order-2">
            <div className="overflow-hidden">
              <p
                data-about-hero-reveal
                className="text-[14px] sm:text-[15px] leading-relaxed text-[#111111]/82 max-w-md"
              >
                Headquartered in Vadodara and serving B2B and D2C teams across India, the UAE, the
                UK, and North America—Aurexon engineers unified web platforms, WhatsApp API
                automation, ERP systems, and performance marketing under one roof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
