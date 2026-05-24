import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // deep orbital night — the background void seen from space
        space: {
          950: "#03060f",
          900: "#060b18",
          800: "#0a1222",
          700: "#101b30",
          600: "#182740",
          500: "#223451",
        },
        // orbit — azure blue, the primary coordination signal
        orbit: {
          600: "#2563eb",
          500: "#3b82f6",
          400: "#60a5fa",
          300: "#93c5fd",
        },
        // ion — cyan/ice, data, flows, information layer
        ion: {
          600: "#0891b2",
          500: "#06b6d4",
          400: "#22d3ee",
          300: "#67e8f9",
        },
        // solar — amber/gold, alerts, energy, mission-control highlights
        solar: {
          600: "#d97706",
          500: "#f59e0b",
          400: "#fbbf24",
          300: "#fcd34d",
        },
        // verdant — biosphere, life-support, "nominal" status green
        verdant: {
          600: "#059669",
          500: "#10b981",
          400: "#34d399",
          300: "#6ee7b7",
        },
        // steel — cool silver neutrals for text on the void
        steel: {
          50: "#f4f8fc",
          100: "#e4edf6",
          200: "#bccadd",
          300: "#8a9bb4",
          500: "#586781",
          700: "#33415a",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        orbitcard: "inset 0 1px 0 rgba(96,165,250,0.08), 0 24px 60px -28px rgba(0,0,0,0.92)",
        glow: "0 0 40px -8px rgba(59,130,246,0.55)",
        glowion: "0 0 36px -8px rgba(34,211,238,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
