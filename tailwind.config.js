/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'beige-base': '#FEFAE0',
        'olive-header': '#606C38',
        'choc-card': '#EECE9F',
        'silver-text': '#C0C0C0',
      },
    },
  },
  plugins: [],
}