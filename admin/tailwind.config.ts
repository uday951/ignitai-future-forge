import type { Config } from "tailwindcss";

const c = (rgb: string) => `rgb(${rgb} / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: c("16 32 74"), deep: c("9 20 51"), 2: c("31 52 104") },
        text: c("20 27 45"),
        muted: c("94 102 121"),
        paper: { DEFAULT: c("255 255 255"), 2: c("247 246 242"), 3: c("238 236 229") },
        mist: c("233 237 245"),
        ember: { DEFAULT: c("242 84 27"), strong: c("210 64 14"), soft: c("255 122 69") },
        line: { DEFAULT: c("230 232 238"), strong: c("200 205 216") },
        ok: c("31 128 80"),
        warn: c("176 112 0"),
        danger: c("180 35 24"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      borderRadius: { DEFAULT: "8px", card: "14px" },
      boxShadow: { lift: "0 18px 50px -24px rgb(16 32 74 / 0.30)" },
    },
  },
  plugins: [],
};
export default config;
