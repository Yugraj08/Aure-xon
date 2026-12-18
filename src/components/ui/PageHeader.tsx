import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
  meta?: ReactNode;
  maxWidthClass?: string;
  className?: string;
}

export function PageHeader({
  title,
  description,
  actions,
  meta,
  maxWidthClass = 'max-w-3xl',
  className = '',
}: PageHeaderProps) {
  return (
    <section className={`relative bg-canvas hairline-b overflow-hidden ${className}`.trim()}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-7 sm:pt-24 md:pt-28 md:pb-10 space-y-3">
        {meta ? <div>{meta}</div> : null}
        <h1 className={`${maxWidthClass} !text-[clamp(26px,6.4vw,42px)] !leading-[1.12]`}>{title}</h1>
        <p className="max-w-2xl text-[14.5px] sm:text-[15px] text-stone leading-relaxed">
          {description}
        </p>
        {actions ? <div className="flex flex-wrap items-center gap-3 pt-1.5">{actions}</div> : null}
      </div>
    </section>
  );
}
