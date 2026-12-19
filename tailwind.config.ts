import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: "#F7F5F0",
        surface: "#FFFFFF",
        "linen-border": "#E5E0D5",
        pine: "#13221C",
        "pine-light": "#1C3028",
        "pine-border": "#2A4338",
        melon: "#D99B26",
        "melon-dark": "#B87E15",
        terracotta: "#C85A32",
        turquoise: "#2A7B76",
        "emerald-quiz": "#2E6F40",
        ink: "#16211D",
        "ink-muted": "#53615B",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(19, 34, 28, 0.04), 0 8px 24px -12px rgba(19, 34, 28, 0.08)",
        "editorial-lg": "0 12px 40px -16px rgba(19, 34, 28, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
