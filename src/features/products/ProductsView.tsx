import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHeader } from '@/components/ui/PageHeader';
import { PRODUCTS_FAQS } from '@/data/pageFaqs';
import { ProductCard, type ProductItem } from '@/features/products/ProductCard';
import { ProductsShowcase } from '@/features/products/ProductsShowcase';

// Add released products here; ProductCard grid renders automatically once populated.
export const PRODUCTS: readonly ProductItem[] = [];

const RELEASE_STANDARDS = [
  {
    index: '01',
    title: 'Production-Proven',
    detail: 'Extracted directly from live client workflows across WhatsApp API, ERP sync, and BI.',
  },
  {
    index: '02',
    title: 'Zero Bloat',
    detail: 'Lean interfaces and strict Core Web Vitals built for daily operator speed.',
  },
  {
    index: '03',
    title: 'Early Access',
    detail: 'Request beta onboarding or commission custom internal modules ahead of public launch.',
  },
] as const;

export function ProductsView() {
  return (
    <>
      <PageHeader
        title="Software products built from live operations."
        description="Standalone AI, automation, and telemetry modules extracted from our engineering work, currently in production verification."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products' },
            ]}
          />
        }
      />

      <section aria-label="Product catalog status" className="mx-auto max-w-7xl px-4 sm:px-6 py-9 sm:py-14">
        {PRODUCTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            <ProductsShowcase />

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-primary/20 hairline-y">
              {RELEASE_STANDARDS.map((item) => (
                <div
                  key={item.index}
                  className="py-7 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2"
                >
                  <h3 className="font-display text-[18px] font-bold text-pearl">{item.title}</h3>
                  <p className="text-[14px]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="FAQs · Products"
          heading="Common questions about Aurexon software products and early access."
          items={PRODUCTS_FAQS}
        />
      </div>
    </>
  );
}
