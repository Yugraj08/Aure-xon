'use client';

import { useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { JsonLd } from '@/components/ui/JsonLd';
import type { ServiceFaqItem } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

interface FaqAccordionProps {
  eyebrow?: string;
  heading: string;
  items: readonly ServiceFaqItem[];
  variant?: 'default' | 'editorial';
  includeSchema?: boolean;
}

export function FaqAccordion({
  eyebrow = 'FAQs',
  heading,
  items,
  variant = 'default',
  includeSchema = true,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const baseId = useId();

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

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faqs"
      ref={sectionRef}
      aria-label="Frequently Asked Questions"
      className={
        isEditorial
          ? 'scroll-mt-24 w-full bg-[#E3E4DB] text-[#111111] border-b border-[#111111]/[0.12]'
          : 'scroll-mt-24 mx-auto max-w-7xl px-6 py-14'
      }
    >
      {includeSchema ? <JsonLd data={faqSchema} /> : null}
      <div className={isEditorial ? 'mx-auto max-w-7xl px-6 py-14' : ''}>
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
                    id={`${baseId}-q-${index}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-a-${index}`}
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

                  {/* Keep all answers in static HTML DOM so AI & search crawlers can always read them */}
                  <div
                    id={`${baseId}-a-${index}`}
                    role="region"
                    aria-labelledby={`${baseId}-q-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pb-6 pr-8 ${
                          isEditorial ? '!text-[#111111]/80' : ''
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
