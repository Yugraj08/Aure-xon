'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Briefcase, Compass, Home, Layers, MessageSquarePlus } from 'lucide-react';

interface DockItem {
  label: string;
  href: string;
  icon: typeof Home;
  matchPrefix?: string;
}

const DOCK_ITEMS: readonly DockItem[] = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Services', href: '/#capabilities', icon: Layers, matchPrefix: '/services' },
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
      className="lg:hidden fixed left-3 right-3 z-40 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-2xl bg-[#F3F3EC]/[0.94] backdrop-blur-xl border border-[#111111]/[0.12] shadow-[0_14px_38px_rgba(17,17,17,0.18)] px-1.5 py-1.5 flex items-center justify-around">
        {DOCK_ITEMS.map((item) => {
          const active = isItemActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl touch-manipulation transition-transform duration-150 active:scale-95 focus:outline-none ${
                active ? 'text-[#DB5801]' : 'text-[#454840]'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="mobile-dock-active-pill"
                  transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-[#FBF4EC] border border-[#DB5801]/25"
                />
              ) : null}
              <Icon className="relative z-10 h-[18px] w-[18px]" aria-hidden="true" />
              <span className="relative z-10 text-[10px] font-semibold tracking-[0.01em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
