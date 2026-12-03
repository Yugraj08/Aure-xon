import { HOME_KPIS } from '@/data/services';

export function KpiLedger() {
  return (
    <section aria-label="Engineering and performance standards" className="bg-[#050506]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5C39C]/[0.14] hairline-b">
          {HOME_KPIS.map((item) => (
            <div key={item.index} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-taupe">
                <span>{item.label}</span>
                <span className="font-mono">{item.index}</span>
              </div>
              <div className="font-display text-[28px] font-bold tracking-tight text-gold-primary tabular-nums">
                {item.figure}
              </div>
              <p className="text-[13px] leading-relaxed text-stone">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
