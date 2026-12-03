/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eff2ff',
          100: '#dbe2fc',
          200: '#bfcdf8',
          300: '#9faff1',
          400: '#788ced',
          500: '#546be0',
          600: '#364fc7',
          700: '#2b40a4',
          800: '#26367d',
          900: '#1c254b',
        },
        canvas: '#f6f7fa',
        skin: {
          oily:        '#fde68a',
          dry:         '#bfcdf8',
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
