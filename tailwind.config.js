/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#051A4D',
          900: '#07246B',
          800: '#032E8A',
          700: '#0038A8',
          600: '#0D4AC2',
          500: '#1D61E0',
          100: '#E2ECFF',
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
          DEFAULT: '#0D1C3D',
          soft: '#3A4A6B',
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
        pop: '0 6px 0 #051A4D',
        'pop-sm': '0 4px 0 #051A4D',
        'pop-cream': '0 6px 0 rgba(255, 246, 230, 0.2)',
      },
    },
  },
  plugins: [],
}
