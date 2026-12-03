import { useId } from 'react';

interface BrandMarkProps {
  variant?: 'lockup' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const MARK_DIMENSIONS: Record<'sm' | 'md' | 'lg', { width: number; height: number }> = {
  sm: { width: 32, height: 28 },
  md: { width: 40, height: 34 },
  lg: { width: 52, height: 44 },
};

const LOCKUP_DIMENSIONS: Record<'sm' | 'md' | 'lg', { width: number; height: number }> = {
  sm: { width: 148, height: 34 },
  md: { width: 176, height: 40 },
  lg: { width: 224, height: 50 },
};

export function BrandMark({
  variant = 'lockup',
  size = 'md',
  className = '',
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const goldId = `aurexon-gold-${uid}`;
  const pearlId = `aurexon-pearl-${uid}`;
  const flareId = `aurexon-flare-${uid}`;

  if (variant === 'mark') {
    const dims = MARK_DIMENSIONS[size];
    return (
      <svg
        width={dims.width}
        height={dims.height}
        viewBox="0 0 64 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Aurexon emblem"
        className={className}
      >
        <defs>
          <linearGradient id={goldId} x1="6" y1="46" x2="58" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8895A" />
            <stop offset="55%" stopColor="#E5C39C" />
            <stop offset="100%" stopColor="#FFF8EE" />
          </linearGradient>
          <linearGradient id={pearlId} x1="18" y1="6" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="100%" stopColor="#E5C39C" />
          </linearGradient>
          <radialGradient id={flareId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF8EE" stopOpacity="1" />
            <stop offset="100%" stopColor="#E5C39C" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Crossbar-free geometric A */}
        <path
          d="M31.4 7.5C30.2 7.5 29.2 8.2 28.5 9.6L15.4 38.2H22.4L31.6 17.8L41.8 44.5H50.2L34.9 9.6C34.2 8.2 33.1 7.5 31.4 7.5Z"
          fill={`url(#${pearlId})`}
        />
        {/* Sweeping orbital arc piercing lower-left to upper-right */}
        <path
          d="M8.5 42.2C14.2 35.4 27.2 26.6 52.8 15.8C32.4 26.8 18.8 36.8 12.2 44.6C10.1 46.8 6.4 44.8 8.5 42.2Z"
          fill={`url(#${goldId})`}
        />
        {/* 4-point starlight flare */}
        <circle cx="53.5" cy="14.5" r="5" fill={`url(#${flareId})`} opacity="0.45" />
        <path
          d="M53.5 7.5L54.7 13.3L60.5 14.5L54.7 15.7L53.5 21.5L52.3 15.7L46.5 14.5L52.3 13.3L53.5 7.5Z"
          fill="#FFF8EE"
        />
      </svg>
    );
  }

  const dims = LOCKUP_DIMENSIONS[size];

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={dims.height}
        height={dims.height}
        viewBox="0 0 64 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={goldId} x1="6" y1="46" x2="58" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8895A" />
            <stop offset="55%" stopColor="#E5C39C" />
            <stop offset="100%" stopColor="#FFF8EE" />
          </linearGradient>
          <linearGradient id={pearlId} x1="18" y1="6" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="100%" stopColor="#E5C39C" />
          </linearGradient>
          <radialGradient id={flareId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF8EE" stopOpacity="1" />
            <stop offset="100%" stopColor="#E5C39C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M31.4 7.5C30.2 7.5 29.2 8.2 28.5 9.6L15.4 38.2H22.4L31.6 17.8L41.8 44.5H50.2L34.9 9.6C34.2 8.2 33.1 7.5 31.4 7.5Z"
          fill={`url(#${pearlId})`}
        />
        <path
          d="M8.5 42.2C14.2 35.4 27.2 26.6 52.8 15.8C32.4 26.8 18.8 36.8 12.2 44.6C10.1 46.8 6.4 44.8 8.5 42.2Z"
          fill={`url(#${goldId})`}
        />
        <circle cx="53.5" cy="14.5" r="5" fill={`url(#${flareId})`} opacity="0.45" />
        <path
          d="M53.5 7.5L54.7 13.3L60.5 14.5L54.7 15.7L53.5 21.5L52.3 15.7L46.5 14.5L52.3 13.3L53.5 7.5Z"
          fill="#FFF8EE"
        />
      </svg>

      <svg
        width={dims.width}
        height={dims.height}
        viewBox="0 0 240 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AUREXON — Build, Innovate, Grow"
      >
        <defs>
          <linearGradient id={`${goldId}-e`} x1="100" y1="6" x2="124" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8895A" />
            <stop offset="50%" stopColor="#E5C39C" />
            <stop offset="100%" stopColor="#FFF8EE" />
          </linearGradient>
        </defs>
        {/* Crossbar-free A */}
        <path d="M12.5 7L3 25H6.6L12.5 13.2L18.4 25H22L12.5 7Z" fill="#F5F2ED" />
        {/* U */}
        <path
          d="M36 7V17.6C36 22.3 39.2 25.3 44.5 25.3C49.8 25.3 53 22.3 53 17.6V7H49.7V17.4C49.7 20.5 47.7 22.4 44.5 22.4C41.3 22.4 39.3 20.5 39.3 17.4V7H36Z"
          fill="#F5F2ED"
        />
        {/* R */}
        <path
          d="M68 7V25H71.3V18H77.4L81.9 25H85.8L80.9 17.5C83.7 16.7 85.4 14.8 85.4 12.2C85.4 8.9 82.9 7 78.6 7H68ZM71.3 9.9H78.2C80.8 9.9 82.1 10.9 82.1 12.6C82.1 14.3 80.8 15.2 78.2 15.2H71.3V9.9Z"
          fill="#F5F2ED"
        />
        {/* Triple-bar metallic champagne-gold E */}
        <rect x="99" y="7" width="21" height="3.2" rx="0.6" fill={`url(#${goldId}-e)`} />
        <rect x="99" y="14.4" width="18" height="3.2" rx="0.6" fill={`url(#${goldId}-e)`} />
        <rect x="99" y="21.8" width="21" height="3.2" rx="0.6" fill={`url(#${goldId}-e)`} />
        {/* X */}
        <path
          d="M134 7L141.4 15.8L133.6 25H137.7L143.5 18.1L149.3 25H153.4L145.6 15.8L153 7H149L143.5 13.6L138 7H134Z"
          fill="#F5F2ED"
        />
        {/* O */}
        <path
          d="M175.5 6.7C169.8 6.7 166 10.4 166 16C166 21.6 169.8 25.3 175.5 25.3C181.2 25.3 185 21.6 185 16C185 10.4 181.2 6.7 175.5 6.7ZM175.5 9.7C179.4 9.7 181.6 12.3 181.6 16C181.6 19.7 179.4 22.3 175.5 22.3C171.6 22.3 169.4 19.7 169.4 16C169.4 12.3 171.6 9.7 175.5 9.7Z"
          fill="#F5F2ED"
        />
        {/* N */}
        <path
          d="M199 25H202.2V12.5L213.3 25H216.5V7H213.3V19.4L202.3 7H199V25Z"
          fill="#F5F2ED"
        />
        {/* Sub-tagline */}
        <text
          x="110"
          y="41"
          textAnchor="middle"
          fill="#9E9890"
          fontSize="8.5"
          fontWeight="500"
          letterSpacing="4.6"
          fontFamily="var(--font-sans), sans-serif"
        >
          BUILD · INNOVATE · GROW
        </text>
      </svg>
    </span>
  );
}
