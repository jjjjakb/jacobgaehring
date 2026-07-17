import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#0A0A09",
        paper: "#F2F0E9",
        graphite: "#222220",
        mid: "#A8A8A0",
        line: "#393936",
        accent: "#FF4D22",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "Archivo", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tight: "-0.02em",
        label: "0.08em",
      },
      lineHeight: {
        none: "0.9",
        tight: "1.05",
      },
      maxWidth: {
        prose: "68ch",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
