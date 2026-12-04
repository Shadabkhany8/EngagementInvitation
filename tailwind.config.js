/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#092C22',
          dark: '#051F18',
          rich: '#0F3E31',
          soft: '#1B5E4A',
        },
        gold: {
          DEFAULT: '#C9A24D',
          light: '#F2DEAA',
          bright: '#E6C77A',
          dark: '#8F6B24',
        },
        cream: {
          DEFAULT: '#FAF3E6',
          warm: '#F2E5CF',
          soft: '#FFFDF8',
        },
        rosegold: {
          DEFAULT: '#D8A7A1',
          light: '#EED5D0',
          deep: '#9E636A',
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
          'radial-gradient(ellipse at top center, #134B3B 0%, #092C22 48%, #041913 100%)',
        'ivory-radial':
          'radial-gradient(circle at top center, #FFFDF8 0%, #FAF3E6 55%, #F1E3CB 100%)',
        'gold-shimmer':
          'linear-gradient(135deg, #9C782B 0%, #C9A24D 30%, #F7E8BD 50%, #C9A24D 70%, #9C782B 100%)',
      },
      boxShadow: {
        gold: '0 8px 30px -6px rgba(201, 162, 77, 0.28)',
        'gold-lg': '0 14px 44px -8px rgba(201, 162, 77, 0.42)',
        glass: '0 20px 50px -12px rgba(3, 18, 13, 0.65)',
        ivory: '0 24px 60px -18px rgba(9, 44, 34, 0.22)',
      },
      animation: {
        'spin-slow': 'spin 36s linear infinite',
        'spin-reverse-slow': 'spin 48s linear infinite reverse',
        'pulse-gold': 'pulseGold 3.4s ease-in-out infinite',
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
