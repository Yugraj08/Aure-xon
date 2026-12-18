import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ContactRedirectBandProps {
  eyebrow?: string;
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  borderedTop?: boolean;
}

export function ContactRedirectBand({
  eyebrow = 'Start A Project',
  title,
  description,
  href = '/contact',
  ctaLabel = 'Contact Us',
  borderedTop = true,
}: ContactRedirectBandProps) {
  return (
    <section
      aria-label="Redirect to Contact Us"
      className={`mx-auto max-w-7xl px-4 sm:px-6 py-7 sm:py-10 ${borderedTop ? 'hairline-t' : ''}`.trim()}
    >
      <div className="rounded-[20px] sm:rounded-[24px] bg-[#FBF4EC]/95 border border-[#DB5801]/20 p-5 sm:p-8 lg:px-10 shadow-[0_14px_36px_rgba(219,88,1,0.06)] flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#DB5801]">
            {eyebrow}
          </div>
          <h2 className="!text-[22px] sm:!text-[28px] !leading-snug text-[#111111]">
            {title}
          </h2>
          <p className="text-[14px] sm:text-[14.5px] leading-relaxed text-[#454840]">{description}</p>
        </div>

        <div className="shrink-0">
          <Link
            href={href}
            className="btn-primary w-full sm:w-auto justify-center whitespace-nowrap touch-manipulation active:scale-[0.98]"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
