// @type {import('tailwindcss').Config}
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // ← This is the crucial line for theme switching
  theme: {
    extend: {},
  },
  plugins: [],
}