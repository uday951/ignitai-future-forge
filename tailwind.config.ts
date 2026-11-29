import type { Config } from "tailwindcss";

/*
 * Ignivance "Spark" design tokens. Colours are rgb channels so opacity modifiers work (bg-ink/80).
 * The older names (forest, cream, gold ...) are kept as aliases of the new palette so every
 * page picks up the new look without a rewrite.
 */
const c = (rgb: string) => `rgb(${rgb} / <alpha-value>)`;

const ink = c("16 32 74"); // #10204A
const inkDeep = c("9 20 51"); // #091433
const ink2 = c("31 52 104"); // #1F3468
const text = c("20 27 45"); // #141B2D
const muted = c("94 102 121"); // #5E6679
const paper = c("255 255 255");
const paper2 = c("247 246 242"); // #F7F6F2
const paper3 = c("238 236 229"); // #EEECE5
const mist = c("233 237 245"); // #E9EDF5
const ember = c("242 84 27"); // #F2541B  spark, decor, large text
const emberStrong = c("210 64 14"); // #D2400E  buttons and small text on white (4.7:1)
const emberSoft = c("255 122 69"); // #FF7A45  accents on ink (6.1:1)

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: ink, deep: inkDeep, 2: ink2, 3: muted },
        text,
        muted,
        paper: { DEFAULT: paper, 2: paper2, 3: paper3 },
        mist,
        ember: { DEFAULT: ember, strong: emberStrong, soft: emberSoft },
        ok: c("31 157 97"),
        line: { DEFAULT: c("230 232 238"), strong: c("200 205 216") },
        accent: { DEFAULT: emberStrong, strong: c("180 54 10"), ink: paper },
        danger: c("180 35 24"),
        success: c("31 128 80"),
        // Aliases from the previous palette
        forest: ink,
        deep: ink2,
        sage: c("138 147 168"),
        soft: mist,
        cream: paper2,
        sand: paper3,
        charcoal: text,
        gold: emberSoft,
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "-apple-system", "\"Segoe UI\"", "Roboto", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      maxWidth: {
        site: "75rem",
        prose: "40rem",
      },
      borderRadius: {
        DEFAULT: "8px",
        sm: "6px",
        md: "10px",
        card: "16px",
        frame: "24px",
      },
      boxShadow: {
        lift: "0 24px 60px -24px rgb(16 32 74 / 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
