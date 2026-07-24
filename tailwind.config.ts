import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#E8EEF4",
          100: "#C5D4E3",
          200: "#9FB8CF",
          300: "#799BBB",
          400: "#5A85AB",
          500: "#3B709B",
          600: "#2C5A82",
          700: "#1D4264",
          800: "#162F49",
          900: "#102A43",
          950: "#0A1C2E",
        },
      },
      fontFamily: {
        manrope: ["Manrope", "system-ui", "sans-serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};

export default config;
