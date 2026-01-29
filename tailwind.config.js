/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: '#EFF1F7',
        dark: '#1E1E1E',
        'text-secondary': '#5A6371',
        border: '#D0D8E5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        geist: ['Geist', 'sans-serif'],
      },
      fontSize: {
        'h1': ['70px', { lineHeight: '66px', letterSpacing: '-2.1px', fontWeight: '600' }],
        'h2': ['60px', { lineHeight: '62px', letterSpacing: '-1.8px', fontWeight: '600' }],
        'h3': ['48px', { lineHeight: '48px', letterSpacing: '-1.44px', fontWeight: '600' }],
        'h4': ['32px', { lineHeight: '36px', letterSpacing: '-0.32px', fontWeight: '600' }],
        'h5': ['24px', { lineHeight: '32px', letterSpacing: '-0.312px', fontWeight: '600' }],
        'h6': ['20px', { lineHeight: '26px', letterSpacing: '-0.36px', fontWeight: '600' }],
      },
      borderRadius: {
        'button': '24px',
      },
      maxWidth: {
        'content': '1520px',
      },
    },
  },
  plugins: [],
}
