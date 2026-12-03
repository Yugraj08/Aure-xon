'use client';

import { useEffect, useState } from 'react';
import { GLOBAL_HUBS } from '@/data/navigation';

function formatHubTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function LiveClocks() {
  const [times, setTimes] = useState<string[] | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimes(GLOBAL_HUBS.map((hub) => formatHubTime(now, hub.timeZone)));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5C39C]/[0.14] hairline-y"
      aria-label="Global operational hub clocks"
    >
      {GLOBAL_HUBS.map((hub, index) => (
        <div
          key={hub.city}
          className="py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-baseline justify-between gap-4"
        >
          <div>
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-pearl">
              {hub.city}
            </div>
            <div className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-0.5">
              {hub.label}
            </div>
          </div>
          <span className="font-mono text-[14px] tabular-nums text-gold-primary">
            {times ? times[index] : '--:--'}
          </span>
        </div>
      ))}
    </div>
  );
}
