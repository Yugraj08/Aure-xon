import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  actionLabel,
  actionHref,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`.trim()}
    >
      <div className="space-y-3 max-w-2xl">
        <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
          {eyebrow}
        </div>
        <h2>{title}</h2>
      </div>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="nav-link inline-flex items-center gap-1.5 text-gold-primary hover:text-gold-starlight transition-colors"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
