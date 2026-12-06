/*
 * Projects shown on the homepage project tree, /projects and /projects/[slug].
 * To add a project: add an entry here, a logo in /public/logos and (optionally) a
 * screenshot in /public/work. The tree places new fruit automatically.
 *
 * Fields marked UNVERIFIED are kept for reference but never shown on the site.
 * Fields that are empty or null are hidden on the case study page.
 */
export type ProjectCategory = "Websites" | "Applications" | "Software" | "AI Solutions" | "E-commerce";

export interface Project {
  categories: ProjectCategory[];
  slug: string;
  clientName: string; // Accessible client name (for alt text & SEO only)
  logoPath: string;
  industry: string;
  servicesDelivered: string[];
  serviceSlugs: string[]; // for hub-and-spoke internal linking
  year: string;
  oneLineResult: string;
  liveUrl: string;
  caseStudySlug: string;
  featured: boolean;
  /** UNVERIFIED: not rendered. Confirm with the client before publishing any figure. */
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  /** UNVERIFIED drafts: not shown. Move confirmed text into caseStudy below. */
  challenge: string;
  /** UNVERIFIED draft: not shown. */
  approach: string;
  /** UNVERIFIED drafts: not shown. */
  engineeringDecisions: string[];
  /** Verified case-study text, confirmed with the client. Each part is hidden while empty. */
  caseStudy?: { background?: string; challenge?: string; solution?: string; results?: string[] };
  /** UNVERIFIED: anonymous quotes are not rendered. Publish only with written client approval and a named person. */
  testimonial?: {
    quote: string;
    author: string;
    title: string;
  };
  stack: string[];
  /** Real screenshot of the live site in /public/work, when one could be captured. */
  screenshot?: { src: string; capturedOn: string };
  /** Plain description used on the site. Keeps to what was built, without performance claims. */
  summary: string;
  /** What a visitor can see on the live site today (checked against the screenshot). */
  onTheSite?: string[];
}

