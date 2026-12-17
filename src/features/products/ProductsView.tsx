import { ArrowUpRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { PRODUCTS_FAQS } from '@/data/pageFaqs';
import { ProductCard, type ProductItem } from '@/features/products/ProductCard';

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
        description="Standalone AI, automation, and telemetry modules extracted from our engineering work—currently in production verification."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products' },
            ]}
          />
        }
      />

      <section aria-label="Product catalog status" className="mx-auto max-w-7xl px-6 py-14">
        {PRODUCTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 hairline-b">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" aria-hidden="true" />
                  <span>Coming Soon · Product Suite</span>
                </div>
                <h2>Autonomous tools for acquisition, messaging, and ops.</h2>
                <p className="max-w-xl">
                  Each module is being packaged for self-serve teams after passing production
                  reliability benchmarks.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <Button href="/contact" variant="primary">
                  <span>Request Early Access</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/#capabilities" variant="secondary">
                  <span>Explore Services</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold-primary/20 hairline-b">
              {RELEASE_STANDARDS.map((item) => (
                <div
                  key={item.index}
                  className="py-7 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2"
                >
                  <div className="font-mono text-[12px] text-gold-primary">{item.index}</div>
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
