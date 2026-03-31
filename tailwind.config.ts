import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Arial", "system-ui", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#f0f4ff",
          100: "#dce8ff",
          200: "#b9d1ff",
          500: "#3b5fc0",
          700: "#2a449a",
          900: "#1a2d6b",
        },
        muted: {
          DEFAULT: "#f3f4f6",
          foreground: "#6b7280",
        },
        border: "#e5e7eb",
        card: "#ffffff",
        accent: {
          DEFAULT: "#fef3c7",
          foreground: "#92400e",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
