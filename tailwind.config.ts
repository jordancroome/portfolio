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
        primary: {
          DEFAULT: "var(--token-color-primary)",
          hover: "var(--token-color-primary-hover)",
          foreground: "var(--token-color-primary-foreground)",
        },
        background: "var(--token-color-background)",
        surface: {
          DEFAULT: "var(--token-color-surface)",
          elevated: "var(--token-color-surface-elevated)",
        },
        border: "var(--token-color-border)",
        text: {
          primary: "var(--token-color-text-primary)",
          secondary: "var(--token-color-text-secondary)",
          muted: "var(--token-color-text-muted)",
        },
      },
      fontFamily: {
        sans: ["var(--token-typography-font-sans)"],
        mono: ["var(--token-typography-font-mono)"],
        display: ["var(--token-typography-font-display)"],
      },
      borderRadius: {
        none: "var(--token-radius-none)",
        sm: "var(--token-radius-sm)",
        DEFAULT: "var(--token-radius-md)",
        md: "var(--token-radius-md)",
        lg: "var(--token-radius-lg)",
        xl: "var(--token-radius-xl)",
        "2xl": "var(--token-radius-2xl)",
        full: "var(--token-radius-full)",
      },
      boxShadow: {
        sm: "var(--token-shadow-sm)",
        DEFAULT: "var(--token-shadow-md)",
        md: "var(--token-shadow-md)",
        lg: "var(--token-shadow-lg)",
        xl: "var(--token-shadow-xl)",
        glow: "var(--token-shadow-glow)",
      },
    },
  },
  plugins: [],
};

export default config;
