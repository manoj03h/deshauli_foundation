import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Core theme: एक जगह बदलिए, पूरी साइट का रंग बदल जाएगा
        forest: { DEFAULT: "#14452F", light: "#1F6B49", dark: "#0C2D1F" },
        marigold: { DEFAULT: "#F0A22E", dark: "#C9811A", soft: "#FCEBC8" },
        paper: "#F6F8F3",
        ink: "#1B2620",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
