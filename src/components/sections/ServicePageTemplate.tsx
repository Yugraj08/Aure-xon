import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ScrollRevealGroup } from '@/components/sections/ScrollRevealGroup';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug, HOME_CASE_PREVIEWS, type ServiceDefinition } from '@/data/services';

interface ServicePageTemplateProps {
  service: ServiceDefinition;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${service.href}/`;
  const complementaryServices = service.complementarySlugs.map((slug) => getServiceBySlug(slug));
  const relatedCasePreview =
    HOME_CASE_PREVIEWS.find((item) => item.serviceSlugs.includes(service.slug)) ??
    HOME_CASE_PREVIEWS[0];

  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.seoDescription,
    url: canonicalUrl,
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    areaServed: ['India', 'UAE', 'United Kingdom', 'United States'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} Deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.detail,
        },
      })),
    },
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema: Record<string, unknown> = {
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
        name: service.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Editorial Service Header */}
      <section className="relative bg-[#050506] hairline-b overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(229,195,156,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-14 pb-20 space-y-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-taupe">
            <Link href="/" className="hover:text-pearl transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#capabilities" className="hover:text-pearl transition-colors">
              Capabilities
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-primary">{service.name}</span>
          </nav>

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-primary">
              <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
              <span>{service.eyebrow}</span>
            </div>

            <h1>{service.headline}</h1>

            <p className="max-w-2xl text-pearl/85">{service.summary}</p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href={`/contact?service=${service.slug}`} className="btn-primary">
                <span>Get a quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#deliverables" className="btn-secondary">
                <span>Inspect Deliverables</span>
                <ArrowDownRight className="h-4 w-4 text-gold-primary" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Open Horizontal Outcome Metrics Strip */}
      <section aria-label="Target operational benchmarks" className="bg-[#050506]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5C39C]/[0.14] hairline-b">
            {service.outcomes.map((outcome, index) => (
              <div
                key={outcome.label}
                className="py-8 sm:px-8 first:sm:pl-0 last:sm:pr-0 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-taupe">
                  <span>{outcome.label}</span>
                  <span className="font-mono">0{index + 1}</span>
                </div>
                <div className="font-display text-[28px] font-bold tracking-tight text-gold-primary tabular-nums">
                  {outcome.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Hairline Ledger */}
      <section id="deliverables" className="mx-auto max-w-7xl px-6 py-24">
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Scope &amp; Deliverables · {service.name}
            </div>
            <h2>Built to ship with measurable business accountability.</h2>
          </div>
          <p className="max-w-md">
            Every engagement is scoped against clear technical milestones, attribution hygiene, and
            downstream pipeline velocity.
          </p>
        </div>

        <ScrollRevealGroup className="divide-y divide-[#E5C39C]/[0.14]">
          {service.deliverables.map((item, idx) => (
            <div
              key={item.title}
              data-scroll-item
              className="group relative py-8 px-2 sm:px-4 hover:bg-[#14110E] transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-[#E5C39C]/[0.55] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                <div className="lg:col-span-5 flex items-baseline gap-5">
                  <span className="font-mono text-[13px] text-taupe group-hover:text-gold-primary transition-colors">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-pearl group-hover:text-gold-starlight transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-stone group-hover:text-pearl/90 transition-colors">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </ScrollRevealGroup>
      </section>

      {/* Execution Architecture (3-Step Open Hairline Row) */}
      <section className="mx-auto max-w-7xl px-6 py-20 hairline-t">
        <div className="pb-10 hairline-b space-y-3 max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
            Execution Cadence
          </div>
          <h2>From audit to live production in structured sprints.</h2>
        </div>

        <ScrollRevealGroup className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5C39C]/[0.14] hairline-b">
          {service.process.map((step) => (
            <div
              key={step.step}
              data-scroll-item
              className="py-10 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold-primary">
                Phase {step.step}
              </div>
              <h3 className="font-display text-[20px] font-bold text-pearl">{step.title}</h3>
              <p>{step.summary}</p>
            </div>
          ))}
        </ScrollRevealGroup>
      </section>

      {/* Connected Case Study & Complementary Capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-20 hairline-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Linked Case Study */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Applied Blueprint
            </div>
            <h2>{relatedCasePreview.title}</h2>
            <p>{relatedCasePreview.outcome}</p>
            <div className="pt-2">
              <Link
                href="/case-studies"
                className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight transition-colors"
              >
                <span>Read transformation blueprints</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 2 Complementary Service Cross-Links */}
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary pb-4 hairline-b">
              Complementary Pillars Often Paired Together
            </div>
            <div className="divide-y divide-[#E5C39C]/[0.14] hairline-b">
              {complementaryServices.map((comp) => (
                <Link
                  key={comp.slug}
                  href={comp.href}
                  className="group py-6 px-2 flex items-start justify-between gap-6 hover:bg-[#14110E] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] text-taupe group-hover:text-gold-primary">
                        {comp.index}
                      </span>
                      <span className="font-display text-[19px] font-bold text-pearl group-hover:text-gold-starlight">
                        {comp.name}
                      </span>
                    </div>
                    <p className="text-[14px]">{comp.summary}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 mt-1 shrink-0 text-gold-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Buyer Architecture FAQ */}
      <div className="hairline-t">
        <FaqAccordion
          eyebrow={`${service.name} FAQ`}
          heading="Key implementation and ROI questions answered."
          items={service.faqs}
        />
      </div>

      {/* Bottom Pre-Selected Quote CTA */}
      <section aria-label="Request a scoped quote" className="mx-auto max-w-7xl px-6 pt-6">
        <div className="py-16 hairline-y flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
              Scope Your Deployment
            </div>
            <h2>Ready to launch {service.name} with Aurexon?</h2>
            <p>
              Share your current bottlenecks and targets—our engineering and growth leads will
              return a tailored roadmap within 72 hours.
            </p>
          </div>
          <div className="shrink-0">
            <Link href={`/contact?service=${service.slug}`} className="btn-primary">
              <span>Get a quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
