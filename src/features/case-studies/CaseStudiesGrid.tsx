'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/caseStudies';
import { getServiceBySlug } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

interface MetricSpec {
  target: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
}

const METRIC_SPECS: Record<string, MetricSpec> = {
  '3.4x': { target: 3.4, decimals: 1, suffix: 'x' },
  '24%': { target: 24, decimals: 0, suffix: '%' },
  '1.5s': { target: 1.5, decimals: 1, suffix: 's' },
  '20+ hrs/wk': { target: 20, decimals: 0, suffix: '+ hrs/wk' },
  '100% Auto': { target: 100, decimals: 0, suffix: '% Auto' },
  '99.4%': { target: 99.4, decimals: 1, suffix: '%' },
  '2.1x': { target: 2.1, decimals: 1, suffix: 'x' },
  '< 3 sec': { target: 3, decimals: 0, prefix: '< ', suffix: ' sec' },
};

export function CaseStudiesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(containerRef, () => {
    const scope = containerRef.current;
    if (!scope) return;

    const rows = scope.querySelectorAll<HTMLElement>('[data-bento-row]');
    rows.forEach((row) => {
      const boxes = row.querySelectorAll<HTMLElement>('[data-bento-box]');
      if (boxes.length === 2) {
        const leftBox = Array.from(boxes).find((b) => b.dataset.side === 'left') ?? boxes[0];
        const rightBox = Array.from(boxes).find((b) => b.dataset.side === 'right') ?? boxes[1];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });

        tl.from(
          leftBox,
          {
            x: -34,
            y: 20,
            scale: 0.97,
            opacity: 0,
            duration: 0.78,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0
        ).from(
          rightBox,
          {
            x: 34,
            y: 20,
            scale: 0.97,
            opacity: 0,
            duration: 0.78,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0.06
        );
      }

      const metricEls = row.querySelectorAll<HTMLElement>('[data-case-metric]');
      metricEls.forEach((el) => {
        const raw = el.dataset.caseMetric ?? '';
        const spec = METRIC_SPECS[raw];
        if (!spec) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: spec.target,
          duration: 1.05,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              spec.decimals > 0
                ? counter.val.toFixed(spec.decimals)
                : String(Math.round(counter.val));
            el.textContent = `${spec.prefix ?? ''}${formatted}${spec.suffix ?? ''}`;
          },
        });
      });
    });
  }, []);

  const handleBoxMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: normX * 4.2,
      rotateX: -normY * 4.2,
      y: -4,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-bento-spot]');
    if (spot) {
      spot.style.opacity = '1';
      spot.style.background = `radial-gradient(360px circle at ${event.clientX - rect.left}px ${
        event.clientY - rect.top
      }px, rgba(207, 119, 67, 0.13), transparent 65%)`;
    }
  };

  const handleBoxLeave = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-bento-spot]');
    if (spot) {
      spot.style.opacity = '0';
    }
  };

  return (
    <div ref={containerRef} className="space-y-6">
      {CASE_STUDIES.map((study, idx) => {
        const isFlipped = idx % 2 === 1;
        return (
          <article
            key={study.slug}
            id={study.slug}
            data-bento-row
            style={{ perspective: '1200px' }}
            className="grid grid-cols-1 lg:grid-cols-10 gap-5 items-stretch"
          >
            {/* 40% Box: Identity, KPI Metrics & Action */}
            <div
              data-bento-box
              data-side={isFlipped ? 'right' : 'left'}
              onPointerMove={handleBoxMove}
              onPointerLeave={handleBoxLeave}
              className={`relative overflow-hidden lg:col-span-4 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 will-change-transform transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(17,17,17,0.12)] ${
                isFlipped
                  ? 'lg:order-2 bg-[#111111] text-[#F4F4EE] border-white/10'
                  : 'lg:order-1 bg-white/85 text-[#111111] border-[#111111]/[0.10]'
              }`}
            >
              <span
                data-bento-spot
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 space-y-3">
                <div
                  className={`flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.16em] ${
                    isFlipped ? 'text-white/60' : 'text-taupe'
                  }`}
                >
                  <span className="text-[#CF7743] font-semibold">{study.index}</span>
                  <span>{study.clientSector}</span>
                </div>

                <h2
                  className={`!text-[clamp(22px,2.1vw,26px)] !leading-[1.2] ${
                    isFlipped ? '!text-[#F4F4EE]' : '!text-[#111111]'
                  }`}
                >
                  {study.title}
                </h2>

                <div className={`text-[12px] ${isFlipped ? 'text-white/60' : 'text-stone'}`}>
                  {study.region}
                </div>
              </div>

              <div
                className={`relative z-10 grid grid-cols-3 gap-3 pt-4 border-t ${
                  isFlipped ? 'border-white/10' : 'border-[#111111]/[0.08]'
                }`}
              >
                {study.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <div
                      className={`text-[10px] uppercase tracking-[0.1em] leading-tight ${
                        isFlipped ? 'text-white/55' : 'text-taupe'
                      }`}
                    >
                      {metric.label}
                    </div>
                    <div
                      data-case-metric={metric.value}
                      className="font-display text-[19px] sm:text-[21px] font-bold text-[#CF7743] tabular-nums"
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`relative z-10 pt-4 border-t flex items-center justify-between ${
                  isFlipped ? 'border-white/10' : 'border-[#111111]/[0.08]'
                }`}
              >
                <Link
                  href={`/contact?service=${study.serviceSlugs[0]}`}
                  className={`group inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors ${
                    isFlipped
                      ? 'text-white hover:text-[#CF7743]'
                      : 'text-[#111111] hover:text-[#DB5801]'
                  }`}
                >
                  <span>Scope a similar build</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#CF7743] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* 60% Box: Bottleneck, Architecture, Outcome & Capabilities */}
            <div
              data-bento-box
              data-side={isFlipped ? 'left' : 'right'}
              onPointerMove={handleBoxMove}
              onPointerLeave={handleBoxLeave}
              className={`relative overflow-hidden lg:col-span-6 rounded-2xl border border-[#111111]/[0.10] p-6 sm:p-7 flex flex-col justify-between gap-6 will-change-transform transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(17,17,17,0.09)] ${
                isFlipped ? 'lg:order-1 bg-[#E3E4DB]/75' : 'lg:order-2 bg-[#FAFBF8]'
              }`}
            >
              <span
                data-bento-spot
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                    01 · Bottleneck
                  </div>
                  <p className="text-[13.5px] leading-relaxed">{study.bottleneck}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                    02 · Architecture
                  </div>
                  <p className="text-[13.5px] leading-relaxed">{study.architecture}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                    03 · Outcome
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    {study.outcome}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#111111]/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-taupe">
                  Capabilities:
                </span>
                {study.serviceSlugs.map((slug) => {
                  const service = getServiceBySlug(slug);
                  return (
                    <Link
                      key={slug}
                      href={service.href}
                      className="text-[12px] font-medium text-gold-primary hover:text-gold-starlight border-b border-gold-primary/30 pb-0.5 transition-colors"
                    >
                      {service.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
