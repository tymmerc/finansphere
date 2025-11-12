import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050114',
        foreground: '#F4F3FF',
        primary: {
          DEFAULT: '#7C3AED',
          foreground: '#F8F0FF',
        },
        secondary: {
          DEFAULT: '#1E1B4B',
          foreground: '#E0E7FF',
        },
        accent: '#06B6D4',
        budget: '#A855F7',
        invest: '#2563EB',
        automation: '#10B981',
        news: '#F472B6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 10px 40px rgba(124, 58, 237, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
