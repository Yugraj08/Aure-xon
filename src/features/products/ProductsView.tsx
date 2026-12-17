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
    title: 'Built from Production',
    detail:
      'Every product originates from recurring workflows we have already engineered and validated across live client operations.',
  },
  {
    index: '02',
    title: 'Focused & Fast',
    detail:
      'Clean interfaces, zero feature bloat, and strict performance standards designed for daily operator reliability.',
  },
  {
    index: '03',
    title: 'Early Access Desk',
    detail:
      'Founders and operations leads can request early beta access or discuss bespoke internal tooling ahead of public launch.',
  },
] as const;

export function ProductsView() {
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-primary/60" aria-hidden="true" />
            <span>Aurexon Product Studio</span>
          </span>
        }
        title="Our Products"
        description="Purpose-built software tools, automation modules, and operational systems crafted from our real-world engineering work—preparing for public release."
        meta={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products' },
            ]}
          />
        }
      />

      <section aria-label="Product catalog status" className="mx-auto max-w-7xl px-6 py-20">
        {PRODUCTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-black/[0.08] bg-fold/55 p-8 sm:p-12 lg:p-14 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" aria-hidden="true" />
                  <span>Coming Soon · Product Suite In Preparation</span>
                </div>
                <h2>Software products engineered from real operational workflows.</h2>
                <p className="max-w-2xl">
                  We are currently packaging our battle-tested internal automation, messaging, and
                  reporting utilities into standalone products for founders and operations teams.
                  Public launches will appear here as each tool clears production verification.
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

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] border-t border-black/[0.08]">
              {RELEASE_STANDARDS.map((item) => (
                <div
                  key={item.index}
                  className="pt-7 md:pt-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2.5"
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
