/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./public/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#a855f7",
          "purple-dark": "#9333ea",
          "purple-light": "#c084fc",
	  blue: "#5865f2",
          green: "#22c55e",
          "green-dark": "#16a34a",
          orange: "#f97316",
          yellow: "#fbbf24",
          cyan: "#38bdf8",
          red: "#ef4444",
          dark: "#0f0f12",
          panel: "#1e1f22",
          border: "#2b2d31"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
};
