/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}",
    "./index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        'shabnam': ['Shabnam', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
