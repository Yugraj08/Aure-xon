'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { PRIMARY_NAV_LINKS, SERVICE_NAV_LINKS, type NavLinkItem } from '@/data/navigation';

const HEADER_PRIMARY_LINKS: readonly NavLinkItem[] = [
  { label: 'Products', href: '/products' },
  ...PRIMARY_NAV_LINKS,
];

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isElevated
          ? 'bg-canvas/90 backdrop-blur-xl border-b border-black/[0.08] shadow-[0_8px_30px_rgba(13,13,15,0.06)]'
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

            {/* Elevated 2-column services mega-menu */}
            <AnimatePresence>
              {servicesOpen ? (
                <motion.div
                  id="desktop-services-ledger"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full pt-3 w-[640px] origin-top"
                >
                  <div className="rounded-xl bg-canvas border border-black/[0.09] shadow-[0_24px_60px_rgba(13,13,15,0.12)] overflow-hidden">
                    <div className="px-5 py-3 bg-fold/70 border-b border-black/[0.07] flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary">
                        7 Core Engineering &amp; Growth Pillars
                      </span>
                      <span className="font-mono text-[11px] text-taupe">01 — 07</span>
                    </div>

                    <ul className="grid grid-cols-2 gap-1 p-2.5">
                      {SERVICE_NAV_LINKS.map((item, idx) => {
                        const active = pathname === item.href || pathname === `${item.href}/`;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setServicesOpen(false)}
                              className={`group flex items-start justify-between gap-3 p-3 rounded-lg transition-colors ${
                                active ? 'bg-elevated' : 'hover:bg-elevated/80'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 font-mono text-[11px] px-1.5 py-0.5 rounded ${
                                    active
                                      ? 'bg-gold-primary text-white'
                                      : 'bg-fold text-taupe group-hover:bg-gold-primary/15 group-hover:text-gold-primary'
                                  } transition-colors`}
                                >
                                  0{idx + 1}
                                </span>
                                <div>
                                  <div className="service-title text-pearl group-hover:text-gold-primary transition-colors">
                                    {item.label}
                                  </div>
                                  {item.description ? (
                                    <div className="text-[12px] text-stone mt-0.5 line-clamp-2 leading-snug">
                                      {item.description}
                                    </div>
                                  ) : null}
                                </div>
                              </div>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 mt-1 shrink-0 text-taupe opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gold-primary transition-all"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="px-5 py-3 bg-fold/60 border-t border-black/[0.07] flex items-center justify-between">
                      <span className="text-[12px] text-stone">
                        Need multiple pillars connected under one roadmap?
                      </span>
                      <Link
                        href="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="text-[12px] font-semibold text-gold-primary hover:text-gold-starlight inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Scope a custom build</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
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
