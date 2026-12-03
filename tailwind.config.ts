import type { Config } from "tailwindcss";

/**
 * "Marked Up" — an auditor's document.
 * Ink on paper, with one signal colour used only as a highlighter mark.
 * Nothing else in the system is allowed to be yellow.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        sheet: "#FFFFFF",
        ink: "#000000",
        slate: "#5B6168",
        stone: "#E4E3DD",
        stonedim: "#F0EFEA",
        mark: "#FFE24A",
        panel: "#101010",
      },
      fontFamily: {
        display: ["'Bricolage Grotesque Variable'", "system-ui", "sans-serif"],
        sans: ["'IBM Plex Sans Variable'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      fontSize: {
        micro: ["0.75rem", { lineHeight: "1.4" }],
        small: ["0.875rem", { lineHeight: "1.55" }],
        base: ["1.0625rem", { lineHeight: "1.62" }],
        lead: ["1.25rem", { lineHeight: "1.5" }],
      },
      maxWidth: { page: "80rem", read: "34rem" },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        inout: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
