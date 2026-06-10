/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep navy / ink — the Marsa "sea at night"
        ink: {
          900: '#0A0E2A',
          800: '#0C1030',
          700: '#141A4D',
          600: '#1B2057',
          500: '#252C6B',
          400: '#39407F',
        },
        // Azure / sky — the logo glow & primary action
        azure: {
          600: '#3A7BC8',
          500: '#4A90D9',
          400: '#5B9BE0',
          300: '#7FB4EC',
        },
        // Teal / cyan — stats & "alive" accents
        teal: {
          500: '#5FB8B8',
          400: '#6FC6C6',
          300: '#86D6D6',
        },
        // Soft gold — sparing title chips / "approved" warmth
        gold: {
          600: '#A8923F',
          500: '#C2A85A',
          400: '#D6BE74',
        },
        // Lavender / periwinkle — light surfaces
        lav: {
          50: '#F2F4FB',
          100: '#E9ECF7',
          200: '#D6DAF0',
          300: '#C9CEE9',
          400: '#AEB5DC',
        },
      },
      fontFamily: {
        display: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
        body: ['Tajawal', 'Cairo', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        card: '0 18px 40px -20px rgba(10, 14, 42, 0.45)',
        glow: '0 0 0 1px rgba(91,155,224,0.25), 0 12px 36px -12px rgba(74,144,217,0.55)',
        phone: '0 40px 90px -30px rgba(10,14,42,0.65), 0 0 0 1px rgba(255,255,255,0.04)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 1.6s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.22,1,0.36,1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
