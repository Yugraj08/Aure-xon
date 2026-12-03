import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { LiveClocks } from '@/components/ui/LiveClocks';
import {
  FOOTER_INSIGHT_LINKS,
  PRIMARY_NAV_LINKS,
  SERVICE_NAV_LINKS,
  SITE_CONFIG,
} from '@/data/navigation';

export function Footer() {
  return (
    <footer className="bg-[#050506] hairline-t mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandMark variant="lockup" size="md" />
            </Link>
            <p className="max-w-sm">
              End-to-end growth engineering, bespoke websites, WhatsApp Business API bots, ERP
              systems, and executive KPI dashboards built under one accountable roof.
            </p>
            <div className="pt-2 space-y-1.5 text-[13px] text-stone">
              <div>
                <span className="text-taupe uppercase tracking-[0.12em] text-[11px] mr-2">HQ</span>
                <span>{SITE_CONFIG.headquarters}</span>
              </div>
              <div>
                <span className="text-taupe uppercase tracking-[0.12em] text-[11px] mr-2">Desk</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-pearl hover:text-gold-primary transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-gold-primary pb-3 hairline-b">
                Capabilities (01–07)
              </h3>
              <ul className="mt-4 space-y-2.5">
                {SERVICE_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link text-stone hover:text-pearl transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-gold-primary pb-3 hairline-b">
                Insights
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_INSIGHT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link text-stone hover:text-pearl transition-colors leading-snug block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-gold-primary pb-3 hairline-b">
                Architecture
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/" className="nav-link text-stone hover:text-pearl transition-colors">
                    Overview
                  </Link>
                </li>
                {PRIMARY_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link text-stone hover:text-pearl transition-colors inline-flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                      {item.href === '/contact' ? (
                        <ArrowUpRight className="h-3 w-3 text-gold-primary" aria-hidden="true" />
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Multi-Timezone Global Hubs */}
        <LiveClocks />

        {/* Copyright Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-taupe">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. {SITE_CONFIG.tagline}.
          </div>
          <div className="flex items-center gap-6">
            <span>Vadodara · India &amp; Global Delivery</span>
            <Link href="/contact" className="text-gold-primary hover:text-gold-starlight">
              Start an Audit →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
