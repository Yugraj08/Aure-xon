'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Globe,
  Layers,
  Menu,
  MessageCircle,
  Share2,
  Sparkles,
  TrendingUp,
  X,
  type LucideIcon,
} from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { PRIMARY_NAV_LINKS, SERVICE_NAV_LINKS, type NavLinkItem } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';

const SERVICE_ICON_MAP: Record<ServiceSlug, LucideIcon> = {
  'performance-marketing': TrendingUp,
  'social-media-marketing': Share2,
  'branding-creative': Sparkles,
  'website-development': Globe,
  'whatsapp-bot-for-business': MessageCircle,
  'erp-management': Layers,
  'custom-dashboards': BarChart3,
};

const HEADER_PRIMARY_LINKS: readonly NavLinkItem[] = [
  { label: 'Products', href: '/products' },
  ...PRIMARY_NAV_LINKS,
];

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [previewServiceSlug, setPreviewServiceSlug] = useState<ServiceSlug>('performance-marketing');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isServicesActive = pathname?.startsWith('/services');
  const isElevated = scrolled || mobileOpen;

  // Determine which pill currently holds the gliding background
  const activeRouteHref =
    isServicesActive
      ? '/services'
      : HEADER_PRIMARY_LINKS.find(
          (l) =>
            l.href !== '/contact' &&
            (pathname === l.href || pathname === `${l.href}/` || pathname?.startsWith(`${l.href}/`))
        )?.href ?? null;
  const pillTarget = hoveredHref ?? (servicesOpen ? '/services' : activeRouteHref);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        isElevated
          ? 'bg-canvas/95 backdrop-blur-md border-b border-black/[0.08] shadow-[0_8px_30px_rgba(13,13,15,0.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary/60"
          aria-label="Aurexon Technologies Home"
        >
          <BrandMark variant="lockup" size="md" />
        </Link>

        {/* Desktop floating architectural nav pill with Framer Motion layoutId glide */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-300 ${
            isElevated
              ? 'bg-fold/90 border border-black/[0.07] shadow-[0_1px_2px_rgba(13,13,15,0.04)]'
              : 'bg-transparent border border-transparent shadow-none'
          }`}
        >
          <div
            className="relative"
            onMouseEnter={() => {
              setServicesOpen(true);
              setHoveredHref('/services');
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-ledger"
              className={`relative z-10 nav-link inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-colors duration-200 ${
                pillTarget === '/services'
                  ? 'text-gold-primary font-semibold'
                  : 'text-pearl hover:text-gold-primary'
              }`}
            >
              {pillTarget === '/services' ? (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-canvas shadow-sm border border-black/[0.06]"
                />
              ) : null}
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-gold-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {/* Extraordinary Split Architectural Mega-Menu (GPU-composited, zero-lag) */}
            <AnimatePresence>
              {servicesOpen ? (
                <motion.div
                  id="desktop-services-ledger"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -left-24 xl:-left-16 top-full pt-3.5 w-[760px] max-w-[calc(100vw-3rem)] origin-top z-50 will-change-transform"
                >
                  <div className="rounded-2xl bg-[#FAFBF8] border border-[#111111]/10 shadow-[0_28px_70px_rgba(13,13,15,0.16)] overflow-hidden grid grid-cols-12">
                    {/* Left Zone: Interactive 7-Pillar List with Gliding Highlight */}
                    <div className="col-span-7 p-3.5 flex flex-col justify-between bg-white">
                      <div className="px-2.5 pb-2.5 mb-1.5 border-b border-[#111111]/[0.07] flex items-center justify-between">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#DB5801]">
                          Engineering &amp; Growth Stack
                        </span>
                        <span className="font-mono text-[10.5px] text-[#767680]">01 — 07</span>
                      </div>

                      <ul className="space-y-0.5">
                        {SERVICES.map((service) => {
                          const active =
                            pathname === service.href || pathname === `${service.href}/`;
                          const isPreviewed = previewServiceSlug === service.slug;
                          const Icon = SERVICE_ICON_MAP[service.slug];

                          return (
                            <li key={service.slug}>
                              <Link
                                href={service.href}
                                onMouseEnter={() => setPreviewServiceSlug(service.slug)}
                                onFocus={() => setPreviewServiceSlug(service.slug)}
                                onClick={() => setServicesOpen(false)}
                                className="group relative flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors duration-150"
                              >
                                {isPreviewed ? (
                                  <motion.span
                                    layoutId="service-menu-highlight"
                                    transition={{
                                      type: 'spring',
                                      stiffness: 520,
                                      damping: 36,
                                      mass: 0.8,
                                    }}
                                    className="absolute inset-0 rounded-xl bg-[#E2E4DB]/70 border border-[#111111]/[0.06] will-change-transform"
                                  />
                                ) : null}

                                <div className="relative z-10 flex items-center gap-3 min-w-0">
                                  <span
                                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                                      isPreviewed || active
                                        ? 'bg-[#111111] text-white border-[#111111] shadow-sm'
                                        : 'bg-[#F7F6F4] text-[#4B4B53] border-[#111111]/[0.07]'
                                    }`}
                                  >
                                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                  </span>

                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`font-mono text-[10px] ${
                                          isPreviewed ? 'text-[#DB5801]' : 'text-[#767680]'
                                        }`}
                                      >
                                        {service.index}
                                      </span>
                                      <span
                                        className={`text-[13px] font-semibold truncate transition-colors ${
                                          isPreviewed || active
                                            ? 'text-[#111111]'
                                            : 'text-[#2C2C32]'
                                        }`}
                                      >
                                        {service.name}
                                      </span>
                                    </div>
                                    <p className="!text-[11.5px] !leading-tight text-[#666960] truncate mt-0.5">
                                      {service.shortTitle} · {service.outcomes[0]?.label}:{' '}
                                      {service.outcomes[0]?.value}
                                    </p>
                                  </div>
                                </div>

                                <ArrowUpRight
                                  className={`relative z-10 h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                                    isPreviewed
                                      ? 'text-[#DB5801] opacity-100 translate-x-0'
                                      : 'text-[#767680] opacity-0 -translate-x-1'
                                  }`}
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Right Zone: Live Dark Architectural Spotlight Card */}
                    {(() => {
                      const activeService =
                        SERVICES.find((s) => s.slug === previewServiceSlug) ?? SERVICES[0];
                      const ActiveIcon = SERVICE_ICON_MAP[activeService.slug];
                      return (
                        <div className="col-span-5 relative bg-[#111111] text-white p-5 flex flex-col justify-between overflow-hidden">
                          {/* Pure radial gradient accent & micro grid (no expensive GPU blur filter) */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                'radial-gradient(circle at 92% 8%, rgba(219, 88, 1, 0.24), transparent 58%)',
                            }}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-[0.07]"
                            style={{
                              backgroundImage:
                                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />

                          <motion.div
                            key={activeService.slug}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                            className="relative z-10 space-y-4 will-change-transform"
                          >
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#CF7743] leading-snug">
                                  {activeService.eyebrow}
                                </span>
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.08] border border-white/[0.10] text-[#CF7743]">
                                  <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                              </div>

                              <div className="space-y-1.5">
                                <div className="font-display text-[17px] font-bold leading-snug text-white">
                                  {activeService.name}
                                </div>
                                <p className="!text-[12px] !leading-relaxed text-white/70 line-clamp-2">
                                  {activeService.headline}
                                </p>
                              </div>

                              {/* Live Outcome Metrics Strip */}
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                {activeService.outcomes.slice(0, 2).map((metric) => (
                                  <div
                                    key={metric.label}
                                    className="rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-2"
                                  >
                                    <div className="text-[9.5px] uppercase tracking-[0.08em] leading-[1.25] text-white/55">
                                      {metric.label}
                                    </div>
                                    <div className="font-display text-[13.5px] font-bold text-[#F59E6C] mt-0.5 tabular-nums">
                                      {metric.value}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Core Deliverables Preview */}
                              <ul className="space-y-1.5 pt-1 border-t border-white/[0.09]">
                                {activeService.deliverables.slice(0, 3).map((item) => (
                                  <li
                                    key={item.title}
                                    className="flex items-center gap-2 text-[11.5px] text-white/80"
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#DB5801] shrink-0" />
                                    <span className="truncate">{item.title}</span>
                                  </li>
                                ))}
                              </ul>
                          </motion.div>

                          {/* Bottom Unified Scope CTA inside Dark Spotlight */}
                          <div className="relative z-10 pt-4 mt-4 border-t border-white/[0.10] flex items-center justify-between gap-2">
                            <Link
                              href={activeService.href}
                              onClick={() => setServicesOpen(false)}
                              className="text-[11.5px] font-semibold text-white hover:text-[#CF7743] inline-flex items-center gap-1 transition-colors"
                            >
                              <span>Explore pillar</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>

                            <Link
                              href="/contact"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#DB5801] hover:bg-[#EA6A15] text-white px-3 py-1.5 text-[11px] font-semibold transition-colors shadow-[0_4px_14px_rgba(219,88,1,0.35)]"
                            >
                              <span>Scope build</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {HEADER_PRIMARY_LINKS.filter((link) => link.href !== '/contact').map((link) => {
            const isSelected = pillTarget === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                className={`relative z-10 nav-link px-4 py-1.5 rounded-full transition-colors duration-200 ${
                  isSelected ? 'text-gold-primary font-semibold' : 'text-stone hover:text-pearl'
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-canvas shadow-sm border border-black/[0.06]"
                  />
                ) : null}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact" variant="primary" size="sm" className="hidden sm:inline-flex">
            <span>Get a quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-md border border-black/[0.12] bg-fold/70 text-pearl hover:border-gold-primary hover:text-gold-primary transition-colors"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-canvas border-t border-black/[0.08] overflow-hidden"
          >
            <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary pb-2.5 border-b border-black/[0.08]">
                  Services
                </div>
                <ul className="divide-y divide-black/[0.06]">
                  {SERVICE_NAV_LINKS.map((item, idx) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-3 text-[14px] text-pearl hover:text-gold-primary transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[11px] text-gold-primary">0{idx + 1}</span>
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-taupe" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col divide-y divide-black/[0.06] border-t border-black/[0.08]">
                {HEADER_PRIMARY_LINKS.map((link) => {
                  const active =
                    pathname === link.href ||
                    pathname === `${link.href}/` ||
                    (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-3 text-[14px] font-medium flex items-center justify-between transition-colors ${
                        active ? 'text-gold-primary' : 'text-pearl hover:text-gold-primary'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
