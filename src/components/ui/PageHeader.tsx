import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
  meta?: ReactNode;
  maxWidthClass?: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  meta,
  maxWidthClass = 'max-w-3xl',
  className = '',
}: PageHeaderProps) {
  return (
    <section className={`relative bg-canvas hairline-b overflow-hidden ${className}`.trim()}>
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-20 md:pt-32 md:pb-24 space-y-6">
        <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">
          {eyebrow}
        </div>
        <h1 className={maxWidthClass}>{title}</h1>
        <p className="max-w-2xl text-[16px] text-pearl/85 leading-relaxed">
          {description}
        </p>
        {meta ? <div>{meta}</div> : null}
        {actions ? <div className="flex flex-wrap items-center gap-4 pt-2">{actions}</div> : null}
      </div>
    </section>
  );
}
