'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';

interface ProductModulePreview {
  id: string;
  name: string;
  category: string;
  status: string;
  readiness: number;
  headline: string;
  description: string;
  icon: LucideIcon;
  pipeline: readonly string[];
  metrics: readonly { label: string; value: string }[];
  capabilities: readonly string[];
}

const PRODUCT_MODULES: readonly ProductModulePreview[] = [
  {
    id: 'pulse-bi',
    name: 'Aurexon Pulse BI',
    category: 'Executive Telemetry',
    status: 'Verification · Q1 Beta',
    readiness: 92,
    headline: 'Live ROAS, WhatsApp SLA & ERP cashflow in one executive view.',
    description:
      'Unifies Meta Ads, Google Ads, CRM stages, and ERP net revenue so founders make margin decisions daily instead of waiting for Monday spreadsheets.',
    icon: Activity,
    pipeline: ['Ad Spend API', 'Attribution Engine', 'ERP Net Revenue', 'Live Portal'],
    metrics: [
      { label: 'Sync Cadence', value: '15 min' },
      { label: 'Connected Sources', value: 'Ads + ERP' },
      { label: 'Access Control', value: 'Scoped RBAC' },
    ],
    capabilities: [
      'Blended ROAS & contribution margin ledger',
      'Automated WhatsApp & email anomaly alerts',
      'Department-scoped financial & sales views',
    ],
  },
  {
    id: 'flow-api',
    name: 'Aurexon Flow API',
    category: 'WhatsApp Automation',
    status: 'Verification · Early Access',
    readiness: 88,
    headline: 'Official Cloud API qualification, booking & cart recovery engine.',
    description:
      'Turns Click-to-WhatsApp ads and checkout drop-offs into sub-3-second interactive conversations synced directly into your CRM or ERP.',
    icon: MessageCircle,
    pipeline: ['Click-to-WhatsApp', 'AI Intent Router', 'Slot / Cart Flow', 'CRM Webhook'],
    metrics: [
      { label: 'First Reply', value: '< 3 sec' },
      { label: 'Cart Recovery', value: '18% – 27%' },
      { label: 'Compliance', value: 'Meta Cloud API' },
    ],
    capabilities: [
      'Interactive button & list qualification trees',
      'Shopify & WooCommerce abandoned cart nudges',
      'Instant human-agent handoff with transcript',
    ],
  },
  {
    id: 'core-sync',
    name: 'Aurexon Core Sync',
    category: 'Web-to-ERP Bridge',
    status: 'Internal Production',
    readiness: 84,
    headline: 'Zero-manual-entry order, inventory & GST invoice synchronization.',
    description:
      'Eliminates copy-paste reconciliation by streaming website enquiries, storefront orders, and stock updates between your frontend and ERP.',
    icon: Layers,
    pipeline: ['Web / Storefront', 'Payload Validator', 'Queue Retry', 'ERP Ledger'],
    metrics: [
      { label: 'Sync Latency', value: '420 ms' },
      { label: 'Manual Ops Saved', value: '18+ hrs/wk' },
      { label: 'Reliability', value: '99.9% SLA' },
    ],
    capabilities: [
      'Bidirectional multi-warehouse stock sync',
      'Automated quote & GST invoice generation',
      'Dead-letter retry & webhook audit logs',
    ],
  },
];

