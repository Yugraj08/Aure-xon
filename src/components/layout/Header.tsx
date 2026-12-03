'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { PRIMARY_NAV_LINKS, SERVICE_NAV_LINKS } from '@/data/navigation';

export function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#050506]/85 backdrop-blur-md hairline-b">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="inline-flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary"
          aria-label="Aurexon Technologies Home"
        >
          <BrandMark variant="lockup" size="md" />
        </Link>

        {/* Desktop navigation — all 7 service links remain in SSR DOM for crawlability */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-ledger"
              className="nav-link inline-flex items-center gap-1.5 py-2 text-pearl hover:text-gold-primary transition-colors"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-gold-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="desktop-services-ledger"
              className={`absolute left-0 top-full w-[560px] bg-[#050506]/98 backdrop-blur-xl border border-[#E5C39C]/[0.22] transition-all duration-200 origin-top ${
                servicesOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                  : 'opacity-0 -translate-y-1 pointer-events-none invisible'
              }`}
            >
              <div className="px-5 py-3 hairline-b flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  7 Core Engineering &amp; Growth Pillars
                </span>
                <span className="text-[11px] text-taupe">01 — 07</span>
              </div>
              <ul className="divide-y divide-[#E5C39C]/[0.12]">
                {SERVICE_NAV_LINKS.map((item, idx) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="group flex items-baseline justify-between gap-4 px-5 py-3 hover:bg-[#14110E] transition-colors"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-taupe group-hover:text-gold-primary">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="service-title text-pearl group-hover:text-gold-starlight">
                            {item.label}
                          </div>
                          {item.description ? (
                            <div className="text-[12px] text-stone mt-0.5">{item.description}</div>
                          ) : null}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-taupe group-hover:text-gold-primary transition-colors"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {PRIMARY_NAV_LINKS.filter((link) => link.href !== '/contact').map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-stone hover:text-pearl transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex">
            <span>Get a quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2.5 border border-[#E5C39C]/[0.25] text-pearl hover:border-gold-primary transition-colors"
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
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden bg-[#050506] hairline-t overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary pb-2 hairline-b">
              Services
            </div>
            <ul className="divide-y divide-[#E5C39C]/[0.12]">
              {SERVICE_NAV_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 text-[14px] text-pearl hover:text-gold-primary"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-taupe">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-taupe" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col divide-y divide-[#E5C39C]/[0.12] hairline-t">
            {PRIMARY_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[14px] text-pearl hover:text-gold-primary flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
