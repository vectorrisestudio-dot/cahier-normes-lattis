import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ardoise: {
          900: "#141923",
          800: "#1B2230",
        },
        cobalt: "#2563EB",
        beton: "#F4F5F7",
        tech: "#94A3B8",
        ligne: "#2A3242",
      },
      fontFamily: {
        // Futura en priorité (macOS / iOS / Office), puis Jost (next/font) comme
        // équivalent géométrique pour garantir un rendu net partout.
        sans: [
          "Futura",
          '"Futura PT"',
          '"Futura Medium"',
          "var(--font-jost)",
          "Jost",
          "Questrial",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tech: "0.16em",
      },
      transitionTimingFunction: {
        precise: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
