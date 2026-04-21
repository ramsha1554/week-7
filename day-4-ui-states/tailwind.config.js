/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: "#A7F3D0",
        peach: "#FFEDD5",
        bubblegum: "#FBCFE8",
        sky: "#BAE6FD",
      },
      fontFamily: {
        bubble: ['Quicksand', 'sans-serif'],
      },
      borderRadius: {
        'bubble': '3rem',
      }
    },
  },
  plugins: [],
}
