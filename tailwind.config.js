/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#10392E',
          dark: '#09221B',
          rich: '#1A4E40',
          soft: '#2D6B5B',
        },
        gold: {
          DEFAULT: '#DFC17B',
          light: '#F6E9C9',
          bright: '#ECD398',
          dark: '#B08C46',
        },
        cream: {
          DEFAULT: '#FAF4EA',
          warm: '#F1E6D2',
          soft: '#FFFDF9',
        },
        rosegold: {
          DEFAULT: '#D9A79C',
          light: '#F2DCD7',
          deep: '#B57A71',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Noto Sans Devanagari"', 'cursive'],
        serif: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      backgroundImage: {
        'emerald-radial':
          'radial-gradient(circle at top center, #184D3F 0%, #10392E 48%, #09221B 100%)',
        'gold-shimmer':
          'linear-gradient(135deg, #B08C46 0%, #DFC17B 35%, #F6E9C9 50%, #DFC17B 65%, #B08C46 100%)',
      },
      boxShadow: {
        gold: '0 0 25px rgba(223, 193, 123, 0.24)',
        'gold-lg': '0 10px 40px -10px rgba(223, 193, 123, 0.34)',
        glass: '0 8px 32px 0 rgba(9, 34, 27, 0.45)',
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
