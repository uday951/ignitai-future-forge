/*
 * Technologies shown in the homepage "digital ecosystem" section.
 * Each entry sits on one of the glowing icons in tech-network.webp: x and y are the icon's centre
 * as a percent of the photo. Change a position here if the photo is replaced.
 */
export interface Technology {
  name: string;
  tools: string[];
  text: string;
  x: number;
  y: number;
}

export const technologies: Technology[] = [
  { name: "Databases", tools: ["MongoDB", "PostgreSQL"], text: "Reliable storage for apps, CRMs, catalogues and reports.", x: 21.1, y: 40.5 },
  { name: "Web", tools: ["React", "Next.js", "TypeScript"], text: "Fast, search-friendly websites and web applications.", x: 35.5, y: 25.5 },
  { name: "Automation", tools: ["n8n", "Webhooks", "Zoho"], text: "Workflows that move data between your tools without copy and paste.", x: 41.3, y: 55 },
  { name: "AI", tools: ["Claude", "OpenAI", "LangChain"], text: "Assistants and agents grounded in your own data.", x: 57.5, y: 38 },
  { name: "Cloud", tools: ["Vercel", "AWS", "Firebase"], text: "Hosting that scales with traffic and stays online.", x: 72.8, y: 21 },
  { name: "Mobile", tools: ["Flutter", "React Native"], text: "One codebase for Android and iOS apps.", x: 83.4, y: 35.5 },
  { name: "Back end", tools: ["Node.js", "REST APIs"], text: "APIs and services that power apps, payments and integrations.", x: 76.2, y: 57.5 },
  { name: "Analytics", tools: ["Google Analytics 4", "Search Console", "Looker Studio"], text: "Tracking and reports that show what brings in enquiries.", x: 94.2, y: 46.5 },
];
