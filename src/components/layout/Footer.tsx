import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import {
  FOOTER_INSIGHT_LINKS,
  PRIMARY_NAV_LINKS,
  SERVICE_NAV_LINKS,
  SITE_CONFIG,
} from '@/data/navigation';

export function Footer() {
  return (
    <footer className="bg-fold/70 border-t border-black/[0.08] mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Brand Summary & Direct Contact Card */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandMark variant="lockup" size="md" />
            </Link>

            <p className="max-w-sm text-[14px] text-stone leading-relaxed">
              End-to-end growth engineering, bespoke websites, WhatsApp Business API bots, ERP
              systems, and executive KPI dashboards built under one accountable roof.
            </p>

            <div className="rounded-xl bg-canvas border border-black/[0.08] p-4 space-y-3 shadow-[0_2px_10px_rgba(13,13,15,0.03)]">
              <div className="flex items-start gap-2.5 text-[13px] text-stone">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold-primary" aria-hidden="true" />
                <span>{SITE_CONFIG.headquarters}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px]">
                <Mail className="h-4 w-4 shrink-0 text-gold-primary" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-pearl hover:text-gold-primary transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary pb-3 border-b border-black/[0.08]">
                Capabilities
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
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary pb-3 border-b border-black/[0.08]">
                Insights
              </h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_INSIGHT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group nav-link text-stone hover:text-pearl transition-colors leading-snug inline-flex items-start gap-1.5"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-3 w-3 mt-1 shrink-0 text-gold-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary pb-3 border-b border-black/[0.08]">
                Company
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
                      className="group nav-link text-stone hover:text-pearl transition-colors inline-flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                      {item.href === '/contact' ? (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-gold-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Action Strip */}
        <div className="pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-taupe">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-pearl">
              © {new Date().getFullYear()} {SITE_CONFIG.legalName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tracking-[0.14em] uppercase text-[11px]">{SITE_CONFIG.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <span>Vadodara · India &amp; Global Delivery</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-canvas border border-black/[0.1] px-3.5 py-1.5 text-[12px] font-semibold text-gold-primary hover:bg-elevated hover:border-gold-primary/40 transition-colors"
            >
              <span>Start an Audit</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
