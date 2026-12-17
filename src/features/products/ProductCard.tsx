import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export type ProductStatus = 'available' | 'beta' | 'coming-soon';

export interface ProductItem {
  slug: string;
  index: string;
  name: string;
  category: string;
  status: ProductStatus;
  tagline: string;
  description: string;
  highlights: readonly string[];
  href?: string;
  ctaLabel?: string;
}

const STATUS_STYLES: Record<ProductStatus, { label: string; className: string }> = {
  available: {
    label: 'Available',
    className: 'bg-gold-primary/10 text-gold-primary border-gold-primary/25',
  },
  beta: {
    label: 'Private Beta',
    className: 'bg-elevated text-gold-bronze border-gold-primary/20',
  },
  'coming-soon': {
    label: 'Coming Soon',
    className: 'bg-fold text-stone border-black/[0.08]',
  },
};

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const statusMeta = STATUS_STYLES[product.status];

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-black/[0.08] bg-canvas p-7 transition-colors duration-200 hover:border-gold-primary/45">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.16em]">
            <span className="font-mono text-gold-primary">{product.index}</span>
            <span className="text-taupe">·</span>
            <span className="text-stone">{product.category}</span>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusMeta.className}`}
          >
            {statusMeta.label}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-[22px] font-bold tracking-tight text-pearl group-hover:text-gold-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-[14px] font-medium text-pearl/85">{product.tagline}</p>
          <p className="text-[14px] leading-relaxed text-stone">{product.description}</p>
        </div>

        {product.highlights.length > 0 ? (
          <ul className="space-y-1.5 pt-4 border-t border-black/[0.07]">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-[13px] text-stone">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-primary"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {product.href ? (
        <div className="pt-6 mt-6 border-t border-black/[0.07]">
          <Link
            href={product.href}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-primary hover:text-gold-starlight transition-colors"
          >
            <span>{product.ctaLabel ?? 'Explore Product'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </article>
  );
}
