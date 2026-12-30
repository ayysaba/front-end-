/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans Georgian"', 'system-ui', 'sans-serif'],
      },
      colors: {
        tbc: {
          DEFAULT: '#00A3E0',
          dark: '#0077B6',
        },
      },
    },
  },
  plugins: [],
};
