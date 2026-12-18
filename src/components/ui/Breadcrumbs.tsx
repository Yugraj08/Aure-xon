import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`inline-flex max-w-full items-center rounded-2xl sm:rounded-full bg-[#EAEAE0]/[0.85] border border-black/[0.08] px-3 py-1.5 sm:py-1 text-[11.5px] ${className}`.trim()}
    >
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
              {index > 0 ? (
                <ChevronRight
                  className="h-3 w-3 shrink-0 text-taupe/70"
                  aria-hidden="true"
                />
              ) : null}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 font-medium text-stone hover:text-gold-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary/60"
                >
                  {isFirst ? <Home className="h-3 w-3 shrink-0" aria-hidden="true" /> : null}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-black/[0.06] px-2.5 py-0.5 font-semibold text-gold-primary shadow-[0_1px_2px_rgba(17,17,17,0.04)]"
                >
                  {isFirst && !item.href ? (
                    <Home className="h-3 w-3 shrink-0" aria-hidden="true" />
                  ) : null}
                  <span className="truncate max-w-[220px] sm:max-w-none">{item.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
