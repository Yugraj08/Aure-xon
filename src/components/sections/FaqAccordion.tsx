'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { ServiceFaqItem } from '@/data/services';

interface FaqAccordionProps {
  eyebrow?: string;
  heading: string;
  items: readonly ServiceFaqItem[];
}

export function FaqAccordion({
  eyebrow = 'Buyer Architecture FAQ',
  heading,
  items,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-gold-primary">{eyebrow}</div>
          <h2>{heading}</h2>
        </div>

        <div className="lg:col-span-8 hairline-t">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="border-b border-[#E5C39C]/[0.14] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none focus-visible:text-gold-primary"
                >
                  <span className="font-display text-[17px] font-semibold text-pearl group-hover:text-gold-starlight transition-colors">
                    {item.question}
                  </span>
                  <span
                    className="mt-1 shrink-0 text-gold-primary"
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
