/*
 * Services. Each entry drives a tile in the homepage plan builder, a row on /services
 * and a full page at /services/[slug]. Edit text here; no component changes needed.
 *
 * startingAt: only prices the business has confirmed. null shows "Priced after a short call".
 */

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  /** Short label for the plan builder and footer. */
  label: string;
  /** Lucide icon name, see components/ServiceIcon.tsx */
  icon: "code" | "cart" | "layers" | "phone" | "sparkles" | "megaphone" | "workflow";
  summary: string;
  heroLine: string;
  problem: string;
  solution: string;
  capabilities: { title: string; text: string }[];
  features: string[];
  technologies: string[];
  workflow: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  startingAt: string | null;
  timeline: string | null;
  primaryKeyword: string;
  keywords: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Website Design & Development",
    label: "Website Development",
    icon: "code",
    summary: "Fast, custom websites designed around your customers and built to be found on search.",
    heroLine: "A website that works as hard as your best salesperson.",
    problem:
      "Template sites look like everyone else's, load slowly on phones and are hard to change without breaking something. Visitors leave before they call.",
    solution:
      "We design every page around what your customers need to know, write the code by hand and set up the search basics from day one. You get a site that is quick on mobile data, easy to update and entirely yours.",
    capabilities: [
      { title: "Business websites", text: "Service, company and product sites with clear calls to action on every page." },
      { title: "Landing pages", text: "Focused pages for campaigns, launches and paid ads." },
      { title: "Content management", text: "An editor your team can use to change text, images and prices without a developer." },
      { title: "Redesigns", text: "Rebuilding an existing site while keeping its search rankings through proper redirects." },
    ],
    features: [
      "Mobile-first layouts tested on real phones",
      "Search-ready page titles, structure and sitemaps",
      "Contact, call and WhatsApp actions where customers need them",
      "Accessible to keyboard and screen reader users",
      "Full ownership of the code, design files and accounts",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Headless CMS"],
    workflow: [
      { title: "Discover", text: "We learn your business, customers and goals and agree a written scope and price." },
      { title: "Design", text: "We write the content and design the pages for your approval." },
      { title: "Develop", text: "We build the site and share a private preview as pages arrive." },
      { title: "Launch", text: "We test, connect your domain and set up search and analytics." },
    ],
    faqs: [
      {
        question: "Why do you build with Next.js instead of WordPress or Webflow?",
        answer:
          "Next.js produces fast pages with very little code sent to the browser, which helps on mobile networks and in search. It also avoids the plugin updates and security patching that page builders need.",
      },
      {
        question: "Can our team update text and images ourselves?",
        answer:
          "Yes. We can connect a content editor so your team can edit pages, blog posts and prices from a simple dashboard.",
      },
      {
        question: "How long does a website take?",
        answer: "A typical business website takes three to six weeks from the first call to launch.",
      },
    ],
    startingAt: "₹85,000",
    timeline: "3 to 6 weeks",
    primaryKeyword: "website development company hyderabad",
    keywords: ["web design hyderabad", "custom website development india", "nextjs development company"],
  },
  {
    slug: "ecommerce",
    number: "02",
    title: "E-commerce Solutions",
    label: "E-commerce Solutions",
    icon: "cart",
    summary: "Online stores with clean catalogues, smooth checkout and Indian payment options.",
    heroLine: "A store your customers enjoy buying from.",
    problem:
      "Many online stores lose buyers at checkout: too many steps, slow pages on mobile and payment options that don't fit Indian customers.",
    solution:
      "We build stores around a short, clear path from product to payment, connect the payment and delivery services you use, and give your team simple tools to manage products and orders.",
    capabilities: [
      { title: "Online stores", text: "Product catalogues, search, filters, cart and checkout." },
      { title: "Payments", text: "Razorpay, UPI, cards and cash on delivery, set up to your needs." },
      { title: "Order management", text: "Order, stock and customer views for your team." },
      { title: "Store migration", text: "Moving products and customers from an existing platform." },
    ],
    features: [
      "Short checkout designed for phones",
      "Product pages built for search",
      "Order and shipping notifications",
      "Discount codes and offers",
      "Sales and product reports",
    ],
    technologies: ["Next.js", "Shopify", "Razorpay", "Stripe", "Node.js", "MongoDB"],
    workflow: [
      { title: "Discover", text: "Your products, customers, payments and delivery set-up." },
      { title: "Design", text: "Store layout, product pages and the checkout path." },
      { title: "Develop", text: "Build, connect payments and load your catalogue." },
      { title: "Launch", text: "Test orders end to end, then go live and monitor." },
    ],
    faqs: [
      {
        question: "Do you work with Shopify or build custom stores?",
        answer:
          "Both. Shopify suits most catalogues and is quick to run. A custom store makes sense when you need pricing, booking or inventory rules that a platform cannot handle.",
      },
      {
        question: "Which payment methods can you connect?",
        answer: "Razorpay, Stripe, UPI and card payments are common choices. We set up whichever your business uses.",
      },
    ],
    startingAt: null,
    timeline: null,
    primaryKeyword: "ecommerce website development hyderabad",
    keywords: ["online store development india", "shopify developer hyderabad", "razorpay integration"],
  },
  {
    slug: "software-solutions",
    number: "03",
    title: "Custom Software, ERP & CRM",
    label: "Software / ERP / CRM",
    icon: "layers",
    summary: "Software built around how your business already works, from internal tools to ERP and CRM.",
    heroLine: "Software that fits your business, not the other way round.",
    problem:
      "Off-the-shelf tools force teams into workarounds: spreadsheets on the side, duplicate data entry and reports nobody trusts.",
    solution:
      "We map how work really moves through your business, then build software that matches it. That can be a focused internal tool, a CRM for your sales team or an ERP that ties sales, stock and accounts together.",
    capabilities: [
      { title: "Custom web applications", text: "Internal tools, portals and dashboards built for your workflow." },
      { title: "CRM", text: "Leads, follow-ups, pipelines and customer history in one place." },
      { title: "ERP", text: "Inventory, purchasing, billing and reporting connected together." },
      { title: "Integrations", text: "Connecting your software to accounting, payments and messaging tools." },
    ],
    features: [
      "Role-based access for each team",
      "Dashboards and exportable reports",
      "Audit history of important changes",
      "Works in the browser on desktop and mobile",
      "Documentation and handover for your team",
    ],
    technologies: ["React", "Node.js", "TypeScript", "MongoDB", "PostgreSQL", "REST APIs"],
    workflow: [
      { title: "Discover", text: "Workshops with the people who will use the software." },
      { title: "Design", text: "Screens, data and permissions agreed before building." },
      { title: "Develop", text: "Built in stages so your team can test early." },
      { title: "Launch", text: "Data migration, training and support after go-live." },
    ],
    faqs: [
      {
        question: "Should we build custom software or buy an existing product?",
        answer:
          "If an existing product fits most of your process, buying is usually cheaper. We recommend custom software when your process is a real advantage or no product fits without heavy workarounds.",
      },
      {
        question: "Can you move our data from spreadsheets or an old system?",
        answer: "Yes. Data migration is planned and tested as part of the project.",
      },
    ],
    startingAt: null,
    timeline: null,
    primaryKeyword: "custom software development hyderabad",
    keywords: ["erp development india", "crm development company", "business software hyderabad"],
  },
  {
    slug: "app-development",
    number: "04",
    title: "Mobile App Development",
    label: "Mobile App Development",
    icon: "phone",
    summary: "Android and iOS apps from one codebase, designed for the way your customers use their phones.",
    heroLine: "Your business, one tap away.",
    problem:
      "Building separate Android and iOS apps doubles the cost and the maintenance, and many apps are abandoned because they are slow or confusing.",
    solution:
      "We build cross-platform apps with Flutter or React Native, so one codebase serves both stores. Each screen is designed around a single clear task, and we handle store submission for you.",
    capabilities: [
      { title: "Customer apps", text: "Booking, ordering, loyalty and account apps." },
      { title: "Business apps", text: "Field team, delivery and internal operations apps." },
      { title: "App back ends", text: "APIs, databases and admin panels that power the app." },
      { title: "Store publishing", text: "Google Play and App Store set-up and submission." },
    ],
    features: [
      "One codebase for Android and iOS",
      "Push notifications",
      "Sign-in and user accounts",
      "Payments inside the app",
      "Admin panel for your team",
    ],
    technologies: ["Flutter", "React Native", "Firebase", "Node.js", "MongoDB"],
    workflow: [
      { title: "Discover", text: "Who uses the app, for what, and how it earns its place on their phone." },
      { title: "Design", text: "Clickable prototype to test before building." },
      { title: "Develop", text: "App and back end built together with test builds you can install." },
      { title: "Launch", text: "Store submission, release and updates." },
    ],
    faqs: [
      {
        question: "Do you build for both Android and iOS?",
        answer: "Yes. We use cross-platform tools so one codebase runs on both, which keeps cost and upkeep down.",
      },
      {
        question: "Will you publish the app to the stores?",
        answer: "Yes, under your own developer accounts so the app always belongs to you.",
      },
    ],
    startingAt: null,
    timeline: null,
    primaryKeyword: "mobile app development company hyderabad",
    keywords: ["flutter app development india", "android ios app developer hyderabad"],
  },
  {
    slug: "ai-solutions",
    number: "05",
    title: "AI Solutions & AI Agents",
    label: "AI Solutions & AI Agents",
    icon: "sparkles",
    summary: "Practical AI that answers questions, reads documents and takes routine work off your team.",
    heroLine: "AI that does real work for your business.",
    problem:
      "Most businesses know AI could help but not where to start, and generic chatbots often give wrong answers that damage trust.",
    solution:
      "We start with one specific, repetitive task and build an AI tool grounded in your own data, with checks so it stays accurate. Then we measure whether it saves time before expanding.",
    capabilities: [
      { title: "AI assistants", text: "Website and WhatsApp assistants that answer from your own information." },
      { title: "AI agents", text: "Agents that complete multi-step tasks such as qualifying leads or updating records." },
      { title: "Document processing", text: "Reading invoices, forms and PDFs into structured data." },
      { title: "Search over your knowledge", text: "Ask questions across your documents and get sourced answers." },
    ],
    features: [
      "Answers grounded in your own data",
      "Human review for important actions",
      "Connections to your existing tools",
      "Usage and cost monitoring",
      "Clear limits on what the AI can do",
    ],
    technologies: ["Claude", "OpenAI", "LangChain", "Vector databases", "Node.js", "Python"],
    workflow: [
      { title: "Discover", text: "Find the task where AI saves the most time with the least risk." },
      { title: "Design", text: "Define the data, guardrails and how people stay in control." },
      { title: "Develop", text: "Build, test against real examples and tune accuracy." },
      { title: "Launch", text: "Roll out, monitor answers and improve." },
    ],
    faqs: [
      {
        question: "Does every business need AI?",
        answer:
          "No. AI helps when you have a repetitive task involving text, documents or questions. If a simpler automation does the job, we will recommend that instead.",
      },
      {
        question: "Is our data safe with AI tools?",
        answer:
          "We choose providers and settings that do not use your data for training, and we keep sensitive data out of prompts where it is not needed.",
      },
    ],
    startingAt: null,
    timeline: null,
    primaryKeyword: "ai solutions company hyderabad",
    keywords: ["ai agent development india", "ai chatbot for business", "ai automation hyderabad"],
  },
  {
    slug: "digital-marketing",
    number: "06",
    title: "Digital Marketing & Social Media",
    label: "Digital Marketing",
    icon: "megaphone",
    summary: "Search, ads and social media that bring you enquiries you can count.",
    heroLine: "Be found by the customers already looking for you.",
    problem:
      "Marketing reports full of impressions and reach say little about whether the phone rang. Without tracking, it is impossible to know what is worth the spend.",
    solution:
      "We set up proper tracking first, then work on the channels that bring real enquiries: search, Google Business Profile, paid ads and social media. Reporting focuses on calls, forms and messages.",
    capabilities: [
      { title: "Search engine optimisation", text: "Technical fixes, content and local search for your area." },
      { title: "Google Business Profile", text: "Profile set-up, posts and review requests." },
      { title: "Paid campaigns", text: "Google and Meta ads with landing pages and conversion tracking." },
      { title: "Social media management", text: "Planning, design and posting on the platforms your customers use." },
    ],
    features: [
      "Conversion tracking set up before spend",
      "Monthly reports on calls, forms and messages",
      "Ad spend paid directly to Google or Meta",
      "Content calendar for social media",
      "Month-to-month after the first 90 days",
    ],
    technologies: ["Google Analytics 4", "Google Search Console", "Google Ads", "Meta Ads", "Looker Studio"],
    workflow: [
      { title: "Discover", text: "Audit your site, profile, ads and tracking." },
      { title: "Design", text: "A plan for keywords, content and campaigns." },
      { title: "Develop", text: "Fix, publish and launch campaigns." },
      { title: "Grow", text: "Review results monthly and shift effort to what works." },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "Technical fixes can show within a few weeks. Competitive keywords usually take two to four months of steady work.",
      },
      {
        question: "Do you guarantee the number one position on Google?",
        answer:
          "No one can honestly guarantee a ranking. We commit to sound technical work, useful content and clear reporting.",
      },
    ],
    startingAt: "₹35,000 / month",
    timeline: "Ongoing, reviewed monthly",
    primaryKeyword: "digital marketing agency hyderabad",
    keywords: ["seo services hyderabad", "social media management hyderabad", "google ads agency india"],
  },
  {
    slug: "business-automation",
    number: "07",
    title: "Business Automation",
    label: "Business Automation",
    icon: "workflow",
    summary: "Connect your tools and remove the copy-paste work that slows your team down.",
    heroLine: "Let the busywork run itself.",
    problem:
      "Teams lose hours each week copying details between forms, spreadsheets, email and WhatsApp, and things fall through the gaps.",
    solution:
      "We find the repetitive steps in your day, connect the tools involved and automate the hand-offs, with alerts when something needs a person.",
    capabilities: [
      { title: "Lead routing", text: "New enquiries sent to the right person on WhatsApp or email, with details attached." },
      { title: "Tool integrations", text: "Connecting CRMs, sheets, payment and accounting tools." },
      { title: "Scheduled jobs", text: "Reports, reminders, backups and data clean-up that run on a timetable." },
      { title: "Approval flows", text: "Requests that move between people automatically with a clear record." },
    ],
    features: [
      "Retries when a connected service is down",
      "Alerts when something needs attention",
      "Logs of every automated step",
      "Documentation your team can follow",
      "30 days of monitoring after launch",
    ],
    technologies: ["Node.js", "Zoho", "Google Workspace", "WhatsApp Business API", "Webhooks", "n8n"],
    workflow: [
      { title: "Discover", text: "Map where your team spends time on repetitive steps." },
      { title: "Design", text: "Plan each flow and what happens when something fails." },
      { title: "Develop", text: "Build and test with real examples." },
      { title: "Launch", text: "Switch on, monitor and hand over." },
    ],
    faqs: [
      {
        question: "What happens if a connected service goes down?",
        answer: "Automations retry, queue the work and alert your team, so nothing is silently lost.",
      },
      {
        question: "Do we need AI for automation?",
        answer: "Usually not. Most automations are simple rules. We add AI only where reading or writing text is involved.",
      },
    ],
    startingAt: "₹45,000",
    timeline: "1 to 3 weeks per workflow",
    primaryKeyword: "business automation services hyderabad",
    keywords: ["workflow automation india", "whatsapp automation for business", "zoho integration"],
  },
];

/** Services offered within the pages above, listed on /services and in the footer. */
export const additionalServices = [
  { title: "Social Media Management", parentSlug: "digital-marketing" },
  { title: "Technology Consulting", parentSlug: "software-solutions" },
  { title: "Website Maintenance & Support", parentSlug: "web-development" },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
