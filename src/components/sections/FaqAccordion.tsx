'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { ServiceFaqItem } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

interface FaqAccordionProps {
  eyebrow?: string;
  heading: string;
  items: readonly ServiceFaqItem[];
  variant?: 'default' | 'editorial';
}

export function FaqAccordion({
  eyebrow = 'Buyer Architecture FAQ',
  heading,
  items,
  variant = 'default',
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
        start: 'top 88%',
        once: true,
      },
    });
  }, []);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
  };

  const isEditorial = variant === 'editorial';

  return (
    <section
      ref={sectionRef}
      className={
        isEditorial
          ? 'w-full bg-[#E3E4DB] text-[#111111] border-b border-[#111111]/[0.12]'
          : 'mx-auto max-w-7xl px-6 py-20'
      }
    >
      <div className={isEditorial ? 'mx-auto max-w-7xl px-6 py-20' : ''}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <div
              className={`text-[11px] uppercase tracking-[0.2em] ${
                isEditorial ? 'text-[#CC6B32]' : 'text-gold-primary'
              }`}
            >
              {eyebrow}
            </div>
            <h2 className={isEditorial ? '!text-[#111111]' : undefined}>{heading}</h2>
          </div>

          <div
            className={`lg:col-span-8 ${
              isEditorial ? 'border-t border-[#111111]/[0.12]' : 'hairline-t'
            }`}
          >
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  data-faq-row
                  className={`border-b transition-colors ${
                    isEditorial
                      ? isOpen
                        ? 'border-[#CC6B32]/40 bg-[#111111]/[0.03] px-3 sm:px-4'
                        : 'border-[#111111]/[0.12] hover:bg-[#111111]/[0.025] px-3 sm:px-4'
                      : 'border-gold-primary/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(index)}
                    className={`w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none ${
                      isEditorial
                        ? 'focus-visible:text-[#CC6B32]'
                        : 'focus-visible:text-gold-primary'
                    }`}
                  >
                    <span
                      className={`font-display text-[17px] font-semibold transition-colors ${
                        isEditorial
                          ? isOpen
                            ? 'text-[#CC6B32]'
                            : 'text-[#111111] group-hover:text-[#CC6B32]'
                          : 'text-pearl group-hover:text-gold-starlight'
                      }`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className={`mt-1 shrink-0 ${
                        isEditorial ? 'text-[#CC6B32]' : 'text-gold-primary'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`pb-6 pr-8 ${
                            isEditorial ? '!text-[#111111]/80' : ''
                          }`}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