export function ProductsShowcase() {
  const [activeId, setActiveId] = useState<string>(PRODUCT_MODULES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const activeModule =
    PRODUCT_MODULES.find((mod) => mod.id === activeId) ?? PRODUCT_MODULES[0];
  const ActiveIcon = activeModule.icon;
  const pillTarget = hoveredId ?? activeId;

  useGsapContext(sectionRef, () => {
    const scope = sectionRef.current;
    if (!scope) return;

    const frame = scope.querySelector('[data-product-frame]');
    if (frame) {
      gsap.from(frame, {
        y: 26,
        opacity: 0,
        duration: 0.75,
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
    <div ref={sectionRef} className="space-y-8">
      {/* Top Bar: Interactive Module Switcher + Status (scrollable horizontal chips on mobile) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Preview Aurexon software modules"
          onMouseLeave={() => setHoveredId(null)}
          className="inline-flex flex-nowrap overflow-x-auto no-scrollbar snap-x snap-mandatory items-center gap-1 rounded-full bg-[#E2E4DB]/75 border border-[#111111]/[0.07] p-1 max-w-full"
        >
          {PRODUCT_MODULES.map((mod) => {
            const isHighlighted = pillTarget === mod.id;
            const isSelected = activeId === mod.id;
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setHoveredId(mod.id)}
                onFocus={() => setHoveredId(mod.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setActiveId(mod.id)}
                className={`relative z-10 snap-start inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[12.5px] touch-manipulation active:scale-95 transition-all duration-200 whitespace-nowrap focus:outline-none ${
                  isHighlighted
                    ? 'text-gold-primary font-semibold'
                    : 'text-stone hover:text-pearl font-medium'
                }`}
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId="products-module-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm border border-[#111111]/[0.06]"
                  />
                ) : null}
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{mod.name}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF4EC] border border-[#DB5801]/25 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#DB5801]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DB5801] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DB5801]" />
          </span>
          <span>Coming Soon · Product Suite</span>
        </div>
      </div>

      {/* Interactive Product Studio Frame */}
      <div
        data-product-frame
        className="rounded-2xl bg-white/95 border border-[#111111]/[0.10] shadow-[0_22px_60px_rgba(17,17,17,0.07)] overflow-hidden"
      >
        {/* Window Top Bar */}
        <div className="px-5 py-3 bg-[#F3F3EC] border-b border-[#111111]/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D1D2CC]" />
            <span className="ml-2 font-mono text-[11px] text-taupe">
              studio.aurexon.tech / {activeModule.id}
            </span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DB5801]">
            {activeModule.status}
          </span>
        </div>

        {/* Module Content */}
        <div className="p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Left 7 cols: Identity, Description, Pipeline & CTA */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF4EC] border border-[#DB5801]/25 text-[#DB5801]">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                      {activeModule.category}
                    </div>
                    <div className="font-display text-[18px] font-bold text-[#111111]">
                      {activeModule.name}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="!text-[clamp(24px,2.5vw,32px)] !leading-[1.16] !text-[#111111]">
                    {activeModule.headline}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#454840]">
                    {activeModule.description}
                  </p>
                </div>

                {/* Live Architecture Flow Strip */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-taupe">
                    System Data Pipeline
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeModule.pipeline.map((node, i) => (
                      <div key={node} className="inline-flex items-center gap-2">
                        <span className="rounded-lg bg-[#F3F3EC] border border-[#111111]/[0.08] px-3 py-1.5 text-[12px] font-semibold text-[#111111]">
                          {node}
                        </span>
                        {i < activeModule.pipeline.length - 1 ? (
                          <ArrowRight className="h-3.5 w-3.5 text-[#DB5801]" aria-hidden="true" />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#DB5801] text-white px-6 py-3 text-[13px] font-semibold transition-colors duration-200"
                  >
                    <span>Request Early Access</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#capabilities"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F3F3EC] hover:bg-[#E2E4DB] border border-[#111111]/[0.10] text-[#111111] px-5 py-3 text-[13px] font-semibold transition-colors duration-200"
                  >
                    <span>Explore Custom Builds</span>
                  </Link>
                </div>
              </div>

              {/* Right 5 cols: Readiness Meter, Metrics & Capabilities */}
              <div className="lg:col-span-5 rounded-2xl bg-[#F3F3EC]/85 border border-[#111111]/[0.08] p-6 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]">
                    <span className="text-taupe">Production Readiness</span>
                    <span className="text-[#DB5801] font-semibold">{activeModule.readiness}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#111111]/[0.08] overflow-hidden">
                    <motion.div
                      key={`bar-${activeModule.id}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${activeModule.readiness}%` }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[#DB5801]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[#111111]/[0.08]">
                  {activeModule.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl bg-white border border-[#111111]/[0.07] p-3 space-y-1"
                    >
                      <div className="text-[9.5px] uppercase tracking-[0.08em] text-taupe leading-tight">
                        {metric.label}
                      </div>
                      <div className="font-display text-[14px] font-bold text-[#111111] tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#111111]/[0.08]">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-taupe">
                    Included Capabilities
                  </div>
                  <ul className="space-y-2">
                    {activeModule.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-[#454840]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 mt-0.5 shrink-0 text-[#DB5801]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
