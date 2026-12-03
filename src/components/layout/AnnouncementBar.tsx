import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/navigation';

export function AnnouncementBar() {
  return (
    <div className="bg-[#0E0C0A] hairline-b">
      <div className="mx-auto max-w-7xl px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="announcement-bar flex items-center gap-2.5 text-stone uppercase">
          <span
            className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-primary shrink-0"
            aria-hidden="true"
          />
          <span>{SITE_CONFIG.announcement.text}</span>
        </div>
        <Link
          href={SITE_CONFIG.announcement.ctaHref}
          className="announcement-bar inline-flex items-center gap-1 uppercase text-gold-primary hover:text-gold-starlight transition-colors"
        >
          <span>{SITE_CONFIG.announcement.ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
