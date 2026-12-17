'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { HOME_KPIS } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

interface NumericFormatSpec {
  target: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
}

const KPI_NUMERIC_SPECS: Record<string, NumericFormatSpec> = {
  '01': { target: 7, decimals: 0, suffix: ' Pillars' },
  '02': { target: 1.8, decimals: 1, prefix: '< ', suffix: 's' },
  '03': { target: 3, decimals: 0, prefix: '< ', suffix: ' sec' },
  '04': { target: 0, decimals: 2 },
};

export function KpiLedger() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const hairlines = scope.querySelectorAll('[data-kpi-hairline]');
    if (hairlines.length > 0) {
      gsap.from(hairlines, {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
      });
    }

    const figures = scope.querySelectorAll<HTMLElement>('[data-kpi-figure]');
    figures.forEach((el) => {
      const index = el.dataset.kpiIndex ?? '';
      const spec = KPI_NUMERIC_SPECS[index];
      if (!spec || spec.target === 0) return;

      const counter = { value: 0 };
      gsap.to(counter, {
        value: spec.target,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          const formatted =
            spec.decimals > 0
              ? counter.value.toFixed(spec.decimals)
              : String(Math.round(counter.value));
          el.textContent = `${spec.prefix ?? ''}${formatted}${spec.suffix ?? ''}`;
        },
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering and performance standards"
      className="bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 hairline-b">
          {HOME_KPIS.map((item, idx) => (
            <div
              key={item.index}
              className="relative py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-taupe">
                <span>{item.label}</span>
                <span className="font-mono">{item.index}</span>
              </div>
              <div
                data-kpi-figure
                data-kpi-index={item.index}
                className="font-display text-[28px] font-bold tracking-tight text-gold-primary tabular-nums"
              >
                {item.figure}
              </div>
              <p className="text-[13px] leading-relaxed text-stone">{item.detail}</p>
              {idx < HOME_KPIS.length - 1 ? (
                <span
                  aria-hidden="true"
                  data-kpi-hairline
                  className={`hidden ${
                    idx === 1 ? 'lg:block' : 'sm:block'
                  } absolute right-0 top-0 bottom-0 w-px bg-gold-primary/20 will-change-transform`}
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
