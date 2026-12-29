import { ContactRedirectBand } from '@/components/sections/ContactRedirectBand';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/data/navigation';
import { getServiceBySlug, HOME_CASE_PREVIEWS, type ServiceDefinition } from '@/data/services';
import { SERVICE_IMAGE_MAP } from '@/data/serviceMedia';
import { ServiceInteractiveShowcase } from '@/features/services/ServiceInteractiveShowcase';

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
    category: service.shortTitle,
    image: `${SITE_CONFIG.siteUrl}${SERVICE_IMAGE_MAP[service.slug].src}`,
    provider: {
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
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
        name: 'Capabilities',
        item: `${SITE_CONFIG.siteUrl}/#capabilities`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      <ServiceInteractiveShowcase
        service={service}
        relatedCasePreview={relatedCasePreview}
        complementaryServices={complementaryServices}
      />

      {/* Contact Us Redirect Card */}
      <ContactRedirectBand
        eyebrow="Discuss Your Project"
        title={`Need ${service.name} engineered for your business?`}
        description="Share your workflows, existing tools, and target deliverables. Our Vadodara engineering team will follow up to scope architecture and next steps."
        href={`/contact/?service=${service.slug}`}
      />

      {/* Buyer Architecture FAQ */}
      <div className="hairline-t">
        <FaqAccordion
          eyebrow={`FAQs · ${service.name}`}
          heading="Common architecture, integration, and delivery questions."
          items={service.faqs}
        />
      </div>
    </>
  );
}
