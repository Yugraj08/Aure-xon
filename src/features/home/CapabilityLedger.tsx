'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceSlug } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

interface CardTheme {
  surface: string;
  border: string;
  titleColor: string;
  bodyColor: string;
  accentColor: string;
  pinColor: string;
  linkColor: string;
}

interface CardPlacement {
  row: 1 | 2;
  restAngle: number;
  offsetY: number;
  baseZ: number;
  mobileTiltClass: string;
  theme: CardTheme;
}

const DARK_THEME: CardTheme = {
  surface: 'bg-[#111111]',
  border: 'border-white/10',
  titleColor: 'text-[#F4F4EE]',
  bodyColor: 'text-[#F4F4EE]/80',
  accentColor: 'text-[#CC6B32]',
  pinColor: 'bg-[#CC6B32]',
  linkColor: 'text-[#F4F4EE] hover:text-[#CC6B32]',
};

const LIGHT_THEME: CardTheme = {
  surface: 'bg-[#F4F4EE]',
  border: 'border-[#111111]/[0.12]',
  titleColor: 'text-[#111111]',
  bodyColor: 'text-[#111111]/75',
  accentColor: 'text-[#CC6B32]',
  pinColor: 'bg-[#111111]',
  linkColor: 'text-[#111111] hover:text-[#CC6B32]',
};

const ORANGE_THEME: CardTheme = {
  surface: 'bg-[#CC6B32]',
  border: 'border-[#111111]/[0.12]',
  titleColor: 'text-white',
  bodyColor: 'text-white/95',
  accentColor: 'text-[#111111]',
  pinColor: 'bg-[#111111]',
  linkColor: 'text-white hover:text-[#111111]',
};

const SAGE_THEME: CardTheme = {
  surface: 'bg-[#D6D8CD]',
  border: 'border-[#111111]/[0.12]',
  titleColor: 'text-[#111111]',
  bodyColor: 'text-[#111111]/80',
  accentColor: 'text-[#CC6B32]',
  pinColor: 'bg-[#111111]',
  linkColor: 'text-[#111111] hover:text-[#CC6B32]',
};

const CARD_PLACEMENTS: Record<ServiceSlug, CardPlacement> = {
  'performance-marketing': {
    row: 1,
    restAngle: -4.2,
    offsetY: 12,
    baseZ: 1,
    mobileTiltClass: '-rotate-1 sm:-rotate-2',
    theme: DARK_THEME,
  },
  'social-media-marketing': {
    row: 1,
    restAngle: 2.6,
    offsetY: -8,
    baseZ: 2,
    mobileTiltClass: 'rotate-1 sm:rotate-2 sm:translate-y-4',
    theme: LIGHT_THEME,
  },
  'branding-creative': {
    row: 1,
    restAngle: -2.1,
    offsetY: 16,
    baseZ: 3,
    mobileTiltClass: '-rotate-1 sm:-rotate-1',
    theme: ORANGE_THEME,
  },
  'website-development': {
    row: 1,
    restAngle: 3.9,
    offsetY: -4,
    baseZ: 2,
    mobileTiltClass: 'rotate-1 sm:rotate-2 sm:translate-y-4',
    theme: SAGE_THEME,
  },
  'whatsapp-bot-for-business': {
    row: 2,
    restAngle: 3.2,
    offsetY: -4,
    baseZ: 4,
    mobileTiltClass: '-rotate-1 sm:-rotate-2',
    theme: LIGHT_THEME,
  },
  'erp-management': {
    row: 2,
    restAngle: -3.5,
    offsetY: 12,
    baseZ: 5,
    mobileTiltClass: 'rotate-1 sm:rotate-1 sm:translate-y-4',
    theme: ORANGE_THEME,
  },
  'custom-dashboards': {
    row: 2,
    restAngle: 2.4,
    offsetY: 0,
    baseZ: 4,
    mobileTiltClass: '-rotate-1 sm:-rotate-1',
    theme: DARK_THEME,
  },
};

