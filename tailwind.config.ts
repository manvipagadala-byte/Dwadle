import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "warm-white": "#FAF7F2",
        cream: "#F3ECDD",
        beige: "#E8DCC8",
        "warm-gray": "#8A8378",
        "muted-brown": "#6B5D4F",
        "ink-900": "#1C1A16",
        "ink-800": "#25221C",
        "ink-700": "#332F27",
        forest: { DEFAULT: "#3F5B4C", light: "#6F937F", dark: "#2C4237" },
        clay: { DEFAULT: "#3B6EA5", light: "#7BA3D1", dark: "#2A5480" },
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Public Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        soft: "0 2px 16px -4px rgba(60,50,35,0.10)",
        "soft-lg": "0 12px 40px -8px rgba(60,50,35,0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
