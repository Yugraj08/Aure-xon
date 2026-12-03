import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { QuoteForm } from '@/components/sections/QuoteForm';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Get a Quote & System Audit | Aurexon Technologies',
  description:
    'Request a scoped quote and 72-hour technical audit for Meta and Google Ads, custom websites, WhatsApp Business API bots, ERP, or KPI dashboards.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/contact/`,
    title: 'Get a Quote & System Audit | Aurexon Technologies',
    description:
      'Scope your performance marketing, custom website, WhatsApp API automation, ERP management, or KPI dashboard deployment.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Contact Aurexon Technologies',
      },
    ],
  },
};

const BREADCRUMB_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_CONFIG.siteUrl}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Get a quote',
      item: `${SITE_CONFIG.siteUrl}/contact/`,
    },
  ],
};

function QuoteFormFallback() {
  return (
    <div className="py-12 hairline-y text-[14px] text-stone">
      Loading interactive capability selector...
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />

      <section className="relative bg-[#050506] hairline-b">
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-20 space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-taupe">
            <Link href="/" className="hover:text-pearl transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-primary">Get a quote</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-primary">
              <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
              <span>Project Scoping &amp; Audit</span>
            </div>
            <h1>Scope your unified growth, web &amp; automation build.</h1>
            <p className="max-w-2xl text-pearl/85">
              Select one or multiple capabilities below. We audit your current acquisition funnel,
              site speed, and operational workflow—and return an actionable quote within 72 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left architectural details column */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="divide-y divide-[#E5C39C]/[0.14] hairline-y">
              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Response SLA
                </div>
                <div className="font-display text-[20px] font-bold text-pearl">
                  72-Hour Technical Scope
                </div>
                <p className="text-[13px]">
                  Every quote includes architecture recommendations, timeline sprints, and clear
                  deliverables.
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Direct Desk
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="block text-[15px] font-medium text-pearl hover:text-gold-primary transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] text-stone hover:text-gold-primary transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                  Headquarters
                </div>
                <div className="text-[15px] font-medium text-pearl">{SITE_CONFIG.headquarters}</div>
                <p className="text-[13px]">
                  Serving B2B &amp; D2C founders across India, UAE, UK, and North America.
                </p>
              </div>
            </div>
          </aside>

          {/* Right interactive quote form */}
          <div className="lg:col-span-8">
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
