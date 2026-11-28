/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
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
