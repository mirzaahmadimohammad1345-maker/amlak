/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A192F',
          950: '#07111F',
          900: '#0A192F',
          800: '#0F2340',
          700: '#16304F',
          600: '#20415F',
        },
        ivory: '#FAF9F6',
        champagne: {
          DEFAULT: '#C5A059',
          light: '#D9C08A',
          dark: '#A5843F',
        },
        ink: '#1A1A1B',
        muted: '#5B6472',
        surface: '#F4F4F2',
        mist: '#E9EFF4',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        label: '0.26em',
      },
      maxWidth: {
        shell: '1280px',
      },
      boxShadow: {
        card: '0 24px 60px -32px rgba(10, 25, 47, 0.35)',
        lift: '0 32px 70px -30px rgba(10, 25, 47, 0.45)',
        menu: '0 30px 60px -20px rgba(10, 25, 47, 0.35)',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translate3d(0, 18px, 0)' },
          to: { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'hero-zoom': {
          from: { transform: 'scale(1.03)' },
          to: { transform: 'scale(1)' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'progress-sweep': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(400%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-zoom': 'hero-zoom 2.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scroll-line': 'scroll-line 2.4s ease-in-out infinite',
        'fade-in': 'fade-in 0.4s ease-out both',
        'progress-sweep': 'progress-sweep 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};
