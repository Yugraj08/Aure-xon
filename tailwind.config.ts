import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/features/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        fold: 'var(--bg-fold)',
        elevated: 'var(--bg-elevated)',
        gold: {
          primary: 'var(--gold-primary)',
          bronze: 'var(--gold-bronze)',
          starlight: 'var(--starlight)',
        },
        pearl: 'var(--text-primary)',
        stone: 'var(--text-secondary)',
        taupe: 'var(--text-muted)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