function CapabilityIllustration({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case 'performance-marketing':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <rect x="14" y="68" width="24" height="30" rx="4" fill="#CC6B32" fillOpacity="0.4" />
          <rect x="46" y="50" width="24" height="48" rx="4" fill="#CC6B32" fillOpacity="0.65" />
          <rect x="78" y="32" width="24" height="66" rx="4" fill="#CC6B32" />
          <circle cx="164" cy="54" r="34" stroke="#F4F4EE" strokeOpacity="0.24" strokeWidth="2" />
          <circle cx="164" cy="54" r="20" stroke="#CC6B32" strokeWidth="3" />
          <circle cx="164" cy="54" r="6" fill="#F4F4EE" />
          <path d="M164 12V24M164 84V96M122 54H134M194 54H206" stroke="#F4F4EE" strokeOpacity="0.45" strokeWidth="2" />
        </svg>
      );
    case 'social-media-marketing':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <rect x="20" y="18" width="66" height="78" rx="10" stroke="#111111" strokeWidth="2.5" fill="#E3E4DB" />
          <rect x="64" y="12" width="66" height="84" rx="10" fill="#111111" />
          <polygon points="90,42 90,66 112,54" fill="#CC6B32" />
          <path d="M148 34C162 42 162 66 148 74" stroke="#CC6B32" strokeWidth="3" strokeLinecap="round" />
          <path d="M164 22C186 38 186 70 164 86" stroke="#111111" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="192" cy="54" r="7" fill="#CC6B32" />
        </svg>
      );
    case 'branding-creative':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <circle cx="82" cy="56" r="38" fill="#111111" />
          <circle cx="132" cy="56" r="38" stroke="#F4F4EE" strokeWidth="2.5" strokeDasharray="5 5" />
          <path d="M52 86L108 20L164 86" stroke="#F4F4EE" strokeWidth="7" strokeLinecap="square" />
          <path d="M40 76C82 48 134 32 186 24" stroke="#E3E4DB" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="186" cy="24" r="5" fill="#111111" />
        </svg>
      );
    case 'website-development':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <rect x="18" y="16" width="184" height="80" rx="10" fill="#111111" />
          <line x1="18" y1="36" x2="202" y2="36" stroke="#F4F4EE" strokeOpacity="0.16" strokeWidth="1.5" />
          <circle cx="32" cy="26" r="3" fill="#CC6B32" />
          <circle cx="43" cy="26" r="3" fill="#F4F4EE" fillOpacity="0.4" />
          <circle cx="54" cy="26" r="3" fill="#F4F4EE" fillOpacity="0.4" />
          <rect x="34" y="48" width="68" height="10" rx="2" fill="#CC6B32" />
          <rect x="34" y="66" width="96" height="6" rx="2" fill="#F4F4EE" fillOpacity="0.35" />
          <rect x="34" y="78" width="52" height="6" rx="2" fill="#F4F4EE" fillOpacity="0.22" />
          <path d="M156 50L142 66L156 82M174 50L188 66L174 82" stroke="#CC6B32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'whatsapp-bot-for-business':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <rect x="20" y="16" width="98" height="30" rx="10" fill="#111111" />
          <circle cx="38" cy="31" r="4" fill="#CC6B32" />
          <rect x="50" y="28" width="50" height="6" rx="3" fill="#F4F4EE" fillOpacity="0.7" />
          <rect x="92" y="56" width="108" height="32" rx="10" fill="#CC6B32" />
          <rect x="108" y="69" width="54" height="6" rx="3" fill="#F4F4EE" />
          <circle cx="178" cy="72" r="7" fill="#111111" />
          <path d="M68 46V68H92" stroke="#111111" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="4 4" />
        </svg>
      );
    case 'erp-management':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <rect x="22" y="20" width="54" height="30" rx="6" fill="#111111" />
          <rect x="84" y="20" width="54" height="30" rx="6" fill="#F4F4EE" />
          <rect x="146" y="20" width="54" height="30" rx="6" fill="#111111" />
          <rect x="52" y="64" width="116" height="32" rx="6" fill="#111111" />
          <rect x="68" y="77" width="84" height="6" rx="3" fill="#CC6B32" />
          <path d="M49 50V64M111 50V64M173 50V64" stroke="#F4F4EE" strokeWidth="2.5" />
        </svg>
      );
    case 'custom-dashboards':
      return (
        <svg viewBox="0 0 220 110" fill="none" className="h-24 w-full" aria-hidden="true">
          <path d="M22 86L64 62L102 70L144 34L198 18" stroke="#CC6B32" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 86L64 62L102 70L144 34L198 18V94H22V86Z" fill="#CC6B32" fillOpacity="0.18" />
          <circle cx="64" cy="62" r="4.5" fill="#F4F4EE" />
          <circle cx="102" cy="70" r="4.5" fill="#F4F4EE" />
          <circle cx="144" cy="34" r="4.5" fill="#F4F4EE" />
          <circle cx="198" cy="18" r="5.5" fill="#CC6B32" stroke="#F4F4EE" strokeWidth="2" />
          <line x1="22" y1="94" x2="198" y2="94" stroke="#F4F4EE" strokeOpacity="0.25" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function CapabilityLedger() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pendulumRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pointerTracker = useRef<Record<string, { x: number; t: number }>>({});

  const [activeSlug, setActiveSlug] = useState<ServiceSlug | null>(null);
  const [recentOrder, setRecentOrder] = useState<ServiceSlug[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Scroll entrance choreography
  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const heading = scope.querySelector('[data-cap-heading]');
    if (heading) {
      gsap.from(heading, {
        yPercent: 110,
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: scope,
          start: 'top 82%',
          once: true,
        },
      });
    }

    const cards = SERVICES.map((s) => stackRefs.current[s.slug]).filter(
      (el): el is HTMLDivElement => Boolean(el)
    );

    if (cards.length > 0) {
      gsap.from(cards, {
        y: 38,
        scale: 0.96,
        opacity: 0,
        duration: 0.72,
        stagger: 0.065,
        ease: 'power3.out',
        clearProps: 'opacity,scale',
        scrollTrigger: {
          trigger: scope,
          start: 'top 86%',
          once: true,
        },
      });
    }

    // Set initial resting angles and staggered offsets on desktop
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      SERVICES.forEach((service) => {
        const placement = CARD_PLACEMENTS[service.slug];
        const stackEl = stackRefs.current[service.slug];
        const pendEl = pendulumRefs.current[service.slug];
        if (stackEl) {
          gsap.set(stackEl, { y: placement.offsetY });
        }
        if (pendEl) {
          gsap.set(pendEl, {
            rotation: placement.restAngle,
            transformOrigin: '50% 6%',
          });
        }
      });
    });
  }, []);

  // Synchronize click-to-front depth & posture across all 7 cards
  useEffect(() => {
    if (reducedMotion) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    SERVICES.forEach((service) => {
      const placement = CARD_PLACEMENTS[service.slug];
      const stackEl = stackRefs.current[service.slug];
      const pendEl = pendulumRefs.current[service.slug];
      if (!stackEl || !pendEl) return;

      const isSelected = activeSlug === service.slug;
      const hasAnySelection = activeSlug !== null;
      const baseY = isDesktop ? placement.offsetY : 0;

      if (isSelected) {
        gsap.to(stackEl, {
          y: baseY - 14,
          scale: 1.04,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(pendEl, {
          rotation: isDesktop ? placement.restAngle * 0.14 : 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.7,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else {
        gsap.to(stackEl, {
          y: hasAnySelection ? baseY + 6 : baseY,
          scale: hasAnySelection ? 0.965 : 1,
          opacity: hasAnySelection ? 0.9 : 1,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(pendEl, {
          rotation: isDesktop ? placement.restAngle : 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.75,
          ease: 'elastic.out(1.05, 0.45)',
          overwrite: 'auto',
        });
      }
    });
  }, [activeSlug, reducedMotion]);

  const handleCardSelect = (slug: ServiceSlug) => {
    setActiveSlug((prev) => (prev === slug ? null : slug));
    setRecentOrder((prev) => [slug, ...prev.filter((item) => item !== slug)]);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>, slug: ServiceSlug) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const pendEl = pendulumRefs.current[slug];
    if (!pendEl) return;

    const rect = pendEl.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    const now = performance.now();
    const prev = pointerTracker.current[slug];
    let vx = 0;
    if (prev) {
      const dt = Math.max(8, now - prev.t);
      vx = Math.max(-1.6, Math.min(1.6, ((event.clientX - prev.x) / dt) * 1.4));
    }
    pointerTracker.current[slug] = { x: event.clientX, t: now };

    const placement = CARD_PLACEMENTS[slug];
    const baseAngle = activeSlug === slug ? placement.restAngle * 0.14 : placement.restAngle;
    const swingAngle = baseAngle + nx * -6.5 - vx * 4.2;

    gsap.to(pendEl, {
      rotation: swingAngle,
      rotateY: nx * 9,
      rotateX: -ny * 7,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const handlePointerLeave = (slug: ServiceSlug) => {
    delete pointerTracker.current[slug];
    if (reducedMotion) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const pendEl = pendulumRefs.current[slug];
    if (!pendEl) return;

    const placement = CARD_PLACEMENTS[slug];
    const restAngle = activeSlug === slug ? placement.restAngle * 0.14 : placement.restAngle;

    // Damped spring oscillation settling back to resting hang angle
    gsap.to(pendEl, {
      rotation: restAngle,
      rotateX: 0,
      rotateY: 0,
      duration: 1.15,
      ease: 'elastic.out(1.15, 0.38)',
      overwrite: 'auto',
    });
  };

  const getStackZIndex = (slug: ServiceSlug): number => {
    if (activeSlug === slug) return 40;
    const recencyIdx = recentOrder.indexOf(slug);
    if (recencyIdx !== -1) return 30 - recencyIdx;
    return CARD_PLACEMENTS[slug].baseZ;
  };

  const rowOneServices = SERVICES.filter((s) => CARD_PLACEMENTS[s.slug].row === 1);
  const rowTwoServices = SERVICES.filter((s) => CARD_PLACEMENTS[s.slug].row === 2);

  const renderCard = (service: (typeof SERVICES)[number], overlapClass: string) => {
    const placement = CARD_PLACEMENTS[service.slug];
    const { theme } = placement;
    const isSelected = activeSlug === service.slug;

    return (
      <div
        key={service.slug}
        ref={(el) => {
          stackRefs.current[service.slug] = el;
        }}
        style={{ zIndex: getStackZIndex(service.slug), perspective: '1200px' }}
        className={`relative shrink-0 w-[82vw] max-w-[305px] snap-center sm:w-auto sm:max-w-none will-change-transform ${overlapClass}`}
      >
        <div
          ref={(el) => {
            pendulumRefs.current[service.slug] = el;
          }}
          style={{ transformOrigin: '50% 6%' }}
          onPointerMove={(e) => handlePointerMove(e, service.slug)}
          onPointerLeave={() => handlePointerLeave(service.slug)}
          className={`will-change-transform lg:rotate-0 lg:translate-y-0`}
        >
          <article
            onClick={() => handleCardSelect(service.slug)}
            className={`relative flex flex-col justify-between w-full lg:w-[272px] xl:w-[304px] min-h-[320px] lg:min-h-[365px] xl:min-h-[385px] rounded-[24px] border p-6 xl:p-7 cursor-pointer select-none touch-manipulation active:scale-[0.985] transition-all duration-200 ${
              theme.surface
            } ${theme.border} ${
              isSelected
                ? 'shadow-[0_28px_54px_rgba(17,17,17,0.22)] ring-2 ring-[#CC6B32]/50'
                : 'shadow-[0_14px_30px_rgba(17,17,17,0.09)]'
            }`}
          >
            {/* Minimal physical suspension pin near top center */}
            <span
              aria-hidden="true"
              className={`absolute top-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full opacity-55 ${theme.pinColor}`}
            />

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em]">
                <span className={`opacity-75 ${theme.titleColor}`}>{service.shortTitle}</span>
              </div>

              <h3
                className={`font-display text-[21px] xl:text-[23px] font-extrabold tracking-tight leading-[1.12] ${theme.titleColor}`}
              >
                {service.name}
              </h3>

              <p className={`text-[13px] leading-relaxed line-clamp-3 ${theme.bodyColor}`}>
                {service.summary}
              </p>
            </div>

            <div className="py-3">
              <CapabilityIllustration slug={service.slug} />
            </div>

            <div className="pt-3 border-t border-current/10 flex items-center justify-between">
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`Bring ${service.name} card to front`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardSelect(service.slug);
                }}
                className={`text-[11px] font-mono uppercase tracking-[0.12em] transition-opacity focus:outline-none focus-visible:underline ${theme.bodyColor}`}
              >
                {isSelected ? 'Focused' : 'Select board'}
              </button>
              <Link
                href={service.href}
                onClick={(e) => e.stopPropagation()}
                className={`group inline-flex items-center gap-1 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:underline ${theme.linkColor}`}
              >
                <span>Explore</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-label="What We Do — Seven Capabilities"
      className="scroll-mt-16 sm:scroll-mt-20 relative w-full bg-[#E3E4DB] text-[#111111] border-y border-[#111111]/[0.12] py-8 sm:py-10 lg:py-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-5 lg:space-y-6">
        {/* Swiss Editorial Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="overflow-hidden">
            <h2
              data-cap-heading
              style={{
                fontFamily: 'var(--font-hero-heavy), var(--font-display), sans-serif',
                fontWeight: 900,
                fontVariationSettings: "'wght' 900, 'wdth' 110",
              }}
              className="text-[clamp(2.9rem,8.5vw,6.75rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] text-[#111111] will-change-transform"
            >
              WHAT WE <span className="text-[#CC6B32]">DO.</span>
            </h2>
          </div>

          <p className="max-w-xl text-[14px] sm:text-[15px] text-[#111111]/75">
            Seven specialized engineering, automation, and growth disciplines—click any board to
            bring it forward or explore its full roadmap.
          </p>
          <div className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#CC6B32]">
            <span>Swipe boards left / right →</span>
          </div>
        </div>

        {/* Organic Overlapping Suspended Cluster (horizontal swipe deck on mobile, fanned grid on tablet/desktop) */}
        <div className="pt-1 pb-2 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:block sm:overflow-visible">
          <div className="contents sm:grid sm:grid-cols-2 lg:flex lg:items-start lg:justify-center sm:gap-5 lg:gap-0">
            {rowOneServices.map((service, idx) =>
              renderCard(service, idx > 0 ? 'lg:-ml-5 xl:-ml-6' : '')
            )}
          </div>

          <div className="contents sm:grid sm:grid-cols-2 lg:flex lg:items-start lg:justify-center sm:gap-5 lg:gap-0 sm:mt-5 lg:-mt-10 xl:-mt-12 lg:pl-6">
            {rowTwoServices.map((service, idx) =>
              renderCard(service, idx > 0 ? 'lg:-ml-5 xl:-ml-6' : '')
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
