/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ee",
          100: "#e7f3ea",
          200: "#bbd8c2",
          600: "#16a34a",
          700: "#15803d",
          800: "#14532d",
          900: "#0d3b26",
        },
        sand: {
          50: "#fbfaf7",
          100: "#f6f1e3",
          200: "#eee7d6",
          300: "#ddd5bd",
          500: "#9a8f6d",
          600: "#d97706",
          700: "#92400e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
