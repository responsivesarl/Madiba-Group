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
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8D48B",
          dark: "#9B7A2E",
        },
        navy: {
          DEFAULT: "#1A1A2E",
          light: "#252545",
          dark: "#0D0D1A",
        },
        cream: {
          DEFAULT: "#F5F0E8",
          dark: "#E8E0CC",
        },
        forest: "#2D6A4F",
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
