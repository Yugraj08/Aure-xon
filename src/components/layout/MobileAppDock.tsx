'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Compass, Home, MessageSquarePlus } from 'lucide-react';

interface DockItem {
  label: string;
  href: string;
  icon: typeof Home;
  matchPrefix?: string;
}

const DOCK_ITEMS: readonly DockItem[] = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Products', href: '/products', icon: Compass, matchPrefix: '/products' },
  { label: 'Work', href: '/case-studies', icon: Briefcase, matchPrefix: '/case-studies' },
  { label: 'Contact', href: '/contact', icon: MessageSquarePlus, matchPrefix: '/contact' },
];

export function MobileAppDock() {
  const pathname = usePathname();

  const isItemActive = (item: DockItem): boolean => {
    if (item.href === '/') {
      return pathname === '/' || pathname === '';
    }
    if (item.matchPrefix) {
      return pathname?.startsWith(item.matchPrefix) ?? false;
    }
    return false;
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      className="lg:hidden fixed inset-x-3 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto inline-flex items-center gap-2 max-w-full rounded-full bg-[#111111]/[0.95] backdrop-blur-xl border border-white/[0.10] shadow-[0_18px_42px_rgba(17,17,17,0.32)] p-1.5">
        {DOCK_ITEMS.map((item) => {
          const active = isItemActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className={`relative h-11 min-w-[44px] rounded-full flex items-center justify-center touch-manipulation transition-[padding,background-color,color,transform] duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5801] ${
                active
                  ? 'px-4 text-[#111111]'
                  : 'px-[13px] bg-[#242421] text-[#B4B3AA] hover:bg-[#30302C] hover:text-[#FAFBF7]'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="mobile-dock-active-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#FAFBF7] shadow-[0_6px_16px_rgba(0,0,0,0.22)]"
                />
              ) : null}

              <Icon
                className={`relative z-10 h-[18px] w-[18px] shrink-0 transition-colors duration-200 ${
                  active ? 'text-[#DB5801] fill-[#DB5801]/[0.14]' : ''
                }`}
                strokeWidth={active ? 2.25 : 1.9}
                aria-hidden="true"
              />

              <AnimatePresence initial={false}>
                {active ? (
                  <motion.span
                    key={`${item.href}-label`}
                    initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                    animate={{ opacity: 1, width: 'auto', marginLeft: 8 }}
                    exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 overflow-hidden whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em] text-[#111111]"
                  >
                    {item.label}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
