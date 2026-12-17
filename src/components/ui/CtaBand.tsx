import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface CtaBandProps {
  eyebrow: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  borderedTop?: boolean;
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel = 'Get a quote',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
  borderedTop = true,
}: CtaBandProps) {
  return (
    <section
      className={`mx-auto max-w-7xl px-6 py-14 ${borderedTop ? 'hairline-t' : ''}`.trim()}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
            {eyebrow}
          </div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Button href={primaryHref} variant="primary">
            <span>{primaryLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button href={secondaryHref} variant="secondary">
              <span>{secondaryLabel}</span>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
