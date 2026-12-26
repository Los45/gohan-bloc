/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dongker: {
          950: '#070E1B',
          900: '#0B1629',
          800: '#10213E',
          700: '#162D54',
          600: '#1F3E70',
          500: '#2D5491',
        },
        washi: {
          50: '#FAF8F3',
          100: '#F2ECE1',
          200: '#E5DCCB',
          300: '#CFC3AD',
        },
        hanko: {
          DEFAULT: '#B83227',
          dark: '#8E2219',
        },
        brass: {
          DEFAULT: '#C9A96E',
          light: '#DFC592',
        },
        stone: {
          muted: '#8D98A8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Shippori Mincho"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-navy':
          'radial-gradient(ellipse at 50% 0%, #162D54 0%, #0B1629 55%, #070E1B 100%)',
      },
    },
  },
  plugins: [],
}
