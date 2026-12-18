'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogPosts';
import { getServiceBySlug } from '@/data/services';
import { useGsapContext } from '@/hooks/useGsapContext';

const CATEGORIES = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))] as const;

export function InsightsBentoGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const pillTarget = hoveredCategory ?? activeCategory;

  useGsapContext(gridRef, () => {
    const scope = gridRef.current;
    if (!scope) return;

    const cards = scope.querySelectorAll<HTMLElement>('[data-insight-card]');
    if (cards.length > 0) {
      gsap.from(cards, {
        y: 28,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 86%',
          once: true,
        },
      });
    }
  }, [activeCategory]);

  const handleCardMove = (event: PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: normX * 3.8,
      rotateX: -normY * 3.8,
      y: -4,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-insight-spot]');
    if (spot) {
      spot.style.opacity = '1';
      spot.style.background = `radial-gradient(360px circle at ${event.clientX - rect.left}px ${
        event.clientY - rect.top
      }px, rgba(207, 119, 67, 0.14), transparent 65%)`;
    }
  };

  const handleCardLeave = (event: PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    const spot = el.querySelector<HTMLElement>('[data-insight-spot]');
    if (spot) {
      spot.style.opacity = '0';
    }
  };

  // Alternating 40/60 then 60/40 bento spans when viewing all 4 posts (all light cream/white)
  const getLayoutConfig = (idx: number, total: number) => {
    if (total < 4) {
      return {
        spanClass: total === 1 ? 'lg:col-span-10' : 'lg:col-span-5',
        isSage: idx === 1,
        isWide: total === 1,
      };
    }

    switch (idx) {
      case 0:
        return { spanClass: 'lg:col-span-4', isSage: true, isWide: false };
      case 1:
        return { spanClass: 'lg:col-span-6', isSage: false, isWide: true };
      case 2:
        return { spanClass: 'lg:col-span-6', isSage: true, isWide: true };
      default:
        return { spanClass: 'lg:col-span-4', isSage: false, isWide: false };
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Pill Strip — horizontally scrollable single-line Material bar on mobile */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter playbooks by category"
          onMouseLeave={() => setHoveredCategory(null)}
          className="inline-flex flex-nowrap overflow-x-auto no-scrollbar snap-x snap-mandatory items-center gap-1 rounded-full bg-[#E2E4DB]/75 border border-[#111111]/[0.07] p-1 max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isHighlighted = pillTarget === category;
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setHoveredCategory(category)}
                onFocus={() => setHoveredCategory(category)}
                onBlur={() => setHoveredCategory(null)}
                onClick={() => setActiveCategory(category)}
                className={`relative z-10 snap-start px-3.5 py-1.5 rounded-full text-[12px] touch-manipulation active:scale-95 transition-all duration-200 whitespace-nowrap focus:outline-none ${
                  isHighlighted
                    ? 'text-gold-primary font-semibold'
                    : 'text-stone hover:text-pearl font-medium'
                }`}
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId="insights-filter-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm border border-[#111111]/[0.06]"
                  />
                ) : null}
                <span>{category === 'All' ? 'All Playbooks' : category}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-taupe">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'Playbook' : 'Playbooks'}
        </span>
      </div>

      {/* Alternating 40/60 & 60/40 Bento Grid */}
      <div
        ref={gridRef}
        style={{ perspective: '1200px' }}
        className="grid grid-cols-1 lg:grid-cols-10 gap-5 items-stretch"
      >
        {filteredPosts.map((post, idx) => {
          const { spanClass, isSage, isWide } = getLayoutConfig(idx, filteredPosts.length);

          return (
            <article
              key={post.slug}
              data-insight-card
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className={`group relative overflow-hidden rounded-2xl border border-[#111111]/[0.10] text-[#111111] p-5 sm:p-7 flex flex-col justify-between gap-6 will-change-transform touch-manipulation active:scale-[0.985] transition-all duration-200 hover:shadow-[0_20px_44px_rgba(17,17,17,0.09)] ${spanClass} ${
                isSage ? 'bg-[#E3E4DB]/80' : 'bg-white/95'
              }`}
            >
              <span
                data-insight-spot
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.15em]">
                    <span className="text-[#DB5801]">{post.category}</span>
                    <span className="text-taupe">· {post.readTime}</span>
                  </div>

                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-[#F3F3EC] border-[#111111]/[0.08] text-[#111111]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="block space-y-2.5">
                  <h2 className="!text-[clamp(20px,2vw,24px)] !leading-[1.22] !text-[#111111] group-hover:!text-[#DB5801] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-stone">{post.excerpt}</p>
                </Link>

                {/* Show concise section outline pills inside wide cards */}
                {isWide ? (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {post.sections.slice(0, 3).map((sec) => (
                      <span
                        key={sec.heading}
                        className="inline-flex items-center rounded-full bg-[#111111]/[0.045] border border-[#111111]/[0.08] px-3 py-1 text-[11px] font-medium text-[#454840]"
                      >
                        {sec.heading}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="relative z-10 pt-4 border-t border-[#111111]/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {post.relatedServiceSlugs.map((slug) => {
                    const service = getServiceBySlug(slug);
                    return (
                      <Link
                        key={slug}
                        href={service.href}
                        className="text-[11.5px] font-medium text-gold-primary border-b border-gold-primary/30 pb-0.5 hover:text-gold-starlight transition-colors"
                      >
                        {service.shortTitle}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111111] hover:text-[#DB5801] transition-colors"
                >
                  <span>Read playbook</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#DB5801] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
