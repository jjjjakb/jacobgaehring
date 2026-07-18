import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F5F4F0",
        surface: "#FFFFFF",
        ink: "#161613",
        ink2: "#55554D",
        mut: "#8B8B80",
        line: "#E4E3DC",
        accent: "#C2542B",
        // legacy aliases kept for deep pages still on the old tokens
        carbon: "#161613",
        paper: "#F5F4F0",
        graphite: "#222220",
        mid: "#8B8B80",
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
