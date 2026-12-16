import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        df: {
          sage: '#6F9451',
          forest: '#4A6336',
          deep: '#354926',
          terracotta: '#AE633F',
          crimson: '#B8292F',
          hero: '#141414',
          charcoal: '#2F2E2E',
          cream: '#F1F0EF',
          ink: '#1C1B19',
          body: '#4A4846',
          muted: '#78746F',
        },
      },
      fontFamily: {
        condensed: ['var(--font-oswald)', 'Arial Narrow', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      maxWidth: {
        editorial: '1040px',
        wide: '1160px',
      },
      boxShadow: {
        editorial: '0 14px 36px rgba(20, 20, 20, 0.08)',
        panel: '0 18px 42px rgba(20, 20, 20, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
