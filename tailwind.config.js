/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        paper: "#F3F5F7",
        ink: "#141A2E",
        indigo: {
          50: "#EEF0FC",
          100: "#DDE1F9",
          200: "#B9C0F2",
          400: "#5C64D6",
          500: "#4038B8",
          600: "#332C97",
          700: "#272179",
          900: "#161342",
        },
        emerald: {
          50: "#EAF6EE",
          500: "#1E7A4C",
          600: "#166139",
        },
        amber: {
          50: "#FBF2E4",
          500: "#B4761F",
          600: "#8F5C15",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,26,46,0.04), 0 8px 24px rgba(20,26,46,0.06)",
        cardHover: "0 4px 10px rgba(20,26,46,0.06), 0 16px 40px rgba(20,26,46,0.10)",
      },
    },
  },
  plugins: [],
};
