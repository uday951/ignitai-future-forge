/*
 * Build notes for ignivance.in. Everything here describes this codebase as it is.
 * The measurements block is copied from `next build` output; re-run and update it after big changes.
 */

export interface BuildDecision {
  id: string;
  area: "Design" | "Engineering" | "Search";
  title: string;
  decision: string;
  reason: string;
}

export const buildMeasurements = {
  measuredOn: "2026-11-29",
  source: "next build (Next.js 14.2.35), production mode",
  sharedFirstLoadJs: "87.3 kB",
  routes: [
    { route: "/ (homepage with the spark)", firstLoadJs: "179 kB" },
    { route: "/services", firstLoadJs: "160 kB" },
    { route: "/contact", firstLoadJs: "156 kB" },
    { route: "/projects", firstLoadJs: "111 kB" },
    { route: "/projects/[slug]", firstLoadJs: "101 kB" },
  ],
  webFonts: "2 families (Space Grotesk, and IBM Plex Mono for code snippets), self-hosted at build time",
  clientComponents: "Navigation, smooth scrolling, the spark, the homepage interactive sections (live build, device stage, plan builder, receipt, tab switcher), filters and the forms. Everything else renders on the server.",
};

export const buildDecisions: BuildDecision[] = [
  {
    id: "story",
    area: "Design",
    title: "One spark from top to bottom",
    decision:
      "The orange dot of our logo leaves the navigation, travels down the homepage and lands back in the footer wordmark. On the way it lights up each section's interactive piece.",
    reason: "One simple character ties the page together without scenery or heavy graphics.",
  },
  {
    id: "palette",
    area: "Design",
    title: "White pages, ink and one warm colour",
    decision: "Mostly white and warm paper, deep ink for headings and one dark band, and ember orange used sparingly for the spark and actions.",
    reason: "When the accent colour is rare, the spark and the buttons are easy to find.",
  },
  {
    id: "type",
    area: "Design",
    title: "One natural typeface",
    decision: "One grotesque, Space Grotesk, for headlines and text, with one ember accent word per headline. Fonts are served from our own domain.",
    reason: "A single typeface with character reads as a brand, not a template, and keeps every page consistent.",
  },
  {
    id: "real-work",
    area: "Design",
    title: "Real screenshots, not mock-ups",
    decision: "The device stage and the tab switcher show full-page screenshots of live client sites, with notes on what is visible there.",
    reason: "Visitors can check the work themselves instead of trusting a claim.",
  },
  {
    id: "timelines",
    area: "Engineering",
    title: "The spark follows the reader",
    decision:
      "The spark's path is built from marked stations on the page and redrawn when the layout changes. It always sits where the path crosses the middle of the screen, and lights a section when it reaches it. Lenis smooths scrolling without blocking it.",
    reason: "The motion is tied to reading, so it never runs ahead of the visitor or hides content.",
  },
  {
    id: "accessible",
    area: "Engineering",
    title: "Content first, motion second",
    decision:
      "All text is real HTML that loads before any animation. Visitors who ask for reduced motion get every section in its finished state, and every interaction works with a keyboard and a touch screen.",
    reason: "Nobody has to sit through an animation to read what we do.",
  },
  {
    id: "forms",
    area: "Engineering",
    title: "A form that never loses a message",
    decision:
      "The contact form checks each field, keeps your text if sending fails, works without JavaScript, and only reports success when the message was delivered.",
    reason: "A lost enquiry costs more than an honest error message.",
  },
  {
    id: "structured-data",
    area: "Search",
    title: "Structured data from the same content",
    decision:
      "Organisation, service, breadcrumb, FAQ, article and project data are generated from the same files that render each page.",
    reason: "When the page text changes, the search data changes with it.",
  },
];
