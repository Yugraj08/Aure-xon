'use client';

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: '!px-4 !py-2 !text-[12px]',
  md: '',
  lg: '!px-8 !py-4 !text-[14px]',
};

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;

type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  const classes = `${variantClass} ${SIZE_CLASSES[size]} ${className}`.trim();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring' as const, stiffness: 500, damping: 30 },
      };

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) {
      return (
        <motion.span className="inline-flex" {...motionProps}>
          <a href={href} className={classes} {...anchorProps}>
            {children}
          </a>
        </motion.span>
      );
    }
    return (
      <motion.span className="inline-flex" {...motionProps}>
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      </motion.span>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseButtonProps>;
  return (
    <motion.span className="inline-flex" {...motionProps}>
      <button className={classes} {...buttonProps}>
        {children}
      </button>
    </motion.span>
  );
}
