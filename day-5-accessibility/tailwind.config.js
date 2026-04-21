/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'high-contrast': {
          bg: "#000000",
          text: "#ffffff",
          primary: "#ffff00", // Yellow
          secondary: "#00ffff", // Cyan
          focus: "#ffffff",
        }
      },
      fontFamily: {
        accessible: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
