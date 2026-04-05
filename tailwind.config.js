/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red:      "#C0392B",
          "red-dark": "#96251f",
          "red-light": "#e04b3a",
          dark:     "#1a1a1a",
          gray:     "#4a4a4a",
          "gray-light": "#f5f5f5",
          "gray-mid":   "#e8e8e8",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body:    ["var(--font-body)",    "sans-serif"],
      },
    },
  },
  plugins: [],
};
