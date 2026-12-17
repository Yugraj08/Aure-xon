'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

type DashboardTab = 'Overview' | 'Analytics' | 'Channels' | 'Revenue' | 'Integrations';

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
  'Analytics',
  'Channels',
  'Revenue',
  'Integrations',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] as const;

const TAB_DATA: Record<DashboardTab, DashboardMetricSet> = {
  Overview: {
    primaryLabel: 'ROAS',
    primaryValue: '4.6x',
    primaryDelta: '+28%',
    secondaryLabel: 'Net Revenue',
    secondaryValue: '$148.2k',
    secondaryDelta: '+14.5%',
    chartLabel: 'WhatsApp Reply',
    chartValue: '< 3s',
    chartStatus: 'Response Time',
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
    floatingLeftTitle: 'Lead Qualified',
    floatingLeftSub: 'Order intent confirmed',
    floatingRightText: 'ERP Order Synced',
  },
  Analytics: {
    primaryLabel: 'Conversion Rate',
    primaryValue: '6.8%',
    primaryDelta: '+34%',
    secondaryLabel: 'Mobile LCP',
    secondaryValue: '1.4s',
    secondaryDelta: '-42%',
    chartLabel: 'Qualified Sessions',
    chartValue: '24.8k',
    chartStatus: 'Live Funnel Traffic',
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
    floatingLeftTitle: 'Core Web Vitals',
    floatingLeftSub: '99 Performance Score',
    floatingRightText: 'CAPI Events Verified',
  },
  Channels: {
    primaryLabel: 'Meta Ads ROAS',
    primaryValue: '4.9x',
    primaryDelta: '+31%',
    secondaryLabel: 'Google Search CPA',
    secondaryValue: '$11.4',
    secondaryDelta: '-24%',
    chartLabel: 'Cross-Channel Leads',
    chartValue: '1,840',
    chartStatus: 'Meta · Google · WA',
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
    floatingLeftTitle: 'Campaign Scaled',
    floatingLeftSub: 'UGC ad set winning',
    floatingRightText: 'Attribution Synced',
  },
  Revenue: {
    primaryLabel: 'Monthly Recurring',
    primaryValue: '$92.4k',
    primaryDelta: '+22%',
    secondaryLabel: 'Order Recovery',
    secondaryValue: '31.5%',
    secondaryDelta: '+19%',
    chartLabel: 'Pipeline Velocity',
    chartValue: '2.4x',
    chartStatus: 'Lead-to-Invoice',
    linePath: 'M 10 130 L 106 122 L 202 96 L 298 68 L 394 40 L 490 12',
    areaPath: 'M 10 130 L 106 122 L 202 96 L 298 68 L 394 40 L 490 12 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 130 },
      { x: 106, y: 122 },
      { x: 202, y: 96 },
      { x: 298, y: 68 },
      { x: 394, y: 40 },
      { x: 490, y: 12 },
    ],
    floatingLeftTitle: 'Cart Recovered',
    floatingLeftSub: 'Via WhatsApp API flow',
    floatingRightText: 'Invoice Dispatched',
  },
  Integrations: {
    primaryLabel: 'Active Webhooks',
    primaryValue: '18',
    primaryDelta: '100%',
    secondaryLabel: 'Sync Latency',
    secondaryValue: '420ms',
    secondaryDelta: '-38%',
    chartLabel: 'Automation Uptime',
    chartValue: '99.98%',
    chartStatus: 'ERP · CRM · API',
    linePath: 'M 10 86 L 106 72 L 202 64 L 298 48 L 394 32 L 490 14',
    areaPath: 'M 10 86 L 106 72 L 202 64 L 298 48 L 394 32 L 490 14 L 490 148 L 10 148 Z',
    points: [
      { x: 10, y: 86 },
      { x: 106, y: 72 },
      { x: 202, y: 64 },
      { x: 298, y: 48 },
      { x: 394, y: 32 },
      { x: 490, y: 14 },
    ],
    floatingLeftTitle: 'WhatsApp Bot Live',
    floatingLeftSub: '24/7 CRM webhook bridge',
    floatingRightText: 'All Systems Nominal',
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('Overview');
  const sectionRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const metrics = TAB_DATA[activeTab];

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const swissCols = scope.querySelectorAll('[data-swiss-line]');
    if (swissCols.length > 0) {
      gsap.from(swissCols, {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }

    const reveals = scope.querySelectorAll('[data-hero-reveal]');
    if (reveals.length > 0) {
      gsap.from(reveals, {
        yPercent: 105,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
      });
    }

    if (dashboardRef.current) {
      gsap.from(dashboardRef.current, {
        y: 38,
        opacity: 0,
        duration: 0.95,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to(dashboardRef.current, {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    const floats = scope.querySelectorAll('[data-float-card]');
    floats.forEach((el, idx) => {
      gsap.to(el, {
        y: idx === 0 ? -8 : 7,
        duration: idx === 0 ? 3.4 : 3.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Aurexon Revenue and Operations Engineering"
      className="relative w-full overflow-hidden bg-[#E2E4DB] border-b border-[#111111]/[0.12] pt-20"
    >
      {/* Top horizontal hairline separating seamless header area from hero grid */}
      <div className="relative mx-auto max-w-7xl px-6 border-t border-[#111111]/[0.10]">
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

        {/* Upper Asymmetric 2-Column Row (Option B layout) */}
        <div className="relative z-10 pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display font-medium !text-[clamp(2.45rem,4.9vw,4.25rem)] !leading-[1.03] !tracking-[-0.038em] text-[#111111]">
              <span className="block overflow-hidden">
                <span data-hero-reveal className="block">
                  Growth engine that
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-reveal className="block text-[#CF7743]">
                  delivers real scale,
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-reveal className="block">
                  not just reports
                </span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2 space-y-5 max-w-md lg:ml-auto">
            <div className="overflow-hidden">
              <p
                data-hero-reveal
                className="text-[15px] sm:text-[16px] leading-[1.55] text-[#454840]"
              >
                Unified acquisition, instant WhatsApp conversion, and live ERP revenue sync—built
                under one accountable roof.
              </p>
            </div>

            <div className="overflow-hidden">
              <div data-hero-reveal>
                <Link
                  href="/contact"
                  className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-full"
                >
                  <span className="px-6 py-3 rounded-full bg-[#111111] text-white text-[13px] font-semibold tracking-[0.01em] transition-colors duration-200 group-hover:bg-[#CF7743]">
                    Get a quote
                  </span>
                  <span className="h-11 w-11 rounded-full bg-[#111111] text-white inline-flex items-center justify-center -ml-1 transition-all duration-200 group-hover:bg-[#CF7743] group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Centerpiece — Live Interactive Dashboard Showcase (Option B) */}
        <div
          ref={dashboardRef}
          className="relative z-10 mx-auto max-w-[820px] pt-1 pb-8 sm:pb-10 will-change-transform"
        >
          {/* Floating WhatsApp Lead Qualified Card (Left margin on xl+ — zero overlap or clipping) */}
          <div
            data-float-card
            className="hidden xl:flex items-center gap-3 rounded-xl bg-white border border-[#111111]/[0.09] px-4 py-3 shadow-[0_18px_40px_rgba(17,17,17,0.10)] absolute -left-48 top-28 z-20 will-change-transform whitespace-nowrap"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E2E4DB]/70 text-[#111111]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <div className="text-[12.5px] font-semibold text-[#111111]">
                {metrics.floatingLeftTitle}
              </div>
              <div className="text-[11px] text-[#666960] mt-0.5">{metrics.floatingLeftSub}</div>
            </div>
          </div>

          {/* Floating ERP Order Synced Pill (Right margin on xl+ — zero overlap or clipping) */}
          <div
            data-float-card
            className="hidden xl:inline-flex items-center gap-2 rounded-full bg-white border border-[#111111]/[0.09] px-4 py-2.5 shadow-[0_18px_40px_rgba(17,17,17,0.10)] absolute -right-44 bottom-20 z-20 will-change-transform whitespace-nowrap"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[12px] font-semibold text-[#111111]">
              {metrics.floatingRightText}
            </span>
          </div>

          {/* Elevated Browser / App Dashboard Frame */}
          <div className="rounded-2xl bg-white border border-[#111111]/[0.11] shadow-[0_24px_70px_rgba(17,17,17,0.09)] overflow-hidden">
            {/* Window chrome */}
            <div className="px-4 py-2.5 bg-[#F5F5F2] border-b border-[#111111]/[0.07] flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
            </div>

            {/* Interactive Dashboard Nav Strip */}
            <div className="px-4 sm:px-6 py-3 border-b border-[#111111]/[0.07] flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Dashboard preview views"
                className="flex items-center gap-1 sm:gap-2 overflow-x-auto"
              >
                {DASHBOARD_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className={`relative px-2.5 py-1 text-[12px] rounded-md transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#111111] font-semibold'
                          : 'text-[#6D7066] hover:text-[#111111]'
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="hero-dash-tab"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className="absolute inset-0 rounded-md bg-[#E2E4DB]/70 -z-0"
                        />
                      ) : null}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-2 rounded-md border border-[#111111]/[0.10] bg-[#FAFBF8] px-3 py-1.5 text-[11px] text-[#83867C] w-44">
                <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Search metrics...</span>
              </div>
            </div>

            {/* Dashboard Grid Body */}
            <div className="p-4 sm:p-5 bg-[#FAFBF8] grid grid-cols-1 md:grid-cols-12 gap-3.5">
              {/* Left Stacked Metric Cards */}
              <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-3.5">
                <div className="rounded-xl bg-white border border-[#111111]/[0.07] p-4 space-y-1.5">
                  <div className="text-[11px] font-medium text-[#6D7066]">
                    {metrics.primaryLabel}
                  </div>
                  <div className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-[#111111] tabular-nums leading-none">
                    {metrics.primaryValue}
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10.5px] font-semibold">
                      {metrics.primaryDelta}
                    </span>
                    <span className="text-[11px] text-[#7D8077]">vs last month</span>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#111111]/[0.07] p-4 space-y-1.5">
                  <div className="text-[11px] font-medium text-[#6D7066]">
                    {metrics.secondaryLabel}
                  </div>
                  <div className="font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#111111] tabular-nums leading-none">
                    {metrics.secondaryValue}
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10.5px] font-semibold">
                      {metrics.secondaryDelta}
                    </span>
                    <span className="text-[11px] text-[#7D8077]">vs last month</span>
                  </div>
                </div>
              </div>

              {/* Right Growth Curve Chart Card */}
              <div className="md:col-span-8 rounded-xl bg-white border border-[#111111]/[0.07] p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-[11px] font-medium text-[#6D7066]">
                      {metrics.chartLabel}
                    </div>
                    <div className="font-display text-[26px] sm:text-[30px] font-bold tracking-tight text-[#111111] tabular-nums leading-none">
                      {metrics.chartValue}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#6D7066] pt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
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
                        <stop offset="0%" stopColor="#CF7743" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#CF7743" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Subtle horizontal gridlines */}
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

                    {/* Gradient area fill */}
                    <motion.path
                      key={`area-${activeTab}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      d={metrics.areaPath}
                      fill="url(#aurexonHeroArea)"
                    />

                    {/* Crisp terracotta orange curve */}
                    <motion.path
                      key={`line-${activeTab}`}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      d={metrics.linePath}
                      fill="none"
                      stroke="#CF7743"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data node dots */}
                    {metrics.points.map((pt, i) => (
                      <motion.circle
                        key={`${activeTab}-${i}`}
                        cx={pt.x}
                        cy={pt.y}
                        r={i === metrics.points.length - 1 ? 4.5 : 3.2}
                        fill="#CF7743"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1 + i * 0.06, duration: 0.25 }}
                      />
                    ))}

                    {/* Month labels */}
                    {MONTHS.map((m, i) => (
                      <text
                        key={m}
                        x={10 + i * 96}
                        y="160"
                        textAnchor={i === 0 ? 'start' : i === MONTHS.length - 1 ? 'end' : 'middle'}
                        fill="#7D8077"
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
                <MessageCircle className="h-3.5 w-3.5 text-[#CF7743]" aria-hidden="true" />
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
    </section>
  );
}
