import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mysteria: "#1b1938",
        lavender: "#cbb7fb",
        charcoal: "#292827",
        cream: "#e9e5dd",
        parchment: "#dcd7d3",
        amethyst: "#714cb6",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-messina-mono)", "monospace"],
      },
      lineHeight: {
        display: "0.96",
        body: "1.50",
      },
      borderRadius: {
        sm: "8px",
        md: "16px",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
