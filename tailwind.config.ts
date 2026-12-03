import type { Config } from "tailwindcss";

/**
 * Design tokens: "Chennai marigold meets Liffey blue".
 * paper / surface / ink / muted / line are warm neutrals.
 * accent (Liffey blue) is the working colour on light surfaces.
 * accentSoft (marigold) is the signature colour, used sparingly and on navy.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F1EA",
        surface: "#FBFAF6",
        ink: "#10151C",
        muted: "#5E646D",
        line: "#DCD6CA",
        navy: "#0B1622",
        navy2: "#132233",
        accent: "#2B5A87",
        accentSoft: "#E8A33D",
        marigold: "#E8A33D",
        mist: "#9DB6D3",
      },
      fontFamily: {
        display: ["'Fraunces Variable'", "Georgia", "serif"],
        body: ["'Inter Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        card: "14px",
      },
      maxWidth: {
        page: "78rem",
      },
    },
  },
  plugins: [],
};
export default config;
