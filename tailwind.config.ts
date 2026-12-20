import type { Config } from "tailwindcss";

// Дизайн-токены светлой темы: контраст текста не ниже AAA (7:1), зоны нажатия ≥ 48 px.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f1f5f9",
        surface: "#ffffff",
        ink: "#0f172a",
        body: "#334155",
        muted: "#42506b",
        line: "#cbd5e1",
        accent: {
          DEFAULT: "#1e3a5f",
          hover: "#152c4a",
          soft: "#e3edf7",
          contrast: "#ffffff",
        },
        warn: {
          bg: "#fef3c7",
          border: "#d97706",
          text: "#78350f",
        },
        footer: "#1e293b",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      fontSize: {
        base: ["18px", { lineHeight: "1.55" }],
        lead: ["20px", { lineHeight: "1.5" }],
      },
      borderRadius: {
        md: "0.75rem",
        lg: "1rem",
        xl: "1.25rem",
      },
      minHeight: {
        touch: "48px",
      },
      minWidth: {
        touch: "48px",
      },
      maxWidth: {
        page: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
