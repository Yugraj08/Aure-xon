import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <div className="max-w-2xl space-y-6">
        <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-primary">
          <span className="h-[2px] w-8 bg-gold-primary" aria-hidden="true" />
          <span>404 · Route Not Found</span>
        </div>

        <h1>This page does not exist or has moved.</h1>

        <p className="text-[16px] text-stone leading-relaxed">
          The URL you requested is unavailable. Return to the overview or jump straight into
          scoping your growth, web, WhatsApp API, or ERP build.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/contact" variant="secondary">
            <span>Get a quote</span>
            <ArrowUpRight className="h-4 w-4 text-gold-primary" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
