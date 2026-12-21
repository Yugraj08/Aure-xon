'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

type DashboardTab =
  | 'Overview'
  | 'Web & APIs'
  | 'ERP & CRM'
  | 'WhatsApp API'
  | 'AI Workflows'
  | 'Ads & Growth';

interface DashboardMetricSet {
  primaryLabel: string;
  primaryValue: string;
  primaryDelta: string;
  secondaryLabel: string;
  secondaryValue: string;
  secondaryDelta: string;
  chartLabel: string;
  chartValue: string;
  chartStatus: string;
  linePath: string;
  areaPath: string;
  points: ReadonlyArray<{ x: number; y: number }>;
  floatingLeftTitle: string;
  floatingLeftSub: string;
  floatingRightText: string;
}

const DASHBOARD_TABS: readonly DashboardTab[] = [
  'Overview',
  'Web & APIs',
  'ERP & CRM',
  'WhatsApp API',
  'AI Workflows',
  'Ads & Growth',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] as const;

const TAB_DATA: Record<DashboardTab, DashboardMetricSet> = {
  Overview: {
    primaryLabel: 'Sample API Latency',
    primaryValue: '185ms',
    primaryDelta: 'Demo Metric',
    secondaryLabel: 'Connected Systems',
    secondaryValue: '6 Synced',
    secondaryDelta: 'ERP · CRM · BI',
    chartLabel: 'Sample Workflow Runs',
    chartValue: '1,420',
    chartStatus: 'Demo data · Architecture preview',
    linePath: 'M 10 132 L 106 108 L 202 102 L 298 84 L 394 48 L 490 14',
    areaPath: 'M 10 132 L 106 108 L 202 102 L 298 84 L 394 48 L 490 14 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 132 },
      { x: 106, y: 108 },
      { x: 202, y: 102 },
      { x: 298, y: 84 },
      { x: 394, y: 48 },
      { x: 490, y: 14 },
    ],
    floatingLeftTitle: 'Webhook Verified',
    floatingLeftSub: 'Sample API workflow',
    floatingRightText: 'ERP Record Synced (Demo)',
  },
  'Web & APIs': {
    primaryLabel: 'Sample Endpoint Latency',
    primaryValue: '140ms',
    primaryDelta: 'REST API',
    secondaryLabel: 'Schema Validation',
    secondaryValue: 'Active',
    secondaryDelta: 'Auth + Retries',
    chartLabel: 'Sample Request Volume',
    chartValue: '24.8k',
    chartStatus: 'Demo data · Web & backend apps',
    linePath: 'M 10 124 L 106 112 L 202 88 L 298 74 L 394 42 L 490 18',
    areaPath: 'M 10 124 L 106 112 L 202 88 L 298 74 L 394 42 L 490 18 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 124 },
      { x: 106, y: 112 },
      { x: 202, y: 88 },
      { x: 298, y: 74 },
      { x: 394, y: 42 },
      { x: 490, y: 18 },
    ],
    floatingLeftTitle: 'API Route Checked',
    floatingLeftSub: 'Sample integration view',
    floatingRightText: 'Typed Payload Synced',
  },
  'ERP & CRM': {
    primaryLabel: 'Role-Based Modules',
    primaryValue: '5 Teams',
    primaryDelta: 'ERP · CRM',
    secondaryLabel: 'Sync Queue',
    secondaryValue: 'Healthy',
    secondaryDelta: 'Idempotent',
    chartLabel: 'Sample Records Processed',
    chartValue: '640',
    chartStatus: 'Demo data · Inventory & Billing',
    linePath: 'M 10 102 L 106 90 L 202 74 L 298 54 L 394 34 L 490 16',
    areaPath: 'M 10 102 L 106 90 L 202 74 L 298 54 L 394 34 L 490 16 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 102 },
      { x: 106, y: 90 },
      { x: 202, y: 74 },
      { x: 298, y: 54 },
      { x: 394, y: 34 },
      { x: 490, y: 16 },
    ],
    floatingLeftTitle: 'Inventory Updated',
    floatingLeftSub: 'Sample ERP bridge',
    floatingRightText: 'Invoice Synced (Demo)',
  },
  'WhatsApp API': {
    primaryLabel: 'Webhook Routing',
    primaryValue: 'Queued',
    primaryDelta: 'Official API',
    secondaryLabel: 'CRM Handshake',
    secondaryValue: 'Connected',
    secondaryDelta: 'Audit Logged',
    chartLabel: 'Sample API Threads',
    chartValue: '3,280',
    chartStatus: 'Demo data · Official Cloud API',
    linePath: 'M 10 128 L 106 106 L 202 90 L 298 66 L 394 38 L 490 12',
    areaPath: 'M 10 128 L 106 106 L 202 90 L 298 66 L 394 38 L 490 12 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 128 },
      { x: 106, y: 106 },
      { x: 202, y: 90 },
      { x: 298, y: 66 },
      { x: 394, y: 38 },
      { x: 490, y: 12 },
    ],
    floatingLeftTitle: 'Lead Captured',
    floatingLeftSub: 'Sample WhatsApp event',
    floatingRightText: 'CRM Webhook Synced',
  },
  'AI Workflows': {
    primaryLabel: 'Human Review Gate',
    primaryValue: 'Enabled',
    primaryDelta: 'Scoped AI',
    secondaryLabel: 'Document Routing',
    secondaryValue: 'Structured',
    secondaryDelta: 'Privacy First',
    chartLabel: 'Sample Workflow Runs',
    chartValue: '910',
    chartStatus: 'Demo data · AI & BI pipelines',
    linePath: 'M 10 130 L 106 114 L 202 84 L 298 62 L 394 36 L 490 14',
    areaPath: 'M 10 130 L 106 114 L 202 84 L 298 62 L 394 36 L 490 14 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 130 },
      { x: 106, y: 114 },
      { x: 202, y: 84 },
      { x: 298, y: 62 },
      { x: 394, y: 36 },
      { x: 490, y: 14 },
    ],
    floatingLeftTitle: 'Doc Extracted',
    floatingLeftSub: 'Queued for team review',
    floatingRightText: 'Approval Logged (Demo)',
  },
  'Ads & Growth': {
    primaryLabel: 'Supporting Channels',
    primaryValue: 'Meta & Ads',
    primaryDelta: 'Growth Add-on',
    secondaryLabel: 'Attribution Pipeline',
    secondaryValue: 'Server CAPI',
    secondaryDelta: 'CRM Linked',
    chartLabel: 'Sample Tracked Leads',
    chartValue: '840',
    chartStatus: 'Demo data · Supporting growth',
    linePath: 'M 10 134 L 106 116 L 202 92 L 298 78 L 394 56 L 490 16',
    areaPath: 'M 10 134 L 106 116 L 202 92 L 298 78 L 394 56 L 490 16 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 134 },
      { x: 106, y: 116 },
      { x: 202, y: 92 },
      { x: 298, y: 78 },
      { x: 394, y: 56 },
      { x: 490, y: 16 },
    ],
    floatingLeftTitle: 'Attribution Linked',
    floatingLeftSub: 'Sample lead conversion',
    floatingRightText: 'Pipeline Updated (Demo)',
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('Overview');
  const [hoveredTab, setHoveredTab] = useState<DashboardTab | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headlineScrollRef = useRef<HTMLDivElement>(null);
  const dashboardScrollRef = useRef<HTMLDivElement>(null);
  const dashboardParallaxRef = useRef<HTMLDivElement>(null);
  const floatLeftParallaxRef = useRef<HTMLDivElement>(null);
  const floatRightParallaxRef = useRef<HTMLDivElement>(null);

  const metrics = TAB_DATA[activeTab];
  const pillTarget = hoveredTab ?? activeTab;

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    const topLine = scope.querySelector('[data-swiss-top-line]');
    if (topLine) {
      tl.from(
        topLine,
        {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );
    }

    const swissCols = scope.querySelectorAll('[data-swiss-line]');
    if (swissCols.length > 0) {
      tl.from(
        swissCols,
        {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.88,
          stagger: 0.045,
          ease: 'power3.inOut',
          clearProps: 'transform',
        },
        0.04
      );
    }

    const floatEntrances = scope.querySelectorAll('[data-float-entrance]');
    if (floatEntrances.length > 0 && window.innerWidth >= 1280) {
      tl.from(
        floatEntrances,
        {
          x: (index: number) => (index === 0 ? -22 : 22),
          scale: 0.94,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.15
      );
    }

    const floatBobs = scope.querySelectorAll('[data-float-bob]');
    floatBobs.forEach((el, idx) => {
      gsap.to(el, {
        y: idx === 0 ? -8 : 7,
        duration: idx === 0 ? 3.5 : 4.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: idx === 0 ? 0.1 : 0.45,
      });
    });

    if (headlineScrollRef.current) {
      gsap.to(headlineScrollRef.current, {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }

    if (dashboardScrollRef.current) {
      gsap.to(dashboardScrollRef.current, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }
  }, []);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const ctx = gsap.context(() => {
      const dashX = dashboardParallaxRef.current
        ? gsap.quickTo(dashboardParallaxRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
        : null;
      const dashY = dashboardParallaxRef.current
        ? gsap.quickTo(dashboardParallaxRef.current, 'y', { duration: 0.85, ease: 'power3.out' })
        : null;
      const leftX = floatLeftParallaxRef.current
        ? gsap.quickTo(floatLeftParallaxRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
        : null;
      const leftY = floatLeftParallaxRef.current
        ? gsap.quickTo(floatLeftParallaxRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
        : null;
      const rightX = floatRightParallaxRef.current
        ? gsap.quickTo(floatRightParallaxRef.current, 'x', { duration: 0.75, ease: 'power3.out' })
        : null;
      const rightY = floatRightParallaxRef.current
        ? gsap.quickTo(floatRightParallaxRef.current, 'y', { duration: 0.75, ease: 'power3.out' })
        : null;

      const handleHeroMove = (event: PointerEvent) => {
        const rect = scope.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const normX = (event.clientX - rect.left) / rect.width - 0.5;
        const normY = (event.clientY - rect.top) / rect.height - 0.5;

        dashX?.(normX * 10);
        dashY?.(normY * 8);
        leftX?.(normX * -22);
        leftY?.(normY * -16);
        rightX?.(normX * 26);
        rightY?.(normY * 18);
      };

      const handleHeroLeave = () => {
        dashX?.(0);
        dashY?.(0);
        leftX?.(0);
        leftY?.(0);
        rightX?.(0);
        rightY?.(0);
      };

      scope.addEventListener('pointermove', handleHeroMove, { passive: true });
      scope.addEventListener('pointerleave', handleHeroLeave);

      return () => {
        scope.removeEventListener('pointermove', handleHeroMove);
        scope.removeEventListener('pointerleave', handleHeroLeave);
      };
    }, scope);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Custom Software, Web and AI Solutions for Businesses"
      className="relative w-full overflow-hidden bg-[#E2E4DB] border-b border-[#111111]/[0.12] pt-16 sm:pt-20"
    >
      {/* Top horizontal hairline separating seamless header area from hero grid */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <span
          aria-hidden="true"
          data-swiss-top-line
          className="pointer-events-none block h-px w-full bg-[#111111]/[0.10] will-change-transform"
        />
        {/* Exact 6-column vertical Swiss grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-6 right-6 hidden md:grid grid-cols-6"
        >
          <div data-swiss-line className="border-r border-[#111111]/[0.075] h-full will-change-transform" />
          <div data-swiss-line className="border-r border-[#111111]/[0.075] h-full will-change-transform" />
          <div data-swiss-line className="border-r border-[#111111]/[0.075] h-full will-change-transform" />
          <div data-swiss-line className="border-r border-[#111111]/[0.075] h-full will-change-transform" />
          <div data-swiss-line className="border-r border-[#111111]/[0.075] h-full will-change-transform" />
          <div className="h-full" />
        </div>

        {/* Left-Aligned Hero Display Headline, Supporting Copy & CTA */}
        <div
          ref={headlineScrollRef}
          className="relative z-10 max-w-4xl pt-4 sm:pt-8 lg:pt-10 pb-5 sm:pb-7 text-left space-y-4 will-change-transform"
        >
          <h1 className="font-display font-medium !text-[clamp(2.05rem,4.9vw,4.1rem)] !leading-[1.12] !tracking-[-0.038em] text-[#111111]">
            <span className="block">Custom Software,{' '}</span>
            <span className="block text-[#A64814]">Web &amp; AI Solutions{' '}</span>
            <span className="block">for Businesses</span>
          </h1>

          <p className="max-w-2xl text-[15px] sm:text-[16.5px] leading-relaxed text-[#3D4039]">
            Based in Vadodara, Aurexon builds backend systems, custom applications, ERP, CRM and
            workflow automation that help businesses connect data and simplify operations.
          </p>

          <div className="pt-0.5 flex flex-wrap items-center gap-3">
            <Link
              href="/contact/?service=custom"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#A64814] text-[#FAFBF8] px-5 sm:px-6 py-3 text-[13.5px] sm:text-[14px] font-semibold tracking-[-0.01em] shadow-[0_10px_24px_rgba(17,17,17,0.14)] transition-all duration-200 touch-manipulation active:scale-[0.98]"
            >
              <span>Discuss your software project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Lower Centerpiece — Live Interactive Dashboard Showcase (Option B) */}
        <div
          ref={dashboardScrollRef}
          className="relative z-10 mx-auto max-w-[820px] pt-1 pb-8 sm:pb-10 will-change-transform"
        >
          <div className="relative">
            {/* Floating WhatsApp Lead Qualified Card (Left margin on xl+ — clean gap) */}
            <div
              data-float-entrance
              className="hidden xl:block absolute right-full mr-4 top-28 z-20 will-change-transform"
            >
              <div ref={floatLeftParallaxRef} className="will-change-transform">
                <div
                  data-float-bob
                  className="flex items-center gap-3 rounded-xl bg-white border border-[#111111]/[0.09] px-4 py-3 shadow-[0_18px_40px_rgba(17,17,17,0.10)] will-change-transform whitespace-nowrap"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E2E4DB]/70 text-[#111111]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[12.5px] font-semibold text-[#111111]">
                      {metrics.floatingLeftTitle}
                    </div>
                    <div className="text-[11px] text-[#5B5E55] mt-0.5">{metrics.floatingLeftSub}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating ERP Order Synced Pill (Right margin on xl+ — clean gap) */}
            <div
              data-float-entrance
              className="hidden xl:block absolute left-full ml-4 bottom-20 z-20 will-change-transform"
            >
              <div ref={floatRightParallaxRef} className="will-change-transform">
                <div
                  data-float-bob
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#111111]/[0.09] px-4 py-2.5 shadow-[0_18px_40px_rgba(17,17,17,0.10)] will-change-transform whitespace-nowrap"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#111111]">
                    {metrics.floatingRightText}
                  </span>
                </div>
              </div>
            </div>

            {/* Elevated Browser / App Dashboard Frame */}
            <div
              ref={dashboardParallaxRef}
              className="rounded-2xl bg-white border border-[#111111]/[0.11] shadow-[0_24px_70px_rgba(17,17,17,0.09)] overflow-hidden will-change-transform"
            >
            {/* Window chrome + Demo Data label */}
            <div className="px-4 py-2.5 bg-[#F5F5F2] border-b border-[#111111]/[0.07] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
              </div>
              <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#5B5E55]">
                Demo Data · Sample System Preview
              </span>
            </div>

            {/* Interactive Dashboard Tab Strip — exact navbar-style gliding white pill + orange text */}
            <div className="px-3 sm:px-5 py-2.5 bg-[#FAFBF8] border-b border-[#111111]/[0.07] flex items-center justify-between gap-2.5">
              <div
                role="tablist"
                aria-label="Aurexon capabilities dashboard views"
                onMouseLeave={() => setHoveredTab(null)}
                className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-[#E2E4DB]/60 border border-[#111111]/[0.06] p-1 overflow-x-auto no-scrollbar snap-x snap-mandatory max-w-full"
              >
                {DASHBOARD_TABS.map((tab) => {
                  const isHighlighted = pillTarget === tab;
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setHoveredTab(tab)}
                      onFocus={() => setHoveredTab(tab)}
                      onBlur={() => setHoveredTab(null)}
                      onClick={() => setActiveTab(tab)}
                      className={`relative z-10 snap-start px-2.5 sm:px-3 py-1.5 rounded-full text-[11.5px] sm:text-[12px] touch-manipulation active:scale-95 transition-all duration-200 whitespace-nowrap focus:outline-none ${
                        isHighlighted
                          ? 'text-gold-primary font-semibold'
                          : 'text-stone hover:text-pearl font-medium'
                      }`}
                    >
                      {isHighlighted ? (
                        <motion.span
                          layoutId="hero-dash-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm border border-[#111111]/[0.06]"
                        />
                      ) : null}
                      <span>{tab}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-2 rounded-full border border-[#111111]/[0.09] bg-white px-3 py-1.5 text-[11px] text-[#5B5E55] w-28 shrink-0">
                <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Search...</span>
              </div>
            </div>

            {/* Dashboard Grid Body */}
            <div className="p-4 sm:p-5 bg-[#FAFBF8] grid grid-cols-1 md:grid-cols-12 gap-3.5">
              {/* Left Stacked Metric Cards */}
              <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-3.5">
                <div className="rounded-xl bg-white border border-[#111111]/[0.07] p-4 space-y-1.5">
                  <div className="text-[11px] font-medium text-[#5B5E55]">
                    {metrics.primaryLabel}
                  </div>
                  <motion.div
                    key={`pv-${activeTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-[#111111] tabular-nums leading-none"
                  >
                    {metrics.primaryValue}
                  </motion.div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10.5px] font-semibold">
                      {metrics.primaryDelta}
                    </span>
                    <span className="text-[11px] text-[#5B5E55]">Illustrative example</span>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#111111]/[0.07] p-4 space-y-1.5">
                  <div className="text-[11px] font-medium text-[#5B5E55]">
                    {metrics.secondaryLabel}
                  </div>
                  <motion.div
                    key={`sv-${activeTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.04 }}
                    className="font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#111111] tabular-nums leading-none"
                  >
                    {metrics.secondaryValue}
                  </motion.div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10.5px] font-semibold">
                      {metrics.secondaryDelta}
                    </span>
                    <span className="text-[11px] text-[#5B5E55]">Demo data</span>
                  </div>
                </div>
              </div>

              {/* Right Growth Curve Chart Card */}
              <div className="md:col-span-8 rounded-xl bg-white border border-[#111111]/[0.07] p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-[11px] font-medium text-[#5B5E55]">
                      {metrics.chartLabel}
                    </div>
                    <motion.div
                      key={`cv-${activeTab}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-[#111111] tabular-nums leading-none"
                    >
                      {metrics.chartValue}
                    </motion.div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#5B5E55] pt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                      <span>{metrics.chartStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Crisp Responsive SVG Area Chart */}
                <div className="w-full">
                  <svg
                    viewBox="0 0 500 162"
                    className="w-full h-[126px] sm:h-[138px] overflow-visible"
                    role="img"
                    aria-label={`${metrics.chartLabel} trend chart`}
                  >
                    <defs>
                      <linearGradient id="aurexonHeroArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A64814" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#A64814" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {[28, 68, 108, 148].map((gy) => (
                      <line
                        key={gy}
                        x1="0"
                        y1={gy}
                        x2="500"
                        y2={gy}
                        stroke="#111111"
                        strokeOpacity="0.06"
                        strokeWidth="1"
                      />
                    ))}

                    <motion.path
                      key={`area-${activeTab}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      d={metrics.areaPath}
                      fill="url(#aurexonHeroArea)"
                    />

                    <motion.path
                      key={`line-${activeTab}`}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      d={metrics.linePath}
                      fill="none"
                      stroke="#A64814"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {metrics.points.map((pt, i) => (
                      <motion.circle
                        key={`${activeTab}-${i}`}
                        cx={pt.x}
                        cy={pt.y}
                        r={i === metrics.points.length - 1 ? 4.5 : 3.2}
                        fill="#A64814"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1 + i * 0.06, duration: 0.25 }}
                      />
                    ))}

                    {MONTHS.map((m, i) => (
                      <text
                        key={m}
                        x={10 + i * 96}
                        y="160"
                        textAnchor={i === 0 ? 'start' : i === MONTHS.length - 1 ? 'end' : 'middle'}
                        fill="#5B5E55"
                        fontSize="10.5"
                        fontFamily="var(--font-sans), sans-serif"
                      >
                        {m}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            {/* Inline badges below xl so floating cards never clip or overlap */}
            <div className="xl:hidden px-4 pb-4 bg-[#FAFBF8] flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#111111]/[0.08] px-3 py-1.5 text-[11px] font-semibold text-[#111111]">
                <MessageCircle className="h-3.5 w-3.5 text-[#A64814]" aria-hidden="true" />
                <span>{metrics.floatingLeftTitle}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#111111]/[0.08] px-3 py-1.5 text-[11px] font-semibold text-[#111111]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>{metrics.floatingRightText}</span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
