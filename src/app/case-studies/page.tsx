import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { JsonLd } from '@/components/ui/JsonLd';
import { CASE_STUDIES } from '@/data/caseStudies';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug } from '@/data/services';

export const metadata: Metadata = {
  title: 'Case Studies & Transformation Blueprints | Aurexon',
  description:
    'Explore measurable B2B and D2C growth, sub-2-second web engineering, WhatsApp Business API, custom ERP, and KPI dashboard deployments by Aurexon.',
  alternates: {
    canonical: '/case-studies/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/case-studies/`,
    title: 'Case Studies & Transformation Blueprints | Aurexon',
    description:
      'Verified Bottleneck -> Architecture -> Outcome blueprints uniting Meta/Google acquisition, fast websites, WhatsApp automation, and ERP dashboards.',
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: '/images/hero-landscape.webp',
        width: 1376,
        height: 768,
        alt: 'Aurexon Technologies Case Studies',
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
      name: 'Case Studies',
      item: `${SITE_CONFIG.siteUrl}/case-studies/`,
    },
  ],
};

export default function CaseStudiesPage() {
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
            <span className="text-gold-primary">Case Studies</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-primary">
              <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
              <span>Transformation Blueprints</span>
            </div>
            <h1>From fragmented tools to measurable revenue and ERP velocity.</h1>
            <p className="max-w-2xl text-pearl/85">
              Every blueprint follows a strict architectural sequence: isolate the commercial
              bottleneck, deploy connected acquisition and automation infrastructure, and verify
              results in live metrics.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <ScrollRevealGroup className="divide-y divide-[#E5C39C]/[0.14] hairline-b">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.slug}
              id={study.slug}
              data-scroll-item
              className="py-14 first:pt-4 space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-taupe">
                    <span className="font-mono text-gold-primary">{study.index}</span>
                    <span>{study.clientSector}</span>
                    <span>· {study.region}</span>
                  </div>
                  <h2>{study.title}</h2>
                </div>

                {/* Horizontal metrics strip without enclosed boxes */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5C39C]/[0.14] hairline-y">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1"
                    >
                      <div className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                        {metric.label}
                      </div>
                      <div className="font-display text-[26px] font-bold text-gold-primary tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottleneck -> Architecture -> Outcome 3-column hairline ledger */}
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5C39C]/[0.14] hairline-t">
                <div className="pt-6 md:pt-8 md:pr-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    01 · Bottleneck
                  </div>
                  <p>{study.bottleneck}</p>
                </div>
                <div className="pt-6 md:pt-8 md:px-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    02 · Architecture
                  </div>
                  <p>{study.architecture}</p>
                </div>
                <div className="pt-6 md:pt-8 md:pl-8 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gold-primary">
                    03 · Outcome
                  </div>
                  <p className="text-pearl/90">{study.outcome}</p>
                </div>
              </div>

              {/* Linked Capabilities Deployed */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-taupe mr-1">
                    Capabilities Deployed:
                  </span>
                  {study.serviceSlugs.map((slug) => {
                    const service = getServiceBySlug(slug);
                    return (
                      <Link
                        key={slug}
                        href={service.href}
                        className="text-[12px] font-medium text-gold-primary hover:text-gold-starlight border-b border-[#E5C39C]/[0.3] pb-0.5 transition-colors"
                      >
                        {service.name}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href={`/contact?service=${study.serviceSlugs[0]}`}
                  className="nav-link inline-flex items-center gap-1.5 text-pearl hover:text-gold-primary transition-colors"
                >
                  <span>Scope a similar build</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>

      <section aria-label="Request a project quote" className="mx-auto max-w-7xl px-6 pt-4">
        <div className="py-16 hairline-y flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Your Roadmap
            </div>
            <h2>Need an integrated growth and automation blueprint?</h2>
            <p>
              Select the capabilities your business needs and receive a structured technical scope
              within 72 hours.
            </p>
          </div>
          <div className="shrink-0">
            <Link href="/contact" className="btn-primary">
              <span>Get a quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
