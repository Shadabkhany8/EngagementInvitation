/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          canvas: '#FAF3EE',
          paper: '#FFFDFB',
          blush: '#F4E8E1',
          warm: '#EFE0D7',
        },
        mauve: {
          DEFAULT: '#B48D86',
          light: '#DFC7C1',
          soft: '#CCA9A2',
          deep: '#8E6760',
          border: '#C8A7A0',
        },
        sage: {
          DEFAULT: '#5E7466',
          light: '#93A79A',
          soft: '#DDE5DF',
          deep: '#3D5245',
        },
        lavender: {
          DEFAULT: '#9E8AA8',
          light: '#D5C7DC',
          soft: '#EBE4F0',
        },
        gold: {
          DEFAULT: '#B68F56',
          light: '#DFC79C',
          bright: '#C8A46C',
          dark: '#8C6A38',
        },
        ink: {
          DEFAULT: '#342C27',
          soft: '#5E5149',
          muted: '#87766C',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Cormorant Garamond"', '"Noto Sans Devanagari"', 'serif'],
        script: ['"Great Vibes"', '"Noto Sans Devanagari"', 'cursive'],
        serif: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      backgroundImage: {
        'blush-radial':
          'radial-gradient(circle at top center, #FFFDFB 0%, #FAF3EE 45%, #F2E4DC 100%)',
        'mauve-shimmer':
          'linear-gradient(135deg, #9C756D 0%, #B89189 45%, #D1AEA6 60%, #9C756D 100%)',
        'gold-shimmer':
          'linear-gradient(135deg, #9E7944 0%, #C4A068 45%, #DFC69B 60%, #9E7944 100%)',
      },
      boxShadow: {
        card: '0 20px 50px -18px rgba(86, 62, 54, 0.16), 0 4px 16px -4px rgba(142, 103, 96, 0.10)',
        arch: '0 28px 70px -20px rgba(78, 55, 48, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        soft: '0 8px 24px -6px rgba(142, 103, 96, 0.18)',
      },
      animation: {
        'spin-slow': 'spin 34s linear infinite',
        'spin-reverse-slow': 'spin 44s linear infinite reverse',
      },
    },
  },
  plugins: [],
};
