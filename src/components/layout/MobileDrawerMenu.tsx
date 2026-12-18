'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Home,
  Layers,
  MessageCircle,
  MessageSquarePlus,
  Minus,
  Plus,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { OPEN_ROLES } from '@/data/company';
import { SERVICES, type ServiceSlug } from '@/data/services';

interface MobileDrawerMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string | null;
}

const SERVICE_ICON_MAP: Record<ServiceSlug, LucideIcon> = {
  'performance-marketing': TrendingUp,
  'social-media-marketing': Share2,
  'branding-creative': Sparkles,
  'website-development': Globe,
  'whatsapp-bot-for-business': MessageCircle,
  'erp-management': Layers,
  'custom-dashboards': BarChart3,
};

function isRouteMatch(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === '/') return pathname === '/' || pathname === '';
  return pathname === href || pathname === `${href}/` || pathname.startsWith(`${href}/`);
}

export function MobileDrawerMenu({ open, onClose, pathname }: MobileDrawerMenuProps) {
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(true);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const isServicesActive = pathname?.startsWith('/services') ?? false;
  const topLinks: readonly {
    label: string;
    href: string;
    icon: LucideIcon;
    hasDot?: boolean;
  }[] = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Products', href: '/products', icon: Compass, hasDot: true },
    { label: 'Case Studies', href: '/case-studies', icon: Briefcase },
  ];

  const bottomLinks: readonly {
    label: string;
    href: string;
    icon: LucideIcon;
    badgeCount?: number;
  }[] = [
    { label: 'Insights', href: '/blog', icon: BookOpen },
    { label: 'About', href: '/about', icon: Building2 },
    { label: 'Careers', href: '/careers', icon: Users, badgeCount: OPEN_ROLES.length },
  ];

  return (
    <AnimatePresence onExitComplete={() => setRailCollapsed(false)}>
      {open ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="lg:hidden fixed inset-0 z-50"
        >
          {/* Dimmed backdrop */}
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#111111]/30 backdrop-blur-[2px]"
          />

          {/* Floating Rounded Menu Container (Expanded <-> Collapsed Icon Rail) */}
          <motion.aside
            initial={{ x: -32, opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              width: railCollapsed ? 72 : 292,
            }}
            exit={{ x: -32, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="fixed top-2.5 bottom-2.5 left-2.5 max-w-[calc(100vw-32px)] rounded-[28px] bg-[#F5F5EE]/[0.98] backdrop-blur-2xl border border-[#111111]/[0.09] shadow-[0_24px_64px_rgba(17,17,17,0.20)] flex flex-col"
          >
            {/* Semicircular Right Edge Collapse / Expand Toggle Handle */}
            <button
              type="button"
              onClick={() => setRailCollapsed((prev) => !prev)}
              aria-label={railCollapsed ? 'Expand navigation menu' : 'Collapse navigation menu'}
              className="absolute top-1/2 -right-3 -translate-y-1/2 z-20 h-10 w-6 rounded-r-full bg-[#FAFBF8] border border-l-0 border-[#111111]/[0.10] shadow-[4px_0_12px_rgba(17,17,17,0.08)] flex items-center justify-center text-[#111111] hover:text-[#DB5801] touch-manipulation active:scale-95 transition-colors"
            >
              {railCollapsed ? (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <div className="flex flex-col flex-1 min-h-0 overflow-hidden rounded-[28px]">
              {/* Menu Top Header */}
              <div
                className={`shrink-0 pt-5 pb-3.5 border-b border-black/[0.07] flex items-center ${
                  railCollapsed ? 'justify-center px-2' : 'justify-between px-4'
                }`}
              >
                <Link
                  href="/"
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 min-w-0 focus:outline-none"
                >
                  <BrandMark variant="mark" size="sm" />
                  {!railCollapsed ? (
                    <span className="font-display text-[17px] font-bold tracking-tight text-[#111111] whitespace-nowrap">
                      Menu
                    </span>
                  ) : null}
                </Link>

                {!railCollapsed ? (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="h-8 w-8 rounded-full bg-white/85 border border-black/[0.08] flex items-center justify-center text-[#454840] hover:text-[#DB5801] hover:border-[#DB5801]/35 touch-manipulation active:scale-95 transition-all"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              {/* Scrollable Nav Items & Services Tree */}
              <nav
                aria-label="Mobile menu items"
                className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar px-3 py-3 space-y-1.5"
              >
              {/* Primary Top Items */}
              {topLinks.map((item) => {
                const Icon = item.icon;
                const active = isRouteMatch(pathname, item.href);

                if (railCollapsed) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      aria-label={item.label}
                      title={item.label}
                      className={`relative mx-auto h-11 w-11 rounded-full flex items-center justify-center touch-manipulation active:scale-95 transition-all ${
                        active
                          ? 'bg-white text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.10)] border border-black/[0.05]'
                          : 'text-[#454840] hover:bg-white/75 hover:text-[#111111]'
                      }`}
                    >
                      <span className="relative">
                        <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                        {item.hasDot ? (
                          <span
                            className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#DB5801] ring-2 ring-[#F5F5EE]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between gap-3 rounded-full px-3.5 py-2.5 text-[14px] font-medium touch-manipulation active:scale-[0.985] transition-all ${
                      active
                        ? 'bg-[#111111] text-white shadow-[0_8px_20px_rgba(17,17,17,0.16)]'
                        : 'text-[#111111] hover:bg-white/75'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="relative shrink-0">
                        <Icon
                          className={`h-[18px] w-[18px] ${active ? 'text-white' : 'text-[#454840]'}`}
                          aria-hidden="true"
                        />
                        {item.hasDot ? (
                          <span
                            className={`absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#DB5801] ring-2 ${
                              active ? 'ring-[#111111]' : 'ring-[#F5F5EE]'
                            }`}
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                  </Link>
                );
              })}

              {/* Expandable Services Tree (Threads-inspired parent pill + vertical line & dot) */}
              <div className="pt-1">
                {railCollapsed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      aria-expanded={servicesExpanded}
                      aria-label="Toggle Services submenu"
                      title="Services"
                      className={`mx-auto h-11 w-11 rounded-full flex items-center justify-center touch-manipulation active:scale-95 transition-all ${
                        servicesExpanded || isServicesActive
                          ? 'bg-white text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.10)] border border-black/[0.05]'
                          : 'text-[#454840] hover:bg-white/75 hover:text-[#111111]'
                      }`}
                    >
                      <Layers className="h-[19px] w-[19px]" aria-hidden="true" />
                    </button>

                    {servicesExpanded ? (
                      <div
                        aria-hidden="true"
                        className="mx-auto my-2.5 relative h-12 w-[1.5px] rounded-full bg-[#111111]/25"
                      >
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#111111]" />
                      </div>
                    ) : null}
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      aria-expanded={servicesExpanded}
                      className={`w-full flex items-center justify-between gap-3 rounded-full px-3.5 py-2.5 text-[14px] font-medium touch-manipulation active:scale-[0.985] transition-all ${
                        servicesExpanded || isServicesActive
                          ? 'bg-[#111111] text-white shadow-[0_8px_20px_rgba(17,17,17,0.16)]'
                          : 'text-[#111111] hover:bg-white/75'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Layers
                          className={`h-[18px] w-[18px] ${
                            servicesExpanded || isServicesActive ? 'text-white' : 'text-[#454840]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>Services</span>
                      </span>
                      {servicesExpanded ? (
                        <Minus className="h-4 w-4 text-white/80" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 text-[#454840]" aria-hidden="true" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {servicesExpanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="relative ml-5 pl-4 py-2 space-y-1">
                            {/* Vertical hairline connector with centered dot */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-0 top-2.5 bottom-2.5 w-[1.5px] rounded-full bg-[#111111]/20"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-[-2.25px] top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#111111]"
                            />

                            {SERVICES.map((service) => {
                              const ServiceIcon = SERVICE_ICON_MAP[service.slug];
                              const activeSub = isRouteMatch(pathname, service.href);
                              return (
                                <Link
                                  key={service.slug}
                                  href={service.href}
                                  onClick={onClose}
                                  className={`flex items-center gap-2.5 rounded-full px-3 py-2 text-[13px] touch-manipulation active:scale-[0.985] transition-all ${
                                    activeSub
                                      ? 'bg-white text-[#111111] font-semibold shadow-[0_4px_14px_rgba(17,17,17,0.08)] border border-black/[0.04]'
                                      : 'text-[#454840] font-medium hover:bg-white/85 hover:text-[#111111]'
                                  }`}
                                >
                                  <ServiceIcon
                                    className={`h-[15px] w-[15px] shrink-0 ${
                                      activeSub ? 'text-[#DB5801]' : 'text-[#454840]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{service.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </>
                )}
              </div>

              {/* Lower Primary Routes */}
              <div className="pt-1 space-y-1.5">
                {bottomLinks.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteMatch(pathname, item.href);

                  if (railCollapsed) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        aria-label={item.label}
                        title={item.label}
                        className={`relative mx-auto h-11 w-11 rounded-full flex items-center justify-center touch-manipulation active:scale-95 transition-all ${
                          active
                            ? 'bg-white text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.10)] border border-black/[0.05]'
                            : 'text-[#454840] hover:bg-white/75 hover:text-[#111111]'
                        }`}
                      >
                        <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                      </Link>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between gap-3 rounded-full px-3.5 py-2.5 text-[14px] font-medium touch-manipulation active:scale-[0.985] transition-all ${
                        active
                          ? 'bg-[#111111] text-white shadow-[0_8px_20px_rgba(17,17,17,0.16)]'
                          : 'text-[#111111] hover:bg-white/75'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 ${
                            active ? 'text-white' : 'text-[#454840]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badgeCount !== undefined ? (
                        <span
                          className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10.5px] font-semibold tabular-nums ${
                            active ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white'
                          }`}
                        >
                          {item.badgeCount}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </nav>

              <div className="shrink-0 p-3 border-t border-black/[0.07]">
                {railCollapsed ? (
                  <Link
                    href="/contact"
                    onClick={onClose}
                    aria-label="Contact Us"
                    title="Contact Us"
                    className="mx-auto h-11 w-11 rounded-full bg-gradient-to-br from-[#DB5801] to-[#EA6A15] text-white shadow-[0_6px_18px_rgba(219,88,1,0.28)] flex items-center justify-center touch-manipulation active:scale-95 transition-transform"
                  >
                    <MessageSquarePlus className="h-[19px] w-[19px]" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="btn-primary !w-full !rounded-full justify-between !px-5 !py-3 touch-manipulation active:scale-[0.98]"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
