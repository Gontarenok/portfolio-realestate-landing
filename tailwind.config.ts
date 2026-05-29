import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7fc",
          100: "#dceef8",
          200: "#b8ddf0",
          300: "#85c4e4",
          400: "#4fa5d4",
          500: "#2d87bc",
          600: "#1f6b9e",
          700: "#1a5680",
          800: "#19486a",
          900: "#1a3d58",
          950: "#112739",
        },
        accent: {
          warm: "#e8a87c",
          gold: "#d4a574",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(17, 39, 57, 0.08)",
        elevated: "0 12px 40px -8px rgba(17, 39, 57, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
