import type { Config } from "tailwindcss";

/**
 * "The Casebook" — an old firm's ledger kept by a scholar.
 * Iron-gall ink on parchment, leather-bound panels, brass fittings,
 * one turmeric mark for the claim, and a little maroon and kolam here and there.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F3EAD6",
        sheet: "#FBF6EA",
        ink: "#26190F",
        slate: "#6A5643",
        stone: "#D5C29C",
        stonedim: "#EADDC0",
        mark: "#E2A43A",
        panel: "#2A1B13",
        maroon: "#7A2230",
        brass: "#B08A4E",
        verdigris: "#3F6B5E",
        leather: "#4A2A1C",
      },
      fontFamily: {
        display: ["'Fraunces Variable'", "Georgia", "serif"],
        sans: ["'EB Garamond Variable'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
        fell: ["'Courier Prime'", "'Courier New'", "monospace"],
      },
      fontSize: {
        micro: ["0.84rem", { lineHeight: "1.4" }],
        small: ["0.98rem", { lineHeight: "1.5" }],
        base: ["1.1875rem", { lineHeight: "1.6" }],
        lead: ["1.375rem", { lineHeight: "1.48" }],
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
