'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { OPEN_ROLES, type OpenRole } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { useGsapContext } from '@/hooks/useGsapContext';

export function CareersRoleExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>(OPEN_ROLES[0]?.slug ?? '');
  const containerRef = useRef<HTMLDivElement>(null);
  const dossierRef = useRef<HTMLDivElement>(null);

  const activeRole: OpenRole =
    OPEN_ROLES.find((role) => role.slug === selectedSlug) ?? OPEN_ROLES[0];

  const mailSubject = encodeURIComponent(`Application: ${activeRole.title}`);

  const handleSelectRole = (slug: string) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 90);
    }
  };

  useGsapContext(containerRef, () => {
    const scope = containerRef.current;
    if (!scope) return;

    const leftItems = scope.querySelectorAll('[data-role-nav-item]');
    if (leftItems.length > 0) {
      gsap.from(leftItems, {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.065,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
      });
    }

    const panel = scope.querySelector('[data-role-dossier]');
    if (panel) {
      gsap.from(panel, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 86%',
          once: true,
        },
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Interactive Role Index Rail */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-[#111111]/[0.08]">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#DB5801]">
            Open Positions
          </span>
          <span className="font-mono text-[11px] text-taupe">
            {OPEN_ROLES.length} Active Roles
          </span>
        </div>

        <div role="tablist" aria-label="Select an open position" className="space-y-2">
          {OPEN_ROLES.map((role) => {
            const isSelected = role.slug === activeRole.slug;
            return (
              <button
                key={role.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-role-nav-item
                onClick={() => handleSelectRole(role.slug)}
                className={`group relative w-full text-left rounded-xl p-4 touch-manipulation active:scale-[0.985] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5801]/60 ${
                  isSelected
                    ? 'text-[#111111]'
                    : 'text-[#454840] hover:bg-white/50 hover:text-[#111111]'
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="careers-active-role-bg"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-white border border-[#111111]/[0.10] shadow-[0_10px_28px_rgba(17,17,17,0.06)]"
                  />
                ) : null}

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.14em]">
                      <span className={isSelected ? 'text-[#DB5801]' : 'text-taupe'}>
                        {role.department}
                      </span>
                    </div>

                    <div className="font-display text-[16px] font-bold leading-snug text-[#111111] truncate">
                      {role.title}
                    </div>

                    <div className="text-[12px] text-taupe">{role.location}</div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'text-[#DB5801] translate-x-0 opacity-100'
                        : 'text-taupe -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact General Application Strip */}
        <div className="mt-4 rounded-xl bg-[#E3E4DB]/75 border border-[#111111]/[0.08] p-4 flex items-center justify-between gap-3">
          <div className="text-[12.5px] text-[#454840] leading-snug">
            Don&apos;t see your exact role? Send your GitHub or portfolio directly.
          </div>
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('General Application — Aurexon')}`}
            className="shrink-0 text-[12px] font-semibold text-[#DB5801] hover:text-[#9E3B00] inline-flex items-center gap-1 transition-colors"
          >
            <span>Pitch us</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right Column: Live Selected Role Dossier Panel */}
      <div
        ref={dossierRef}
        data-role-dossier
        className="scroll-mt-24 lg:col-span-7 rounded-2xl bg-white/95 border border-[#111111]/[0.10] shadow-[0_18px_48px_rgba(17,17,17,0.06)] p-5 sm:p-8 lg:p-9"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#111111]/[0.08]">
              <span className="inline-flex items-center rounded-full bg-[#FBF4EC] border border-[#DB5801]/25 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#DB5801]">
                <span>{activeRole.department}</span>
              </span>

              <div className="flex flex-wrap items-center gap-4 text-[12px] text-taupe">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#DB5801]" aria-hidden="true" />
                  <span>{activeRole.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#DB5801]" aria-hidden="true" />
                  <span>{activeRole.type}</span>
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="!text-[clamp(24px,2.5vw,30px)] !leading-[1.18] !text-[#111111]">
                {activeRole.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#454840]">{activeRole.summary}</p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                What You&apos;ll Own
              </div>
              <ul className="space-y-3">
                {activeRole.requirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-3 rounded-xl bg-[#F3F3EC]/75 border border-[#111111]/[0.06] px-4 py-3 text-[13.5px] leading-relaxed text-[#111111]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 mt-0.5 shrink-0 text-[#DB5801]"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#111111]/[0.08] flex flex-wrap items-center justify-between gap-4">
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${mailSubject}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#DB5801] text-white px-6 py-3 text-[13px] font-semibold transition-colors duration-200"
              >
                <span>Apply for this role</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <span className="text-[12px] text-taupe">
                Direct review · Reply within 5 business days
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
