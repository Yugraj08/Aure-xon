'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGsapContext } from '@/hooks/useGsapContext';

interface ScrollRevealGroupProps {
  children: ReactNode;
  className?: string;
}

export function ScrollRevealGroup({ children, className = '' }: ScrollRevealGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(containerRef, () => {
    const items = containerRef.current?.querySelectorAll('[data-scroll-item]');
    if (!items || items.length === 0) return;

    gsap.from(items, {
      y: 22,
      opacity: 0,
      duration: 0.68,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
