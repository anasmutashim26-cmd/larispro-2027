/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        canvas: '#F6F8F7',
        emeraldBrand: {
          DEFAULT: '#0F6E4A',
          dark: '#0B5337',
          soft: '#ECFDF5',
          border: '#A7F3D0',
        },
        goldBrand: {
          DEFAULT: '#D97706',
          dark: '#B45309',
          soft: '#FFFBEB',
          border: '#FDE68A',
        }
      }
    },
  },
  plugins: [],
}