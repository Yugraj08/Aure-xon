'use client';

import { useRef, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import type { FeaturedCasePreview, ServiceDefinition, ServiceSlug } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

const SERVICE_IMAGE_MAP: Record<ServiceSlug, { src: string; alt: string }> = {
  'performance-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon performance marketing and ROAS growth analytics studio',
  },
  'social-media-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon social media demand and creative strategy workspace',
  },
  'branding-creative': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon brand identity and creative production desk',
  },
  'website-development': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon sub-2-second Next.js web engineering workstation',
  },
  'custom-dashboards': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon executive KPI and BI dashboard engineering studio',
  },
  'whatsapp-bot-for-business': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon official WhatsApp Business API automation and order confirmation flow',
  },
  'erp-management': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon custom ERP inventory and order synchronization workstation',
  },
};

interface ServiceInteractiveShowcaseProps {
  service: ServiceDefinition;
  relatedCasePreview: FeaturedCasePreview;
  complementaryServices: readonly ServiceDefinition[];
}

export function ServiceInteractiveShowcase({
  service,
  relatedCasePreview,
  complementaryServices,
}: ServiceInteractiveShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const processLineRef = useRef<HTMLSpanElement>(null);

  useGsapContext(rootRef, () => {
    const scope = rootRef.current;
    if (!scope) return;

    const heroItems = scope.querySelectorAll('[data-svc-hero]');
    if (heroItems.length > 0) {
      gsap.from(heroItems, {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    const heroMedia = scope.querySelector('[data-svc-media]');
    if (heroMedia) {
      gsap.from(heroMedia, {
        clipPath: 'inset(12% 0% 12% 0% round 20px)',
        scale: 1.07,
        opacity: 0,
        duration: 0.95,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity,clipPath',
      });
    }

    const outcomes = scope.querySelectorAll('[data-svc-outcome]');
    if (outcomes.length > 0) {
      gsap.from(outcomes, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: outcomes[0],
          start: 'top 90%',
          once: true,
        },
      });
    }

    const deliverables = scope.querySelectorAll('[data-svc-deliverable]');
    if (deliverables.length > 0) {
      gsap.from(deliverables, {
        y: 28,
        scale: 0.97,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: deliverables[0],
          start: 'top 86%',
          once: true,
        },
      });
    }

    if (processLineRef.current) {
      gsap.from(processLineRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: processLineRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }

    const steps = scope.querySelectorAll('[data-svc-step]');
    if (steps.length > 0) {
      gsap.from(steps, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: steps[0],
          start: 'top 88%',
          once: true,
        },
      });
    }

    const extras = scope.querySelectorAll('[data-svc-extra]');
    if (extras.length > 0) {
      gsap.from(extras, {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: extras[0],
          start: 'top 88%',
          once: true,
        },
      });
    }
  }, []);

  const handleCardMove = (event: PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: normX * 3.4,
      rotateX: -normY * 3.4,
      y: -4,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-svc-spot]');
    if (spot) {
      spot.style.opacity = '1';
      spot.style.background = `radial-gradient(340px circle at ${event.clientX - rect.left}px ${
        event.clientY - rect.top
      }px, rgba(219, 88, 1, 0.11), transparent 65%)`;
    }
  };

  const handleCardLeave = (event: PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-svc-spot]');
    if (spot) {
      spot.style.opacity = '0';
    }
  };

  return (
    <div ref={rootRef}>
      {/* Compact Editorial Service Header with Framed Studio Visual */}
      <section className="relative bg-canvas hairline-b overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-10 md:pt-28 md:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div data-svc-hero>
                <Breadcrumbs
                  items={[
                    { label: 'Home', href: '/' },
                    { label: 'Capabilities', href: '/#capabilities' },
                    { label: service.name },
                  ]}
                />
              </div>

              <h1 data-svc-hero className="!text-[clamp(30px,3.4vw,42px)]">
                {service.headline}
              </h1>

              <p data-svc-hero className="max-w-2xl text-[15px] text-stone leading-relaxed">
                {service.summary}
              </p>

              <div data-svc-hero className="pt-1.5 flex flex-wrap items-center gap-3">
                <Link href={`/contact?service=${service.slug}`} className="btn-primary">
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#deliverables" className="btn-secondary">
                  <span>Inspect Deliverables</span>
                  <ArrowDownRight className="h-4 w-4 text-gold-primary" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                data-svc-media
                className="relative rounded-2xl overflow-hidden border border-[#111111]/[0.10] bg-[#E3E4DB] shadow-[0_20px_50px_rgba(17,17,17,0.08)] aspect-[4/3] will-change-transform"
              >
                <Image
                  src={SERVICE_IMAGE_MAP[service.slug].src}
                  alt={SERVICE_IMAGE_MAP[service.slug].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                {service.outcomes[0] ? (
                  <div className="absolute bottom-3.5 left-3.5 rounded-xl bg-white/95 backdrop-blur-sm border border-[#111111]/[0.08] px-3.5 py-2 shadow-[0_10px_24px_rgba(17,17,17,0.10)]">
                    <div className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-taupe">
                      {service.outcomes[0].label}
                    </div>
                    <div className="font-display text-[15px] font-bold text-[#DB5801] tabular-nums">
                      {service.outcomes[0].value}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome Metrics Strip */}
      <section aria-label="Target operational benchmarks" className="bg-canvas">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold-primary/20 hairline-b">
            {service.outcomes.map((outcome) => (
              <div
                key={outcome.label}
                data-svc-outcome
                className="py-5 sm:py-7 sm:px-8 first:sm:pl-0 last:sm:pr-0 space-y-1.5"
              >
                <div className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                  {outcome.label}
                </div>
                <div className="font-display text-[28px] font-bold tracking-tight text-gold-primary tabular-nums">
                  {outcome.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Deliverables Grid */}
      <section id="deliverables" className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <div className="pb-6 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Scope &amp; Deliverables · {service.name}
            </div>
            <h2>Built to ship with measurable business accountability.</h2>
          </div>
          <p className="max-w-md text-[14px]">
            Every engagement is scoped against clear technical milestones, attribution hygiene, and
            downstream pipeline velocity.
          </p>
        </div>

        <div
          style={{ perspective: '1200px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          {service.deliverables.map((item, idx) => (
            <article
              key={item.title}
              data-svc-deliverable
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className={`group relative overflow-hidden rounded-2xl border border-[#111111]/[0.10] p-5 sm:p-7 space-y-2.5 sm:space-y-3 will-change-transform touch-manipulation active:scale-[0.985] transition-all duration-300 hover:shadow-[0_18px_40px_rgba(17,17,17,0.08)] ${
                idx === 1 || idx === 2 ? 'bg-[#E3E4DB]/75' : 'bg-white/95'
              }`}
            >
              <span
                data-svc-spot
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <h3 className="font-display text-[19px] font-bold text-[#111111] group-hover:text-[#DB5801] transition-colors leading-snug">
                  {item.title}
                </h3>
                <CheckCircle2
                  className="h-4 w-4 mt-1 shrink-0 text-[#DB5801]"
                  aria-hidden="true"
                />
              </div>

              <p className="relative z-10 text-[14px] leading-relaxed text-[#454840]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Execution Architecture — Animated 3-Stage Sprint Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-14 hairline-t">
        <div className="pb-6 sm:pb-8 space-y-2.5 max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
            Execution Cadence
          </div>
          <h2>From audit to live production in structured sprints.</h2>
        </div>

        <div className="relative pt-6 sm:pt-8">
          <span
            ref={processLineRef}
            aria-hidden="true"
            className="hidden md:block absolute top-0 left-0 right-0 h-[1.5px] bg-[#DB5801] will-change-transform"
          />
          <span
            aria-hidden="true"
            className="md:hidden absolute top-0 left-0 right-0 h-px bg-[#111111]/[0.12]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {service.process.map((step) => (
              <div
                key={step.step}
                data-svc-step
                className="rounded-2xl bg-white/80 border border-[#111111]/[0.08] p-5 sm:p-6 space-y-2 sm:space-y-2.5 touch-manipulation active:scale-[0.985] transition-transform duration-200"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-[#DB5801]" aria-hidden="true" />
                <h3 className="font-display text-[19px] font-bold text-pearl">{step.title}</h3>
                <p className="text-[14px] leading-relaxed">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Case Study & Complementary Capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-14 hairline-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Linked Case Study */}
          <div
            data-svc-extra
            className="lg:col-span-5 rounded-2xl bg-[#E3E4DB]/75 border border-[#111111]/[0.09] p-5 sm:p-7 flex flex-col justify-between gap-5 touch-manipulation active:scale-[0.99] transition-transform duration-200"
          >
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
                Applied Blueprint
              </div>
              <h2 className="!text-[22px] !leading-snug">{relatedCasePreview.title}</h2>
              <p className="text-[14px]">{relatedCasePreview.outcome}</p>
            </div>

            <div>
              <Link
                href="/case-studies"
                className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight transition-colors touch-manipulation active:scale-95"
              >
                <span>Read transformation blueprints</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 2 Complementary Service Cross-Links */}
          <div data-svc-extra className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Complementary Pillars Often Paired Together
            </div>
            <div className="grid grid-cols-1 gap-4 flex-1">
              {complementaryServices.map((comp) => (
                <Link
                  key={comp.slug}
                  href={comp.href}
                  className="group rounded-2xl bg-white/90 border border-[#111111]/[0.09] p-5 sm:p-6 flex items-start justify-between gap-4 sm:gap-6 hover:border-[#DB5801]/40 hover:bg-[#FBF4EC]/70 touch-manipulation active:scale-[0.985] transition-all duration-200"
                >
                  <div className="space-y-1.5">
                    <span className="font-display text-[18px] font-bold text-pearl group-hover:text-gold-primary transition-colors">
                      {comp.name}
                    </span>
                    <p className="text-[13.5px] leading-relaxed">{comp.summary}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 mt-1 shrink-0 text-gold-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
