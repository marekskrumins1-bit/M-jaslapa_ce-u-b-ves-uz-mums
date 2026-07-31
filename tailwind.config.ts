import type { Config } from "tailwindcss";

/**
 * BAUWER brand theme — industrial road-construction trust palette.
 * Dark asphalt greys, clean white surfaces, safety amber accent.
 */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#121416",
          soft: "#1c1f24",
        },
        asphalt: {
          DEFAULT: "#2a2f36",
          light: "#3a4149",
        },
        mist: "#f4f5f6",
        chalk: "#ffffff",
        steel: {
          DEFAULT: "#6b7280",
          dark: "#4b5563",
        },
        accent: {
          DEFAULT: "#e8921a",
          hover: "#f0a534",
          muted: "#c47a12",
        },
      },
      fontFamily: {
        display: [
          "var(--font-barlow)",
          "Barlow Condensed",
          "Arial Narrow",
          "sans-serif",
        ],
        sans: [
          "var(--font-source-sans)",
          "Source Sans 3",
          "Segoe UI",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.75rem, 6vw, 4.5rem)",
          { lineHeight: "0.95", letterSpacing: "0.04em", fontWeight: "700" },
        ],
        "display-lg": [
          "clamp(2rem, 4vw, 3rem)",
          { lineHeight: "1.05", letterSpacing: "0.03em", fontWeight: "700" },
        ],
      },
      maxWidth: {
        site: "72rem",
      },
      boxShadow: {
        header: "0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.25)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
