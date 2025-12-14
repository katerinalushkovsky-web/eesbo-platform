import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        DEFAULT: "1rem",
        lg: "1.25rem",
        md: "1rem",
        sm: "0.85rem",
      },
      boxShadow: {
        "mac-soft": "0 20px 50px rgba(15, 23, 42, 0.08)",
        "mac-inset": "inset 0 1px 0 rgba(255, 255, 255, 0.6)",
      },
      colors: {
        background: "#f5f5f7",
        foreground: "#111827",
        surface: "#ffffff",
        muted: "#e5e7eb",
        accent: "#dfe3f0",
        primary: {
          DEFAULT: "#5c6fb1",
          foreground: "#f5f7ff",
        },
        secondary: {
          DEFAULT: "#9ba3c7",
          foreground: "#111827",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config

