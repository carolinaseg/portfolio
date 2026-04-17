/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0F0F0F",
        pink: "#D98CA4",
      },
    },
  },
  plugins: [],
};