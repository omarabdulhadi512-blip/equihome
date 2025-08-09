/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F6F8FF",
          100: "#EEF2FF",
          200: "#D9E1FF",
          500: "#6C8AF0",
          700: "#3156C8",
          800: "#2B49B3",
        },
        ink: { 950: "#0B1228" }
      },
      boxShadow: { soft: "0 10px 30px rgba(49,86,200,.15)" }
    },
  },
  plugins: [],
}