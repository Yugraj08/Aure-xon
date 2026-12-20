import Image from 'next/image';

interface BrandMarkProps {
  variant?: 'lockup' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const MARK_DIMENSIONS: Record<'sm' | 'md' | 'lg', { width: number; height: number }> = {
  sm: { width: 28, height: 27 },
  md: { width: 34, height: 33 },
  lg: { width: 44, height: 43 },
};

const LOCKUP_DIMENSIONS: Record<
  'sm' | 'md' | 'lg',
  { markW: number; markH: number; wordW: number; wordH: number }
> = {
  sm: { markW: 28, markH: 27, wordW: 96, wordH: 9 },
  md: { markW: 34, markH: 33, wordW: 116, wordH: 11 },
  lg: { markW: 42, markH: 41, wordW: 138, wordH: 13 },
};

export function BrandMark({
  variant = 'lockup',
  size = 'md',
  className = '',
}: BrandMarkProps) {
  if (variant === 'mark') {
    const dims = MARK_DIMENSIONS[size];
    return (
      <Image
        src="/images/aurexon-mark.webp"
        alt="Aurexon emblem"
        width={dims.width}
        height={dims.height}
        style={{ width: dims.width, height: 'auto' }}
        unoptimized
        priority
        className={`object-contain select-none ${className}`}
      />
    );
  }

  const dims = LOCKUP_DIMENSIONS[size];

  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${className}`}>
      <Image
        src="/images/aurexon-mark.webp"
        alt=""
        aria-hidden="true"
        width={dims.markW}
        height={dims.markH}
        style={{ width: dims.markW, height: 'auto' }}
        unoptimized
        priority
        className="shrink-0 object-contain"
      />
      <Image
        src="/images/aurexon-wordmark.webp"
        alt="AUREXON — Build, Innovate, Grow"
        width={dims.wordW}
        height={dims.wordH}
        style={{ width: dims.wordW, height: 'auto' }}
        unoptimized
        priority
        className="shrink-0 object-contain"
      />
    </span>
  );
}
