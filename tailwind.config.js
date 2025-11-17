/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      spacing: {
        18: '4.5rem', // <-- FIX untuk w-18 h-18
      },
    },
  },
  plugins: [],
}
