/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f1f8f3',
          100: '#e1f0e5',
          200: '#c4e1ce',
          300: '#9bcdaa',
          400: '#6fb584',
          500: '#4b9b68',
          600: '#367f53',
          700: '#2d6545',
          800: '#25513a',
          900: '#1e3d2e',
        },
        skin: {
          oily:        '#fde68a',
          dry:         '#bfdbfe',
          sensitive:   '#fecaca',
          combination: '#d9f99d',
          normal:      '#d1fae5',
        },
        flag: {
          beneficial: '#16a34a',
          neutral:    '#6b7280',
          caution:    '#d97706',
          avoid:      '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
