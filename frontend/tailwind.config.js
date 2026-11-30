/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Forest green (primary) — new design tokens
        brand: {
          50: "#f2f7f0",
          100: "#edf4ec",
          200: "#cbdcd0",
          600: "#238b5a",
          700: "#0f5b3b",
          800: "#0f5b3b",
          900: "#083b2a",
        },
        // Ivory / saffron accents — new design tokens
        sand: {
          50: "#f7f8f2",
          100: "#eef1e8",
          200: "#dfe6de",
          300: "#c9d6c9",
          400: "#f2bd5a",
          500: "#8a958d",
          600: "#e58a0a",
          700: "#b96d06",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Manrope", "DM Sans", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
        mono: ["DM Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(22, 54, 42, .09)",
        card: "0 7px 20px rgba(25, 64, 42, .05)",
        lift: "0 17px 32px rgba(25, 64, 42, .11)",
      },
    },
  },
  plugins: [],
};
