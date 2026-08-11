// tailwind.config.cjs
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,md,mdx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#111111",
          700: "#2a2a2a",
          800: "#1e1e1e",
          900: "#121212",
          950: "#0a0a0a",
        },
        "forest-green": {
          DEFAULT: "#10b981", // Emerald/forest-green base for contrast
          500: "#10b981",
        },
      },
      spacing: {
        6: "0.375rem",
        12: "0.75rem",
        16: "1rem",
        20: "1.25rem",
      },
      borderRadius: {
        xl: "1rem",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        lg: "0 4px 12px rgba(0,0,0,0.3)",
        green: "0 0 10px #6ee7b7",
      },
    },
  },
  plugins: [],
};
