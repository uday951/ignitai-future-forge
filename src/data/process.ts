export interface ProcessPhase {
  step: string;
  name: string;
  duration: string;
  tagline: string;
  description: string;
  inputsRequired: string[];
  clientDeliverables: string[];
  rulesWeFollow: string[];
}

export const processPhases: ProcessPhase[] = [
  {
    step: "01",
    name: "Architectural Discovery & Scoping",
    duration: "Week 1",
    tagline: "We establish technical truth before anyone writes a single line of code.",
    description: "We don't do vague brainstorming sessions. We dissect your business model, customer acquisition funnels, competitor technical gaps, and operational bottlenecks. We define strict performance budgets, user journeys, and target KPIs.",
    inputsRequired: [
      "Access to current analytics or search console (if existing)",
      "Target audience profile & primary conversion goals",
      "Key competitor references and high-ticket service specifications"
    ],
    clientDeliverables: [
      "Technical Architecture Specification (TAS)",
      "Core Web Vitals & speed budget agreement",
      "Fixed-price scope and milestone timeline"
    ],
    rulesWeFollow: [
      "We never promise unrealistic timelines to win a contract.",
      "If an idea is technically unfeasible or commercially unsound, we say so upfront."
    ]
  },
  {
    step: "02",
    name: "Wireframing & Information Architecture",
    duration: "Week 2",
    tagline: "Content hierarchy and conversion psychology mapped in high contrast.",
    description: "Before picking colors or fonts, we structure the information flow. We write the actual copy, establish reading cadence, and optimize call-to-action placement so the layout converts visitors whether they skim or read deeply.",
    inputsRequired: [
      "Brand assets, vector logos, and imagery (or photo session brief)",
      "Service tier details, pricing approaches, and case study metrics",
      "Key stakeholder feedback on layout structure"
    ],
    clientDeliverables: [
      "Interactive Figma wireframe walkthrough",
      "Full editorial copy draft (no lorem ipsum)",
      "Mobile-first navigation and conversion architecture"
    ],
    rulesWeFollow: [
      "No placeholder 'lorem ipsum' text. Layouts are shaped around real words.",
      "Every screen has one unambiguous primary action."
    ]
  },
  {
    step: "03",
    name: "Visual Craft & Design Tokens",
    duration: "Weeks 3-4",
    tagline: "Restrained typography, bespoke color palette, and micro-interactions.",
    description: "We translate the approved wireframes into an exquisite visual identity. Editorial serifs, crisp grotesk body copy, generous negative space, and custom vector iconography. We establish design tokens that map 1:1 into our CSS code.",
    inputsRequired: [
      "Approval on content hierarchy and copy draft",
      "Team portraits and real client project assets"
    ],
    clientDeliverables: [
      "Production-ready Figma Design System (components, tokens, states)",
      "Interactive micro-interaction and transition specifications",
      "Dark and light theme specifications with WCAG AA contrast check"
    ],
    rulesWeFollow: [
      "No trendy dribbble gimmicks that sacrifice readability.",
      "Zero stock photos of handshakes or fake customer support headsets."
    ]
  },
  {
    step: "04",
    name: "Production Engineering (Next.js + TS)",
    duration: "Weeks 4-5",
    tagline: "Hand-coded semantic HTML, strict TypeScript, and edge deployment.",
    description: "We code your application from the DOM up in Next.js App Router, TypeScript, and Tailwind CSS. React Server Components handle the heavy lifting, keeping client bundles tiny. Every component is tested across real iOS, Android, macOS, and Windows hardware.",
    inputsRequired: [
      "Domain DNS access or delegation permissions",
      "Third-party API keys (Razorpay, WhatsApp Business API, CRM webhooks)"
    ],
    clientDeliverables: [
      "Live password-protected preview deployment URL on Vercel",
      "Clean, componentized Git repository with 100% client ownership",
      "Complete REST API / headless CMS connections"
    ],
    rulesWeFollow: [
      "Zero client-side bloated libraries. Minimal DOM node counts.",
      "Strict TypeScript with zero 'any' escapes."
    ]
  },
  {
    step: "05",
    name: "Hardening, Technical SEO & Launch",
    duration: "Week 6",
    tagline: "Lighthouse 95+ calibration, schema validation, and zero-downtime cutover.",
    description: "Before cutting over DNS, we run your site through our 42-point pre-flight checklist: JSON-LD schema verification, Open Graph image rendering, 301 redirect map verification, SSL encryption, and Google Search Console property verification.",
    inputsRequired: [
      "Google Search Console & Analytics property delegation",
      "Final sign-off on test transactions or form submissions"
    ],
    clientDeliverables: [
      "Public production deployment with zero downtime DNS transition",
      "Automated sitemap.xml, robots.txt, and canonical tags active",
      "Lighthouse 95+ audit certificate across all 4 categories",
      "30-day post-launch warranty and monitoring setup"
    ],
    rulesWeFollow: [
      "We do not launch on Friday afternoons.",
      "We monitor server telemetry and error logs actively for 72 hours post-launch."
    ]
  }
];

/* The four homepage growth stages ("From seed to reality"). image: which grow-N photo to show. */
export const growthStages = [
  { step: "01", name: "Discover", text: "Understanding your business, goals and challenges.", image: 1 as const },
  { step: "02", name: "Design", text: "Creating the right experience and architecture.", image: 2 as const },
  { step: "03", name: "Develop", text: "Engineering your ideas into working solutions.", image: 4 as const },
  { step: "04", name: "Launch & Grow", text: "Launching, improving and supporting your digital growth.", image: 5 as const },
];

/* The homepage build track: six steps, each with a small scene drawn in code. */
export const buildTrack = [
  { key: "discover", name: "Discover", text: "We learn your business, customers and goals, then agree the scope in writing." },
  { key: "plan", name: "Plan", text: "Pages, features and content mapped out, with a fixed quote and timeline." },
  { key: "design", name: "Design", text: "Real content in a clean design you approve before we build." },
  { key: "build", name: "Build", text: "Hand-written code with a private preview link as pages arrive." },
  { key: "launch", name: "Launch", text: "Tested on phones, domain connected, search and analytics set up." },
  { key: "grow", name: "Grow", text: "Support, updates and marketing to keep the site working for you." },
] as const;
