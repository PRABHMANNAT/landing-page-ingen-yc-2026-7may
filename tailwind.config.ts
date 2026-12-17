import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1D161D",
        inkSoft: "rgba(29,22,29,0.6)",
        hairline: "rgba(29,22,29,0.15)",
        brand: {
          purple: "#df5b2d",
          deep: "#000000",
          lavender: "#FFC97C",
          tint: "#FFF4DD",
          soft: "#FFE2B8",
          bg: "#f5f5f7",
          ink: "#000000",
          muted: "#3A3A3A",
          subtle: "#5A5A5A",
          mute: "#535358",
          good: "#2F8D6E",
          bad: "#df5b2d",
          gold: "#FFC97C",
          azure: "#000000",
          magenta: "#df5b2d",
          mid: "#df5b2d",
        },
        forge: {
          cream: "#f5f5f7",
          cream2: "#F7F2E8",
          paper: "#f5f5f7",
          ink: "#000000",
          ink2: "#0A0A0A",
          mute: "#5A5A5A",
          line: "#EBE3D2",
          amber: "#FFC97C",
          amber2: "#FFB85C",
          amberSoft: "#FFE7BD",
          mint: "#FFC97C",
          mintSoft: "#FFF1D6",
          indigo: "#df5b2d",
          indigo2: "#df5b2d",
          indigoSoft: "#FBD8CD",
          peach: "#FFC97C",
          lavender: "#FFE2B8",
          salmon: "#df5b2d",
          yellow: "#FFC97C",
          yellowSoft: "#FFF4DD",
          night: "#000000",
          surface: "#0A0A0A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-body)", "Helvetica", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.03em",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        halftone:
          "radial-gradient(circle at 1px 1px, rgba(255,201,124,0.55) 1px, transparent 0)",
        "halftone-light":
          "radial-gradient(circle at 1px 1px, rgba(234,118,89,0.18) 1px, transparent 0)",
        diag:
          "repeating-linear-gradient(135deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 8px)",
      },
    },
  },
  plugins: [],
};

export default config;
