import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#EABF35",
        secondary: "#243B2E",
        accent: "#526B50",
        background: "#F2F3EA",
        card: "#FFFFFF",
      },
    },
  },
  plugins: [],
};

export default config;
