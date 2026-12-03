'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import type { ServiceFaqItem } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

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
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(sectionRef, () => {
    const rows = sectionRef.current?.querySelectorAll('[data-faq-row]');
    if (!rows || rows.length === 0) return;

    gsap.from(rows, {
      y: 18,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  }, []);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
    // Refresh ScrollTrigger coordinates after CSS grid-row height transition settles
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
  };

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-6 py-20">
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
                data-faq-row
                className="border-b border-[#E5C39C]/[0.14] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(index)}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none focus-visible:text-gold-primary"
                >
                  <span className="font-display text-[17px] font-semibold text-pearl group-hover:text-gold-starlight transition-colors">
                    {item.question}
                  </span>
                  <span className="mt-1 shrink-0 text-gold-primary" aria-hidden="true">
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
