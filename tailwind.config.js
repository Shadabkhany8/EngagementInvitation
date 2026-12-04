/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#0B3D2E',
          dark: '#06261C',
          rich: '#11523E',
          soft: '#1A6B52',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3DF99',
          bright: '#E8C55A',
          dark: '#A6831B',
        },
        cream: {
          DEFAULT: '#FDF6E3',
          warm: '#F7EBD0',
          soft: '#FFFBF0',
        },
        rosegold: {
          DEFAULT: '#D49B94',
          light: '#EED2CD',
          deep: '#B76E79',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      backgroundImage: {
        'emerald-radial':
          'radial-gradient(circle at top center, #135A44 0%, #0B3D2E 45%, #06261C 100%)',
        'gold-shimmer':
          'linear-gradient(135deg, #A6831B 0%, #D4AF37 35%, #F6E5A8 50%, #D4AF37 65%, #A6831B 100%)',
      },
      boxShadow: {
        gold: '0 0 25px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 10px 40px -10px rgba(212, 175, 55, 0.35)',
        glass: '0 8px 32px 0 rgba(4, 24, 18, 0.45)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse-slow': 'spin 36s linear infinite reverse',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.03)' },
        },
      },
    },
  },
  plugins: [],
};