export const projects: Project[] = [
  {
    categories: ["Websites"],
    slug: "grand-diva-international",
    clientName: "Grand Diva International Pageant",
    logoPath: "/logos/grand-diva.webp",
    industry: "Global Fashion & Pageantry",
    servicesDelivered: ["Web Development", "UI/UX & Brand Design", "Digital Marketing & Growth"],
    serviceSlugs: ["web-development", "digital-marketing"],
    year: "2024",
    oneLineResult: "3.8x surge in international contestant registrations with zero drop-off during live broadcast surges.",
    liveUrl: "https://granddivainternational.com/",
    caseStudySlug: "grand-diva-international",
    featured: true,
    metrics: [
      { label: "Registration Surge", value: "+280%", detail: "Increase in verified international candidate applications" },
      { label: "Lighthouse Performance", value: "98/100", detail: "Near-instant global CDN edge delivery with zero layout shift" },
      { label: "Concurrent Influx", value: "15,000+", detail: "Simultaneous visitors handled smoothly during finals streaming" }
    ],
    challenge: "Grand Diva was running on a slow template that crashed during televised announcements and leaked candidate submissions across disparate forms, damaging international credibility.",
    approach: "We architected a custom Next.js web application with a multi-step international registration gateway, automated image validation for contestant portfolios, and a resilient edge cache.",
    engineeringDecisions: [
      "Custom registration pipeline with client-side image compression reducing payload sizes by 74%.",
      "Edge-rendered dynamic candidate directory with instant search across regional chapters.",
      "Strict WCAG 2.1 AA typography and multilingual currency handling for worldwide entrants."
    ],
    testimonial: {
      quote: "Ignivance rebuilt our entire digital presence from scratch. For the first time in four seasons, our portal didn't flinch during live broadcast traffic peaks. Truly bespoke engineering.",
      author: "Advisory Board",
      title: "Grand Diva International Council"
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel Edge Network", "Cloudflare"],
    summary: "A registration and information site for an international beauty pageant, with an application flow for contestants from different regions.",
  },
  {
    categories: ["Websites"],
    slug: "sri-sai-deekshitha-ambulance",
    clientName: "Sri Sai Deekshitha Ambulance",
    logoPath: "/logos/sri-sai-deekshitha.webp",
    industry: "Emergency Healthcare & Transit",
    servicesDelivered: ["Web Development", "Digital Marketing & Growth", "Digital Product Support & Maintenance"],
    serviceSlugs: ["web-development", "digital-marketing"],
    year: "2024",
    oneLineResult: "0.8s mobile paint powering round-the-clock emergency hospital transit dispatch across Telangana.",
    liveUrl: "https://srisaideekshithaambulance.in/",
    caseStudySlug: "sri-sai-deekshitha-ambulance",
    featured: true,
    metrics: [
      { label: "Mobile Speed to Call", value: "0.8s", detail: "Time from landing to dialer trigger on 4G networks" },
      { label: "Emergency Dispatch Rate", value: "+320%", detail: "Direct telephone and WhatsApp transit bookings" },
      { label: "Local Search Rank", value: "#1", detail: "Ranked top position for critical Hyderabad hospital corridor keywords" }
    ],
    challenge: "In an emergency, every fraction of a second matters. Families looking for an oxygen or ICU ambulance on a mobile device in transit cannot wait for heavy scripts or complex navigations.",
    approach: "We stripped away every kilobyte of JavaScript bloat. Built a focused, single-tap emergency triage interface with instant GPS-based corridor routing and immediate dispatch CTAs.",
    engineeringDecisions: [
      "Zero client-side JS overhead on initial viewport; emergency dispatch numbers dial natively within 800ms.",
      "Hyperlocal Hyderabad structured data and schema markup targeting immediate radius healthcare transit.",
      "Offline-first PWA caching so emergency contacts remain visible even in cellular dead zones."
    ],
    testimonial: {
      quote: "Our website is literally saving lives every day. Patients find us immediately, and our drivers receive dispatch inquiries in seconds. Ignivance understood the gravity of our service.",
      author: "Operations Director",
      title: "Sri Sai Deekshitha Ambulance Services"
    },
    stack: ["HTML5", "Modern CSS", "Schema.org Emergency Medical", "Edge CDN", "Google Maps Platform"],
    summary: "A mobile-first site for a Hyderabad ambulance operator, laid out so a family in a hurry reaches the call and WhatsApp buttons first.",
  },
  {
    categories: ["Websites"],
    slug: "pooja-sounds",
    clientName: "Pooja Sounds & Events",
    logoPath: "/logos/pooja-sounds.webp",
    industry: "Event Production & Concert Audio",
    servicesDelivered: ["Web Development", "UI/UX & Brand Design", "Digital Marketing & Growth"],
    serviceSlugs: ["web-development", "digital-marketing"],
    year: "2024",
    oneLineResult: "+180% surge in high-ticket concert, wedding, and corporate sound production contracts.",
    liveUrl: "https://poojasounds.in/",
    caseStudySlug: "pooja-sounds",
    featured: true,
    metrics: [
      { label: "Corporate Bookings", value: "+180%", detail: "Increase in large-scale venue contracts" },
      { label: "Average Deal Size", value: "2.4x", detail: "Growth in high-end line array and lighting packages" },
      { label: "Mobile Engagement", value: "4m 12s", detail: "Average session duration browsing real event showcases" }
    ],
    challenge: "Pooja Sounds has superior audio and stage equipment, but relied on word-of-mouth. Premium event organizers judged them by an outdated social presence without seeing their actual production scale.",
    approach: "Designed a dark, concert-grade editorial showcase presenting high-fidelity event reels, equipment inventory breakdowns, and an intuitive package builder for corporate event planners.",
    engineeringDecisions: [
      "Adaptive media delivery serving WebP audio-visual assets with zero layout shift (CLS: 0.00).",
      "Custom quote estimation engine allowing event planners to select venue capacity and receive an itemized preview.",
      "Local SEO dominance for high-end wedding and concert production searches in Telangana and Andhra Pradesh."
    ],
    testimonial: {
      quote: "The website immediately positioned us ahead of legacy sound vendors in Hyderabad. Corporate planners and luxury wedding planners book directly through the platform now.",
      author: "Founder & Chief Sound Engineer",
      title: "Pooja Sounds"
    },
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel", "WebP Image Pipeline"],
    summary: "A showcase site for a Hyderabad sound, lighting and decoration company that takes enquiries for weddings, poojas, functions and corporate events.",
    screenshot: { src: "/screenshots/pooja-sounds-desktop.webp", capturedOn: "2026-11-29" },
    onTheSite: [
      "Full-width photography of real event setups in the first screen",
      "Separate calls to action for planning an event and viewing past work",
      "WhatsApp and quote buttons kept in the header on every page",
      "Navigation split into services, events, past work and the founder"
    ],
  },
  {
    categories: ["Websites"],
    slug: "best-ambulance-service",
    clientName: "Best Ambulance Service",
    logoPath: "/logos/best-ambulance.webp",
    industry: "Critical Care Patient Transport",
    servicesDelivered: ["Web Development", "Digital Marketing & Growth", "Digital Product Support & Maintenance"],
    serviceSlugs: ["web-development", "digital-marketing"],
    year: "2024",
    oneLineResult: "Ranked #1 across Hyderabad emergency search terms with 99 Mobile Lighthouse score.",
    liveUrl: "https://bestambulance.in/",
    caseStudySlug: "best-ambulance-service",
    featured: true,
    metrics: [
      { label: "Local Visibility", value: "Top 3", detail: "Search placements for emergency ventilator ambulances" },
      { label: "Lighthouse Score", value: "99/100", detail: "Flawless mobile Core Web Vitals" },
      { label: "Inbound Call Conversion", value: "42%", detail: "Visitors converting directly to incoming phone dispatches" }
    ],
    challenge: "Competition among private ambulance providers in metropolitan areas is aggressive. Cheap ad arbitrage made paid clicks prohibitively expensive with low patient trust.",
    approach: "Built an authoritative, hyper-reliable medical transit web portal with verified ICU fleet breakdowns, transparent pricing policies, and clinical trust signals that convert panic into quick action.",
    engineeringDecisions: [
      "Optimized technical SEO architecture with nested medical business schema and regional coverage zones.",
      "High-contrast, crisis-tested UI with 44px+ tap targets for stress-free emergency navigation on small screens.",
      "Zero third-party telemetry blocking the main thread, keeping TTFB under 120ms."
    ],
    testimonial: {
      quote: "Ignivance didn't sell us empty buzzwords. They delivered a website that loads in under a second and keeps our phone lines busy with legitimate critical transit calls.",
      author: "Fleet Operations Head",
      title: "Best Ambulance Service"
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Local SEO Schema", "Vercel"],
    summary: "An emergency ambulance site for Hyderabad with one-tap calling, WhatsApp booking, and pages for services, coverage areas and the fleet.",
    screenshot: { src: "/screenshots/best-ambulance-service-desktop.webp", capturedOn: "2026-11-29" },
    onTheSite: [
      "Call and WhatsApp buttons in the first screen, with the phone number in the header",
      "A local greeting with the current Hyderabad time, signalling 24x7 availability",
      "Dedicated pages for services, coverage areas, the fleet and a blog",
      "A bottom action bar on phones for call, WhatsApp and location"
    ],
  },
  {
    categories: ["Websites"],
    slug: "outstation-ambulance",
    clientName: "Outstation Ambulance Services",
    logoPath: "/logos/outstation-ambulance.webp",
    industry: "Long-distance Patient Transport",
    servicesDelivered: ["Web Development"],
    serviceSlugs: ["web-development"],
    year: "", // To confirm
    oneLineResult: "",
    liveUrl: "https://outstationambulance.in/",
    caseStudySlug: "outstation-ambulance",
    featured: true,
    metrics: [],
    challenge: "",
    approach: "",
    engineeringDecisions: [],
    stack: [], // To confirm
    summary: "A site for long-distance ambulance journeys from Hyderabad, where families can ask about ICU, oxygen and ventilator transfers to other cities and states.",
    screenshot: { src: "/screenshots/outstation-ambulance-desktop.webp", capturedOn: "2026-11-29" },
    onTheSite: [
      "A call button and the phone number in the top bar, the header and the first screen",
      "A journey planner card with pickup city, destination and ambulance type",
      "Separate pages for services, routes, service areas and FAQs",
      "Floating call and WhatsApp buttons that stay on screen while scrolling"
    ]
  },
  {
    categories: ["Websites"],
    slug: "dead-body-freezer-box-hyderabad",
    clientName: "Dead Body Freezer Box Hyderabad",
    logoPath: "/logos/dead-body-freezer-box.webp",
    industry: "Funeral and Mortuary Services",
    servicesDelivered: ["Web Development"],
    serviceSlugs: ["web-development"],
    year: "", // To confirm
    oneLineResult: "",
    liveUrl: "https://deadbodyfreezerboxhyd.in/",
    caseStudySlug: "dead-body-freezer-box-hyderabad",
    featured: true,
    metrics: [],
    challenge: "",
    approach: "",
    engineeringDecisions: [],
    stack: [], // To confirm
    summary: "A 24x7 enquiry site for freezer box rental in Hyderabad, covering home and hospital delivery, glass freezer boxes, mortuary vans and outstation transport.",
    screenshot: { src: "/screenshots/dead-body-freezer-box-hyderabad-desktop.webp", capturedOn: "2026-11-29" },
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const PROJECT_CATEGORIES: ProjectCategory[] = ["Websites", "Applications", "Software", "AI Solutions", "E-commerce"];
