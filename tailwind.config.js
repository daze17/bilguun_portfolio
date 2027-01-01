/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#e8e7ee",
        "primary-dark": "#0b0c10",
        ink: "#1a1524",
        "ink-dark": "#eceef2",
        signal: "var(--signal)",
        muted: "var(--muted)",
      },
      fontFamily: {
        display: [
          "var(--font-special-elite)",
          "Courier New",
          "ui-monospace",
          "monospace",
        ],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
