export const company = {
  name: "Ignivance Technology",
  legalName: "Ignivance Technology Private Limited",
  domain: "ignivance.in",
  url: "https://ignivance.in",
  shortName: "Ignivance",
  tagline: "Where Ideas Take Shape.",
  philosophy: "Great things grow from great ideas.",
  headline: "We turn bold ideas into extraordinary digital experiences.",
  subheadline: "Websites, software, applications and intelligent solutions that help businesses grow.",
  positioning: "Ignivance is a web development and digital solutions company in Hyderabad, India. We help businesses establish, transform and grow through websites, software, applications and intelligent systems.",
  supporting: "From websites and applications to intelligent business systems, we build digital solutions that help businesses move forward.",
  establishedYear: 2024,
  /** Shown in the About section. null = hidden on the live site until supplied. */
  mission: "To help businesses establish, transform and grow through innovative digital solutions.",
  vision: null as string | null,
  whoWeAre:
    "A technology and business solutions company that designs and builds websites, software, mobile apps and intelligent systems.",
  whatWeBelieve: "Great things grow from great ideas, when strategy, technology and execution work together.",
  whatWeBuild: "Websites, e-commerce stores, custom software, ERP and CRM systems, mobile apps, AI solutions and automations.",
  principles: ["Innovation", "Engineering", "Creativity", "Strategy", "Execution"],
  location: {
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    /* Remote team for now: no street address is published anywhere (site, schema, Google profile). */
    address: "Remote team, based in Hyderabad, Telangana, India",
    workMode: "We work remotely and meet clients by video call, or in person anywhere in Hyderabad."
  },
  contact: {
    email: "ignivance@zohomail.in",
    phone: "+91 7989442841",
    whatsappNumber: "917989442841",
    whatsappUrl: "https://wa.me/917989442841?text=Hi%20Ignivance%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.",
    supportHours: "Monday to Saturday, 9:30 AM to 7:30 PM IST",
    emergencyResponse: "24/7 for active critical SLA partners"
  },
  social: {
    linkedin: "https://www.linkedin.com/in/udaykiran-koshika-a51142283/",
    instagram: "https://www.instagram.com/udaytechx/",
    github: "https://github.com/uday951",
    /* Add the Google Business Profile share link here once the profile is verified. */
    googleBusiness: null as string | null
  },
  /*
   * UNVERIFIED: the stats and proof points below were not supplied with evidence.
   * They are not rendered anywhere on the site. Confirm each figure before using it.
   */
  stats: [
    { label: "Shipped Projects", value: "24+", helper: "Production web apps and commercial sites" },
    { label: "Average Lighthouse", value: "97.4", helper: "Across Performance, SEO & Accessibility" },
    { label: "Turnaround Time", value: "3-5 Wks", helper: "From architectural brief to production launch" },
    { label: "Client Retainers", value: "92%", helper: "Retained post-launch for ongoing maintenance & growth" }
  ],
  proofPoints: [
    {
      metric: "0.8s",
      title: "Average Mobile Paint",
      description: "Our sites load before your competitor's bundle even parses. Tested on real 4G networks."
    },
    {
      metric: "0kb",
      title: "Zero Junk Bloat",
      description: "No Divi, no Elementor, no bloated jQuery wrappers. Clean Next.js React with minimal bundle payloads."
    },
    {
      metric: "100%",
      title: "Client Code Ownership",
      description: "You own every line of code, every Git commit, every asset, and every deployment secret from day one."
    },
    {
      metric: "24h",
      title: "Guaranteed Response",
      description: "Direct Slack or WhatsApp line to the engineers who wrote your software. No account manager layers."
    }
  ]
};

export const teamMembers = [
  {
    name: "Uday Kiran",
    role: "Founder & CEO",
    title: "Principal Product Architect",
    image: "/team/founder.webp",
    bio: "Full-stack engineer and product designer with hands-on mastery of Next.js, distributed backend systems, and high-conversion UI architecture. Founded Ignivance to replace bloated agency layers with direct engineering craftsmanship.",
    social: {
      linkedin: "https://www.linkedin.com/in/udaykiran-koshika-a51142283/",
      instagram: "https://www.instagram.com/udaytechx/",
      github: "https://github.com/uday951"
    }
  },
  {
    name: "Mahathi Godala",
    role: "Co-Founder",
    title: "Product Strategy & Community Lead",
    image: "/team/co-founder.webp",
    bio: "Product strategist and student community leader passionate about human-centered design, emerging web standards, and developer education. Ensures every engagement meets strict usability benchmarks and genuine business goals.",
    social: {
      linkedin: "https://www.linkedin.com/in/godala-mahathi/",
      github: "https://github.com/mahathireddy02"
    }
  }
];

export const values = [
  {
    number: "01",
    title: "Technical Truth",
    summary: "We tell our clients the truth about trade-offs, architecture, and maintenance burdens.",
    description: "We never sell a complex database cluster when a static edge cache is faster and cheaper. We prioritize honest engineering decisions over billable buzzwords."
  },
  {
    number: "02",
    title: "Zero Vanity Metrics",
    summary: "Flashy animations and vanity clicks mean nothing if software doesn't convert.",
    description: "Every layout decision, form flow, and call-to-action is engineered to produce tangible business outcomes: qualified inquiries, purchases, or rapid dispatches."
  },
  {
    number: "03",
    title: "Design-Engineering Symbiosis",
    summary: "Designers who write CSS. Engineers who obsess over typography and spatial cadence.",
    description: "We eliminate the painful chasm between design mockups and actual browser execution. What you approve in Figma is delivered to the exact pixel in production."
  },
  {
    number: "04",
    title: "Long-Horizon Stewardship",
    summary: "Codebases built to be maintained, extended, and respected for years to come.",
    description: "We write clean, strictly typed, self-documenting code with zero vendor lock-in. If you ever hire an in-house team, they will applaud the repository structure."
  }
];

/* "Why Ignivance" pillars on the homepage. */
export const whyPillars = [
  { icon: "briefcase", title: "Business-first thinking", text: "We start from what the business needs to achieve, then choose the technology that gets it there." },
  { icon: "cpu", title: "Modern engineering", text: "Clean, maintainable code on current frameworks, written so another team could pick it up." },
  { icon: "trending", title: "Scalable solutions", text: "Systems sized for today that can grow with more users, products and locations." },
  { icon: "pen", title: "Creative execution", text: "Design that makes your business clear and memorable, not just pretty." },
  { icon: "handshake", title: "Long-term partnership", text: "We stay after launch to support, improve and extend what we built together." },
  { icon: "refresh", title: "Continuous improvement", text: "We measure what is working and keep refining it, release after release." },
] as const;

/* Company journey. The About page timeline appears once there are at least two real milestones. */
export const milestones: { year: string; text: string }[] = [{ year: "2024", text: "Ignivance founded in Hyderabad." }];
