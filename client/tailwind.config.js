/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Lilita One'", "cursive"],
        body: ["'Nunito'", "sans-serif"],
      },
      colors: {
        candy: {
          pink: "#FF6B9D",
          yellow: "#FFD93D",
          mint: "#6BCB77",
          blue: "#4D96FF",
          purple: "#C77DFF",
          orange: "#FF9F1C",
        },
        vault: {
          dark: "#1A1A2E",
          card: "#16213E",
          border: "#0F3460",
        },
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        wiggle: "wiggle 0.5s ease-in-out",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
