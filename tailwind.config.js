/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#091C3A',
          900: '#0D2952',
          800: '#0F3061',
          700: '#123970',
          600: '#184686',
          500: '#2B5A9E',
          100: '#E3EAF5',
        },
        cream: {
          50: '#FFFCF5',
          100: '#FFF6E6',
          200: '#F7EBD5',
          300: '#EEDAB8',
        },
        amberpop: {
          DEFAULT: '#F28C28',
          light: '#F9B05C',
          dark: '#D47112',
        },
        ink: {
          DEFAULT: '#0E1C33',
          soft: '#3B4963',
        },
        sealred: {
          DEFAULT: '#D12B2B',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        pop: '0 6px 0 #091C3A',
        'pop-sm': '0 4px 0 #091C3A',
        'pop-cream': '0 6px 0 rgba(255, 246, 230, 0.2)',
      },
    },
  },
  plugins: [],
}
