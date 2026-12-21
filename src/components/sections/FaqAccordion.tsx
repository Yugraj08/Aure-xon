'use client';

import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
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
  heading,
  items,
  variant = 'default',
  includeSchema = true,
}: FaqAccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const sectionRef = useRef<HTMLElement>(null);
  const baseId = useId();

  useGsapContext(sectionRef, () => {
    const rows = sectionRef.current?.querySelectorAll('[data-faq-row]');
    if (!rows || rows.length === 0) return;

    gsap.from(rows, {
      y: 18,
      opacity: 0,
      duration: 0.62,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 88%',
        once: true,
      },
    });
  }, []);

  const refreshTriggers = () => {
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
  };

  const handleToggle = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
    refreshTriggers();
  };

  const allExpanded = items.length > 0 && openIndices.length === items.length;

  const handleToggleAll = () => {
    setOpenIndices(allExpanded ? [] : items.map((_, idx) => idx));
    refreshTriggers();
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
          : 'scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 py-9 sm:py-14'
      }
    >
      {includeSchema ? <JsonLd data={faqSchema} /> : null}
      <div className={isEditorial ? 'mx-auto max-w-7xl px-4 sm:px-6 py-9 sm:py-14' : ''}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
          {/* Sticky Left Header & Controls */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 sm:space-y-5">
            <h2 className={isEditorial ? '!text-[#111111]' : undefined}>{heading}</h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleToggleAll}
                className="inline-flex items-center rounded-full bg-white/90 hover:bg-white border border-[#111111]/[0.10] px-4 py-2 sm:py-1.5 text-[12px] font-semibold text-[#111111] hover:text-[#DB5801] touch-manipulation active:scale-95 transition-all shadow-[0_1px_2px_rgba(17,17,17,0.04)]"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1 py-1 text-[12.5px] font-semibold text-[#A64814] hover:text-[#8A3300] touch-manipulation active:scale-95 transition-all"
              >
                <span>Ask our team</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Card-Based Accordion List (All Answers Kept in DOM for AI Crawlers) */}
          <div className="lg:col-span-8 space-y-3">
            {items.map((item, index) => {
              const isOpen = openIndices.includes(index);
              return (
                <div
                  key={item.question}
                  data-faq-row
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'bg-white border-[#DB5801]/40 shadow-[0_12px_30px_rgba(17,17,17,0.06)]'
                      : 'bg-white/75 border-[#111111]/[0.08] hover:border-[#DB5801]/30 hover:bg-white/95'
                  }`}
                >
                  <button
                    id={`${baseId}-q-${index}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-a-${index}`}
                    onClick={() => handleToggle(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5801]/50 rounded-2xl touch-manipulation active:scale-[0.99] transition-transform"
                  >
                    <span
                      className={`font-display text-[16px] sm:text-[17px] font-semibold leading-snug transition-colors ${
                        isOpen
                          ? 'text-[#A64814]'
                          : 'text-[#111111] group-hover:text-[#A64814]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isOpen
                          ? 'bg-[#B84700] text-white border-[#B84700]'
                          : 'bg-[#F3F3EC] text-[#111111] border-[#111111]/[0.08] group-hover:border-[#B84700]/35 group-hover:text-[#A64814]'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  {/* Always rendered in static HTML DOM so AI & search crawlers can read every answer */}
                  <div
                    id={`${baseId}-a-${index}`}
                    role="region"
                    aria-labelledby={`${baseId}-q-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 pt-0.5 text-[14.5px] leading-relaxed text-[#454840]">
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
