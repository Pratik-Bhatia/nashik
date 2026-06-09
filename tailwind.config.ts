import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E66D00', // Saffron
          50: '#FFF8F2',
          100: '#FFEEDD',
          200: '#FFD7B3',
          300: '#FFAE66',
          400: '#FF881A',
          500: '#E66D00',
          600: '#B35100',
          700: '#803600',
          800: '#4D1D00',
          900: '#260B00',
        },
        secondary: {
          DEFAULT: '#0F0F10', // Deep charcoal carbon
          50: '#F9F9FA',
          100: '#EAEAEB',
          200: '#D5D5D8',
          300: '#A9AAB2',
          400: '#7B7C85',
          500: '#52535B',
          600: '#3D3E45',
          700: '#2A2A2E',
          800: '#151518',
          900: '#0F0F10',
        },
        gold: {
          50: '#FFFDF0',
          100: '#FFF9D6',
          400: '#F9D13B',
          500: '#E6B800', // Auspicious gold
          600: '#B38F00',
        },
        surface: '#FBFBFB',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Noto Serif Devanagari', 'Georgia', 'serif'], // Rich headings
      },
      fontSize: {
        'fluid-hero': 'clamp(2.5rem, 5vw + 1rem, 5rem)',
        'fluid-h1': 'clamp(2rem, 4vw + 1rem, 3.5rem)',
        'fluid-h2': 'clamp(1.5rem, 3vw + 1rem, 2.5rem)',
        'fluid-h3': 'clamp(1.25rem, 2vw + 0.5rem, 1.75rem)',
      },
      animation: {
        'marquee-slow': 'marquee 45s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
