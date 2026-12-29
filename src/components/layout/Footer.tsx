import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import {
  FOOTER_INSIGHT_LINKS,
  PRIMARY_NAV_LINKS,
  SERVICE_NAV_LINKS,
  SITE_CONFIG,
  type NavLinkItem,
} from '@/data/navigation';

function FooterColumnHeading({ title }: { title: string }) {
  return (
    <div className="flex pb-3 border-b border-black/[0.08]">
      <div className="group relative inline-flex items-center cursor-default">
        <span className="inline-block origin-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-primary transition-[color,transform] duration-300 ease-out group-hover:text-pearl group-hover:scale-[1.06]">
          {title}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 -bottom-[13px] h-[1.5px] origin-left scale-x-0 bg-gold-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
      </div>
    </div>
  );
}

function FooterNavLink({ item }: { item: NavLinkItem }) {
  return (
    <li>
      <Link
        href={item.href}
        className="group nav-link text-stone hover:text-pearl transition-colors duration-200 leading-snug inline-flex items-start gap-1.5"
      >
        <span>{item.label}</span>
        <ArrowUpRight
          className="h-3 w-3 mt-1 shrink-0 text-gold-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

const COMPANY_LINKS: readonly NavLinkItem[] = [
  { label: 'Overview', href: '/' },
  ...PRIMARY_NAV_LINKS,
];

export function Footer() {
  return (
    <footer className="bg-fold border-t border-black/[0.08] pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-12 items-start">
          {/* Brand Summary & Clean Architectural Contact Rows */}
          <div className="lg:col-span-5 lg:pr-8 space-y-5">
            <Link href="/" className="inline-block">
              <BrandMark variant="lockup" size="md" />
            </Link>

            <p className="max-w-md text-[14px] text-stone leading-relaxed">
              Custom software, backend APIs, ERP and CRM systems, AI workflow automation, and
              business dashboards engineered in Vadodara, supported by digital growth services.
            </p>

            <div className="pt-5 border-t border-black/[0.08] space-y-2.5 text-[13px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold-primary" aria-hidden="true" />
                <span className="font-medium text-pearl leading-snug">
                  {SITE_CONFIG.headquarters}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-gold-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-pearl hover:text-gold-primary transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.formEmail}`}
                    className="font-medium text-pearl hover:text-gold-primary transition-colors"
                  >
                    {SITE_CONFIG.formEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-primary" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-pearl hover:text-gold-primary transition-colors"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            <div>
              <FooterColumnHeading title="Capabilities" />
              <ul className="mt-4 space-y-2.5">
                {SERVICE_NAV_LINKS.map((item) => (
                  <FooterNavLink key={item.href} item={item} />
                ))}
              </ul>
            </div>

            <div>
              <FooterColumnHeading title="Insights" />
              <ul className="mt-4 space-y-2.5">
                {FOOTER_INSIGHT_LINKS.map((item) => (
                  <FooterNavLink key={item.href} item={item} />
                ))}
              </ul>
            </div>

            <div>
              <FooterColumnHeading title="Company" />
              <ul className="mt-4 space-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <FooterNavLink key={item.href} item={item} />
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-taupe">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-3">
            <span className="font-medium text-pearl">
              © {new Date().getFullYear()} {SITE_CONFIG.legalName}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="tracking-[0.14em] uppercase text-[11px]">{SITE_CONFIG.tagline}</span>
          </div>
          <div>
            <span>Vadodara · India &amp; Global Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
