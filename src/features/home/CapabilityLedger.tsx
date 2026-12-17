'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

export function CapabilityLedger() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const header = scope.querySelector('[data-capability-header]');
    if (header) {
      gsap.from(header, {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
      });
    }

    const rows = scope.querySelectorAll('[data-capability-row]');
    if (rows.length > 0) {
      gsap.from(rows, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 84%',
          once: true,
        },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} id="capabilities" className="mx-auto max-w-7xl px-6 py-24">
      <div
        data-capability-header
        className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
            01 — 07 · Capability Ledger
          </div>
          <h2>Seven specialized verticals. Zero disconnected vendors.</h2>
        </div>
        <p className="max-w-md">
          Each discipline ships as an independent high-impact deployment or integrates end-to-end
          into a single revenue and ERP pipeline.
        </p>
      </div>

      <div>
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={service.href}
            data-capability-row
            className="group relative block border-b border-gold-primary/20 hover:bg-elevated focus-visible:bg-elevated focus:outline-none transition-colors duration-300"
          >
            {/* Smooth 1px champagne-gold bottom hairline sweep on hover/focus */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-gold-primary/65 scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 origin-left transition-transform duration-500 ease-out"
            />
            <div className="py-7 px-2 sm:px-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-baseline gap-4 lg:gap-8">
                <div className="lg:col-span-4 flex items-baseline gap-5">
                  <span className="font-mono text-[13px] text-taupe group-hover:text-gold-primary transition-colors">
                    {service.index}
                  </span>
                  <h3 className="font-display text-[22px] font-bold tracking-tight text-pearl group-hover:text-gold-starlight transition-colors">
                    {service.name}
                  </h3>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-stone group-hover:text-pearl/90 transition-colors">
                    {service.summary}
                  </p>
                </div>

                <div className="lg:col-span-2 flex items-center lg:justify-end gap-2 text-[13px] font-semibold text-gold-primary group-hover:text-gold-starlight">
                  <span>Explore</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Inline deliverable reveal on hover/focus without boxed cards */}
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                <div className="overflow-hidden">
                  <div className="pt-5 mt-5 hairline-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                    {service.deliverables.map((deliverable) => (
                      <div key={deliverable.title} className="space-y-1">
                        <div className="service-title text-gold-primary">{deliverable.title}</div>
                        <div className="text-[12px] leading-relaxed text-stone">
                          {deliverable.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
