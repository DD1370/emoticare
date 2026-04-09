/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // ← important! enables toggling with a 'dark' class
  theme: {
    extend: {},
  },
  plugins: [],
}