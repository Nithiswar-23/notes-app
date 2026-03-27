/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        cream: "#faf7f2",
        parchment: "#f0ebe0",
        tan: "#e0d6c3",
        gold: "#c8a96e",
        amber: "#b8854a",
        rust: "#9b4f2e",
        espresso: "#3d2b1f",
        ink: "#1a1209",
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease forwards",
        "slide-up": "slideUp 0.25s ease forwards",
        "card-in": "cardIn 0.25s ease forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: {
          from: { opacity: 0, transform: "translateY(20px) scale(0.97)" },
          to: { opacity: 1, transform: "translateY(0) scale(1)" },
        },
        cardIn: {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
