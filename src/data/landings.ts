/*
 * Search landing pages. Each entry is one page with its own search intent, so pages do not
 * compete with each other or with /services/*. Root pages live at /<slug>/, industry pages at
 * /industries/<slug>/. The full keyword-to-page map is in docs/seo-keyword-map.md.
 *
 * Rules: every page has its own words (no city-name swaps), only confirmed prices, and real
 * projects as proof. Add a page here only when it answers a different search.
 */

export interface LandingSection {
  heading: string;
  paras: string[];
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  kind: "service" | "industry";
  /** <title>, kept under 60 characters with the brand. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** H1. Wrap one word in *stars* for the ember accent. */
  h1: string;
  intro: string;
  /** Short, quotable answer shown first (good for AI answers and featured snippets). */
  answer: string;
  sections: LandingSection[];
  included: string[];
  faqs: { question: string; answer: string }[];
  serviceSlugs: string[];
  projectSlugs: string[];
  /** Shows the "areas we serve in Hyderabad" block. */
  local: boolean;
  primaryKeyword: string;
  keywords: string[];
  /** Short label for link lists. */
  label: string;
}

export const landingPages: LandingPage[] = [
  /* ---------------------------------------------------------------- service intents */
  {
    slug: "website-design-company-hyderabad",
    kind: "service",
    label: "Website design in Hyderabad",
    metaTitle: "Website Design Company in Hyderabad | Ignivance",
    metaDescription:
      "Custom website design in Hyderabad for businesses that want more calls and enquiries. Mobile-first, fast, SEO-ready websites from ₹85,000. Fixed quote first.",
    eyebrow: "Website design · Hyderabad",
    h1: "Website Design Company in *Hyderabad*",
    intro:
      "We design websites for Hyderabad businesses that need visitors to call, WhatsApp or book, not just look around. Every page is designed for phones first and written in plain language.",
    answer:
      "Ignivance is a website design company in Hyderabad. We design and build custom business websites, mobile-first and search-ready, with a fixed written quote before work starts. Business websites start at ₹85,000 and usually take three to six weeks.",
    sections: [
      {
        heading: "Design that starts with your customer",
        paras: [
          "Most website designers in Hyderabad start with a template and fill it with your logo. We start with the questions your customers ask before they call you: what do you offer, what does it cost, where do you work, can they trust you, and how do they reach you right now.",
          "Each page answers those questions in order, with a call, WhatsApp or enquiry button where people need it. The look comes after the structure, so the design supports the sale instead of decorating it.",
        ],
      },
      {
        heading: "Built for phones and Indian mobile networks",
        paras: [
          "Most visitors to a local business website arrive on a phone. We design the mobile layout first, test it on real Android phones and keep pages light so they open quickly on 4G.",
          "Fast pages also help search. Google measures loading speed and responsiveness on real devices, and slow sites lose both rankings and visitors.",
        ],
      },
      {
        heading: "UI and UX design, not just a pretty homepage",
        paras: [
          "Good user experience is what turns a visitor into an enquiry. We plan navigation, page order, forms and buttons so people can find a service and contact you in a few taps. Forms ask only what you need, and errors explain how to fix them.",
          "We also design for keyboard and screen reader users, which is the right thing to do and helps search engines read your pages.",
        ],
      },
      {
        heading: "What a website design project costs",
        paras: [
          "A custom business website starts at ₹85,000. The final price depends on the number of pages, whether you need an editor for your team, integrations such as payments or bookings, and how much content we write for you. You get a fixed written quote after a short call, before any work starts.",
        ],
      },
    ],
    included: [
      "Page structure and content plan",
      "Mobile-first custom design",
      "Copywriting for key pages",
      "Click-to-call and WhatsApp buttons",
      "SEO titles, descriptions and schema",
      "Google Analytics and Search Console set-up",
      "Domain, hosting and SSL set-up",
      "Full ownership of code and design files",
    ],
    faqs: [
      {
        question: "How much does website design cost in Hyderabad?",
        answer:
          "At Ignivance a custom business website starts at ₹85,000. Template sites elsewhere can cost less, but they are usually slower and harder to rank. We give a fixed written quote before starting.",
      },
      {
        question: "Do you design websites for small businesses?",
        answer:
          "Yes. Most of our clients are small and growing Hyderabad businesses such as ambulance operators, event companies and service providers.",
      },
      {
        question: "Can you redesign my existing website?",
        answer:
          "Yes. We redesign existing sites and keep your search rankings by redirecting old addresses to the new pages.",
      },
      {
        question: "Do I need to visit your office?",
        answer:
          "No. We are a remote team based in Hyderabad. We meet by video call, or in person at your office if you prefer.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing"],
    projectSlugs: ["pooja-sounds", "best-ambulance-service", "grand-diva-international"],
    local: true,
    primaryKeyword: "website design company in hyderabad",
    keywords: [
      "website designers in hyderabad",
      "web design company hyderabad",
      "best website designers in hyderabad",
      "ui ux design company hyderabad",
      "website design services hyderabad",
      "custom website design hyderabad",
      "responsive website design hyderabad",
    ],
  },
  {
    slug: "seo-company-hyderabad",
    kind: "service",
    label: "SEO services in Hyderabad",
    metaTitle: "SEO Company in Hyderabad | Local SEO & Google Maps",
    metaDescription:
      "SEO services in Hyderabad: technical SEO, local SEO, Google Business Profile and content that brings enquiries. Monthly plans from ₹35,000. No ranking guarantees, real reports.",
    eyebrow: "SEO · Hyderabad",
    h1: "SEO Company in Hyderabad That Shows Its *Work*",
    intro:
      "We help Hyderabad businesses get found on Google search and Google Maps. Technical fixes, local SEO and useful content, with a monthly report that shows what changed and why.",
    answer:
      "Ignivance offers SEO services in Hyderabad covering technical SEO, local SEO, Google Business Profile optimisation, content and link building. Monthly marketing plans start at ₹35,000. We do not promise rankings; we show the work and the results every month.",
    sections: [
      {
        heading: "Technical SEO first",
        paras: [
          "Many sites cannot rank because search engines struggle to read them: slow pages, missing titles, broken links, duplicate addresses, or pages blocked by mistake. We audit and fix these first, because content cannot rank on a site Google cannot crawl.",
          "We also add structured data so Google understands your business, services, prices and reviews.",
        ],
        bullets: [
          "Crawl and index checks in Google Search Console",
          "Page speed and Core Web Vitals fixes",
          "Titles, headings and internal links",
          "Schema markup for your business and services",
        ],
      },
      {
        heading: "Local SEO and Google Maps",
        paras: [
          "For searches like \"near me\" or \"in Hyderabad\", the map results appear above the normal results. We set up and optimise your Google Business Profile, keep your name, phone and service areas consistent across directories, and help you collect genuine reviews.",
          "Service-area businesses that work at customers' locations can rank in the map without showing a street address. We set that up correctly.",
        ],
      },
      {
        heading: "Content that answers real searches",
        paras: [
          "We research what your customers type, then write pages and articles that answer those questions clearly. One strong page per topic beats ten thin ones, and it is also what AI search tools quote.",
        ],
      },
      {
        heading: "Honest reporting",
        paras: [
          "No agency can guarantee a number one position, and anyone who does is guessing. Every month you get a plain report: what we did, which searches you appear for, clicks, calls and enquiries, and what we will do next.",
        ],
      },
    ],
    included: [
      "Full technical SEO audit",
      "Google Business Profile optimisation",
      "Keyword research for your services",
      "On-page SEO for key pages",
      "Monthly content and articles",
      "Local citations and directories",
      "Search Console and Analytics reports",
      "Monthly call to review results",
    ],
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "Technical fixes can help within weeks. Competitive searches such as \"web design company in Hyderabad\" usually take four to eight months of steady work.",
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer:
          "No. Google decides rankings, so honest SEO companies do not guarantee positions. We commit to the work and report the results every month.",
      },
      {
        question: "How much do SEO services cost in Hyderabad?",
        answer: "Our monthly digital marketing plans, which include SEO, start at ₹35,000 per month.",
      },
      {
        question: "Can you do SEO for a website you did not build?",
        answer: "Yes. We start with an audit of your current site and tell you what needs fixing before anything else.",
      },
    ],
    serviceSlugs: ["digital-marketing", "web-development"],
    projectSlugs: ["sri-sai-deekshitha-ambulance", "outstation-ambulance", "dead-body-freezer-box-hyderabad"],
    local: true,
    primaryKeyword: "seo company in hyderabad",
    keywords: [
      "seo services in hyderabad",
      "seo agency hyderabad",
      "local seo hyderabad",
      "google business profile optimisation hyderabad",
      "best seo company in hyderabad",
      "technical seo services india",
      "google maps ranking hyderabad",
    ],
  },
  {
    slug: "website-redesign-services",
    kind: "service",
    label: "Website redesign",
    metaTitle: "Website Redesign Services | Keep Your Rankings | Ignivance",
    metaDescription:
      "Website redesign that keeps your Google rankings: redirects, faster pages, clearer content and a modern design. Fixed quote first. Hyderabad team serving all of India.",
    eyebrow: "Website redesign",
    h1: "Redesign Your Website Without Losing *Rankings*",
    intro:
      "An outdated site costs you enquiries every day. We rebuild it to be faster and clearer, and we protect the search traffic you already have.",
    answer:
      "A website redesign should improve speed, design and content without losing search rankings. Ignivance maps every old page to a new one with permanent (301) redirects, keeps what already ranks, and measures traffic before and after launch.",
    sections: [
      {
        heading: "Signs your site needs a redesign",
        paras: ["A redesign is worth it when the site is actively losing you business, not just because it looks old."],
        bullets: [
          "It is slow or awkward on phones",
          "Visitors leave without calling or enquiring",
          "You cannot update it without a developer",
          "It does not show up for your main services on Google",
          "It no longer matches what your business does",
        ],
      },
      {
        heading: "How we protect your search traffic",
        paras: [
          "Before we touch the design, we export every page that gets search traffic or links from other sites. Each one gets a new home and a permanent redirect, so visitors and Google land in the right place.",
          "We keep titles and content that already rank, improve the rest, and submit the new sitemap to Google Search Console on launch day. Then we watch traffic for the following weeks and fix anything that drops.",
        ],
      },
      {
        heading: "What changes",
        paras: [
          "You get a mobile-first design, faster loading, clearer service pages, and enquiry buttons where people need them. Content moves to an editor your team can use, and you own the code and accounts.",
        ],
      },
    ],
    included: [
      "Audit of the current site and traffic",
      "Page-by-page redirect map",
      "New mobile-first design",
      "Content rewrite for key pages",
      "Speed and Core Web Vitals work",
      "Launch, sitemap and Search Console checks",
      "Traffic monitoring after launch",
    ],
    faqs: [
      {
        question: "Will a redesign hurt my Google rankings?",
        answer:
          "Not if it is done properly. Rankings drop when old addresses break. We redirect every old page and keep the content that ranks.",
      },
      {
        question: "Can you redesign a WordPress, Wix or Shopify site?",
        answer: "Yes. We can rebuild on a modern stack or improve the existing platform, depending on what serves you best.",
      },
      {
        question: "How long does a redesign take?",
        answer: "Most business site redesigns take three to six weeks, depending on the number of pages.",
      },
    ],
    serviceSlugs: ["web-development"],
    projectSlugs: ["pooja-sounds", "best-ambulance-service"],
    local: false,
    primaryKeyword: "website redesign services",
    keywords: [
      "website redesign company india",
      "website revamp hyderabad",
      "redesign website without losing seo",
      "website migration seo",
      "modernise old website",
    ],
  },
  {
    slug: "website-maintenance-services",
    kind: "service",
    label: "Website maintenance",
    metaTitle: "Website Maintenance Services in Hyderabad | Ignivance",
    metaDescription:
      "Website maintenance and support in Hyderabad: updates, backups, security, speed checks and content changes, handled by the people who know your code.",
    eyebrow: "Website maintenance & support",
    h1: "Website Maintenance That Keeps You *Online*",
    intro:
      "Updates, backups, uptime checks, fixes and content changes, handled by developers who reply on WhatsApp, not a ticket queue.",
    answer:
      "Website maintenance keeps a site secure, fast and up to date. Ignivance offers ongoing maintenance and support for business websites, including updates, backups, uptime monitoring, security fixes, speed checks and small content changes, with a monthly summary of what was done.",
    sections: [
      {
        heading: "What maintenance covers",
        paras: [
          "A website is not finished at launch. Software needs updates, certificates expire, forms stop working when an email setting changes, and search engines change what they look for. Maintenance catches these before your customers do.",
        ],
        bullets: [
          "Framework, plugin and dependency updates",
          "Daily or weekly backups",
          "Uptime and form monitoring",
          "Security fixes and SSL renewals",
          "Monthly speed and SEO health check",
          "Small text, image and price changes",
        ],
      },
      {
        heading: "Sites we did not build",
        paras: [
          "We also take over sites built by others, including WordPress sites. We start with a health check, fix urgent problems, and tell you plainly whether the site is worth maintaining or better rebuilt.",
        ],
      },
    ],
    included: [
      "Health check and fixes on day one",
      "Updates and backups",
      "Uptime and form monitoring",
      "Content edits each month",
      "Monthly summary report",
      "WhatsApp line to a developer",
    ],
    faqs: [
      {
        question: "Do you maintain WordPress websites?",
        answer: "Yes. We maintain WordPress sites as well as the Next.js sites we build.",
      },
      {
        question: "What happens if my site goes down?",
        answer: "Monitoring alerts us, and we work on it right away during support hours, Monday to Saturday.",
      },
      {
        question: "How is maintenance priced?",
        answer: "It depends on the size of the site and how many changes you need each month. We quote a fixed monthly fee after a short look at your site.",
      },
    ],
    serviceSlugs: ["web-development", "business-automation"],
    projectSlugs: ["outstation-ambulance", "dead-body-freezer-box-hyderabad"],
    local: true,
    primaryKeyword: "website maintenance services hyderabad",
    keywords: [
      "website support and maintenance",
      "website amc hyderabad",
      "wordpress maintenance hyderabad",
      "website update services",
      "website security and backup service",
    ],
  },
  {
    slug: "landing-page-design-services",
    kind: "service",
    label: "Landing page design",
    metaTitle: "Landing Page Design for Google & Meta Ads | Ignivance",
    metaDescription:
      "High-converting landing pages for Google Ads, Meta ads and launches. One clear offer, fast on mobile, with call, WhatsApp and form tracking set up.",
    eyebrow: "Landing pages",
    h1: "Landing Pages Built to *Convert*",
    intro:
      "If you pay for clicks, the page they land on decides whether the money works. We build focused landing pages with one offer, one action and full tracking.",
    answer:
      "A landing page is a single focused page that turns ad clicks into enquiries. Ignivance designs and builds landing pages for Google Ads, Meta ads and product launches, with fast mobile loading, one clear call to action, and call, WhatsApp and form conversion tracking.",
    sections: [
      {
        heading: "Why ads need their own page",
        paras: [
          "Sending paid traffic to your homepage wastes money: visitors see every service and lose the one they clicked for. A landing page repeats the promise in the ad, answers objections, shows proof and asks for one action.",
          "Google also rates landing page experience in Quality Score, so a faster, more relevant page can lower your cost per click.",
        ],
      },
      {
        heading: "Measured from day one",
        paras: [
          "We connect call clicks, WhatsApp clicks and form submissions to Google Ads and Meta, so you can see which campaign brings enquiries, not just visits. Then we test headlines and offers to improve the rate over time.",
        ],
      },
    ],
    included: [
      "Offer and message planning",
      "Copywriting and design",
      "Mobile-first build",
      "Conversion tracking for calls, WhatsApp and forms",
      "Google Ads and Meta pixel set-up",
      "A/B test plan",
    ],
    faqs: [
      {
        question: "How fast can you build a landing page?",
        answer: "A single landing page usually takes one to two weeks, including copy and tracking.",
      },
      {
        question: "Can you also run the ads?",
        answer: "Yes. Our digital marketing service covers Google Ads and Meta ads management.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing"],
    projectSlugs: ["best-ambulance-service", "sri-sai-deekshitha-ambulance"],
    local: false,
    primaryKeyword: "landing page design services",
    keywords: [
      "landing page for google ads",
      "high converting landing page india",
      "landing page developer hyderabad",
      "lead generation landing page",
    ],
  },
  {
    slug: "nextjs-development-company",
    kind: "service",
    label: "Next.js development",
    metaTitle: "Next.js & React Development Company in India | Ignivance",
    metaDescription:
      "Next.js and React development company in Hyderabad, India. Fast, SEO-friendly websites, web apps and dashboards in TypeScript. You own the code.",
    eyebrow: "Next.js · React · TypeScript",
    h1: "Next.js Development Company in *India*",
    intro:
      "We build websites, web apps and dashboards with Next.js, React and TypeScript: fast for visitors, friendly to search engines and easy for the next developer to pick up.",
    answer:
      "Ignivance is a Next.js and React development company based in Hyderabad, India. We build marketing websites, web applications, dashboards and headless e-commerce in TypeScript, with server rendering or static export for speed and SEO, and hand over full ownership of the code.",
    sections: [
      {
        heading: "Why Next.js for business websites",
        paras: [
          "Next.js sends finished HTML to the browser, so pages appear quickly and search engines read the content without running scripts. It avoids the plugin updates and security patches that page builders need, and it scales from a five-page site to a full application.",
          "This website is built with Next.js as a static export. Read how it was built on our how-we-built-this-site page.",
        ],
      },
      {
        heading: "What we build",
        paras: [],
        bullets: [
          "Marketing and company websites",
          "Customer portals and admin dashboards",
          "Headless e-commerce storefronts",
          "SaaS products and MVPs",
          "Migrations from WordPress or Create React App",
        ],
      },
      {
        heading: "Clean handover",
        paras: [
          "Code lives in your Git repository from day one, typed in TypeScript, with a short README on how to run and deploy it. If you hire an in-house team later, they can take over without a rewrite.",
        ],
      },
    ],
    included: ["TypeScript codebase in your repository", "SEO and schema built in", "Performance budget and Core Web Vitals checks", "Deployment to Vercel, Render or your cloud", "Documentation and handover"],
    faqs: [
      {
        question: "Is Next.js good for SEO?",
        answer: "Yes. Server rendering and static export give search engines complete HTML, and Next.js has built-in support for metadata, sitemaps and structured data.",
      },
      {
        question: "Can you migrate my WordPress site to Next.js?",
        answer: "Yes. We move the content, keep the addresses or redirect them, and can connect a headless CMS so your team keeps editing easily.",
      },
      {
        question: "Do you work with clients outside Hyderabad?",
        answer: "Yes. We are a remote team and work with clients across India and abroad.",
      },
    ],
    serviceSlugs: ["web-development", "software-solutions"],
    projectSlugs: ["grand-diva-international", "pooja-sounds"],
    local: false,
    primaryKeyword: "nextjs development company",
    keywords: [
      "nextjs developers india",
      "react development company hyderabad",
      "hire nextjs developer",
      "typescript web development",
      "headless cms development",
      "wordpress to nextjs migration",
    ],
  },
  {
    slug: "small-business-website-hyderabad",
    kind: "service",
    label: "Websites for small businesses",
    metaTitle: "Website for Small Business in Hyderabad | Ignivance",
    metaDescription:
      "Affordable, professional websites for small businesses in Hyderabad: get found on Google, take calls and WhatsApp enquiries. Fixed price, you own everything.",
    eyebrow: "Small business websites",
    h1: "Websites for Small Businesses in *Hyderabad*",
    intro:
      "You do not need a huge site. You need one that shows up when people search for what you do, looks trustworthy, and makes it easy to call you.",
    answer:
      "Ignivance builds professional websites for small businesses in Hyderabad. A typical small business site has a homepage, service pages, a contact page with call and WhatsApp buttons, and local SEO set-up so it can appear on Google search and Maps. Custom websites start at ₹85,000 with a fixed quote.",
    sections: [
      {
        heading: "What a small business website needs",
        paras: ["Most local customers decide in under a minute. Your site has to answer four things fast:"],
        bullets: [
          "What you do and where you work",
          "Why they can trust you: real photos, reviews and past work",
          "Roughly what it costs, or how pricing works",
          "How to reach you now: call, WhatsApp or a short form",
        ],
      },
      {
        heading: "Found on Google, not just online",
        paras: [
          "A site nobody finds does not help. We give each main service its own page, set up your Google Business Profile, connect Search Console and add local schema, so you can appear for searches in your area.",
          "Several of our clients are small Hyderabad operators, such as ambulance services and a freezer box rental, and their sites are built this way.",
        ],
      },
      {
        heading: "Affordable without being cheap",
        paras: [
          "Cheap template sites often cost more over time: slow pages, no rankings, and a rebuild in a year. We keep sites small and focused so the price stays reasonable, and you own the domain, code and accounts.",
        ],
      },
    ],
    included: ["Homepage, service and contact pages", "Call and WhatsApp buttons", "Google Business Profile set-up", "Local SEO basics", "Domain, hosting and SSL", "Training to update content"],
    faqs: [
      {
        question: "How much does a website cost for a small business in Hyderabad?",
        answer: "Our custom business websites start at ₹85,000. We give a fixed quote after a short call.",
      },
      {
        question: "How soon can my site go live?",
        answer: "A small business site usually takes three to four weeks once we have your content and photos.",
      },
      {
        question: "Will I be able to edit it myself?",
        answer: "Yes. We can add a simple editor for text, photos and prices, and show you how to use it.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing"],
    projectSlugs: ["dead-body-freezer-box-hyderabad", "sri-sai-deekshitha-ambulance", "pooja-sounds"],
    local: true,
    primaryKeyword: "website for small business hyderabad",
    keywords: [
      "affordable website design hyderabad",
      "low cost website hyderabad",
      "business website development hyderabad",
      "website for local business",
      "website for shop hyderabad",
    ],
  },
  {
    slug: "startup-mvp-development",
    kind: "service",
    label: "Startup MVP development",
    metaTitle: "MVP Development for Startups in Hyderabad | Ignivance",
    metaDescription:
      "MVP and product development for startups: web apps, mobile apps and AI features, built in weeks and ready to grow. Hyderabad team working with founders across India.",
    eyebrow: "Startups · MVP",
    h1: "MVP Development for *Startups*",
    intro:
      "Get a working first version in front of real users quickly, built on code you can keep growing instead of throwing away.",
    answer:
      "Ignivance builds minimum viable products for startups: web apps, cross-platform mobile apps and AI features. We scope the smallest version that tests your idea, build it in stages with weekly demos, and hand over clean, documented code that your future team can extend.",
    sections: [
      {
        heading: "Scope small, learn fast",
        paras: [
          "Most MVPs fail by trying to build everything. We start with a short workshop to find the one job your product must do for its first users, then cut everything else to a later list.",
        ],
      },
      {
        heading: "Built in stages you can see",
        paras: [
          "You get a working preview link from the first weeks and a demo every week. Feedback goes straight into the next stage, so there are no surprises at launch.",
        ],
        bullets: ["Web apps in Next.js and TypeScript", "Android and iOS apps with Flutter or React Native", "Payments with Razorpay or Stripe", "AI features grounded in your own data", "Admin dashboards and analytics"],
      },
      {
        heading: "Ready for the next round",
        paras: [
          "The code is yours, in your repository, documented and typed. When you raise money or hire engineers, they build on it instead of starting again.",
        ],
      },
    ],
    included: ["Product scoping workshop", "Clickable design prototype", "MVP build with weekly demos", "Launch on web and app stores", "Analytics set-up", "Code handover and documentation"],
    faqs: [
      {
        question: "How long does an MVP take?",
        answer: "Most MVPs take six to twelve weeks, depending on scope. We agree the scope and price in writing first.",
      },
      {
        question: "Do you sign an NDA?",
        answer: "Yes. We are happy to sign an NDA before you share details of your idea.",
      },
      {
        question: "Do you take equity instead of fees?",
        answer: "We work on fixed fees so that you keep full ownership of your company and code.",
      },
    ],
    serviceSlugs: ["software-solutions", "app-development", "ai-solutions"],
    projectSlugs: ["grand-diva-international"],
    local: true,
    primaryKeyword: "mvp development company hyderabad",
    keywords: [
      "startup software development hyderabad",
      "mvp development india",
      "saas development company india",
      "product development for startups",
      "app development for startups hyderabad",
    ],
  },

  /* ---------------------------------------------------------------- industries */
  {
    slug: "ambulance-and-emergency-service-websites",
    kind: "industry",
    label: "Ambulance & emergency services",
    metaTitle: "Websites for Ambulance & Emergency Services | Ignivance",
    metaDescription:
      "Websites for ambulance operators and emergency services: one-tap calling, WhatsApp booking, local SEO for every area you cover. Five live projects in Hyderabad.",
    eyebrow: "Industry · Emergency services",
    h1: "Websites for Ambulance and Emergency *Services*",
    intro:
      "When someone searches for an ambulance, they need to call within seconds. We have built five live sites for emergency operators in Hyderabad, and every one is designed around that moment.",
    answer:
      "Ignivance builds websites for ambulance services and other emergency operators. The sites put a call button on every screen, load fast on weak mobile signal, list each service and area clearly, and are set up for local search so they appear when people search for an ambulance nearby.",
    sections: [
      {
        heading: "Designed for people in a hurry",
        paras: [
          "Visitors to an ambulance website are stressed and on a phone. The number is visible without scrolling, the call button follows them down the page, and WhatsApp is one tap away for sharing a location.",
          "Pages are kept light so they open quickly on a weak signal, and there are no pop-ups or slow animations in the way.",
        ],
      },
      {
        heading: "Every service and area found on Google",
        paras: [
          "People search for specific things: ICU ambulance, oxygen ambulance, outstation patient transfer, dead body freezer box. Each gets its own clear page with prices or how pricing works, so the site can appear for each search.",
          "We also set up the Google Business Profile and local schema, so the operator shows in map results across the areas they cover.",
        ],
      },
      {
        heading: "Proof from real projects",
        paras: [
          "Best Ambulance Service, Sri Sai Deekshitha Ambulance, Outstation Ambulance Services and Dead Body Freezer Box Hyderabad are all live sites we built. You can open each one from the projects below.",
        ],
      },
    ],
    included: ["Sticky call and WhatsApp buttons", "Page for each service type", "Area and route pages where genuine", "Google Business Profile set-up", "Local schema markup", "Call tracking"],
    faqs: [
      {
        question: "Can you show the website on Google for 'ambulance near me'?",
        answer:
          "We set up everything search engines need: service pages, Google Business Profile, schema and reviews. Rankings depend on competition and your profile, so we report progress rather than promise positions.",
      },
      {
        question: "Can patients book through WhatsApp?",
        answer: "Yes. WhatsApp buttons open a chat with a message already written, so the family only presses send.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing"],
    projectSlugs: ["best-ambulance-service", "sri-sai-deekshitha-ambulance", "outstation-ambulance", "dead-body-freezer-box-hyderabad"],
    local: true,
    primaryKeyword: "ambulance website design",
    keywords: [
      "website for ambulance service",
      "ambulance service website development",
      "healthcare transport website",
      "emergency service website design hyderabad",
      "funeral service website design",
    ],
  },
  {
    slug: "event-and-wedding-business-websites",
    kind: "industry",
    label: "Events & weddings",
    metaTitle: "Event & Wedding Business Websites | Ignivance",
    metaDescription:
      "Websites for event companies, wedding planners, sound and lighting, decorators and pageants: galleries that load fast, packages and easy booking enquiries.",
    eyebrow: "Industry · Events & weddings",
    h1: "Websites for Event and Wedding *Businesses*",
    intro:
      "Event customers buy with their eyes. We build sites that show your best work beautifully, load fast on phones, and turn admiration into booking enquiries.",
    answer:
      "Ignivance designs websites for event and wedding businesses such as sound and lighting companies, decorators, planners and pageants. The sites combine fast-loading photo and video galleries, clear packages, and enquiry forms that capture the date, venue and budget.",
    sections: [
      {
        heading: "Show the work without slowing the site",
        paras: [
          "Galleries are the heart of an event site, and the usual reason it is slow. We compress and size every image for the screen it is shown on, load galleries as visitors scroll, and keep video out of the way until someone presses play.",
        ],
      },
      {
        heading: "Enquiries that are easy to quote",
        paras: [
          "The enquiry form asks for the things you need to reply with a price: event type, date, venue, guest count and budget. It can go straight to WhatsApp so you reply in minutes.",
        ],
      },
      {
        heading: "Real projects",
        paras: [
          "We built the site for Pooja Sounds, a Hyderabad sound, lighting and decoration company, and for Grand Diva International, a global pageant.",
        ],
      },
    ],
    included: ["Fast photo and video galleries", "Packages and service pages", "Event enquiry form", "WhatsApp booking", "Instagram integration", "Local SEO for your city"],
    faqs: [
      {
        question: "Can I add new event photos myself?",
        answer: "Yes. We set up an editor so you can add albums after each event.",
      },
      {
        question: "Can the site show packages and prices?",
        answer: "Yes, either as fixed packages or as 'starting from' prices with an enquiry form for custom quotes.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing"],
    projectSlugs: ["pooja-sounds", "grand-diva-international"],
    local: true,
    primaryKeyword: "event management website design",
    keywords: [
      "wedding planner website design",
      "website for event company hyderabad",
      "sound and lighting website",
      "decorator website design",
      "pageant website development",
    ],
  },
  {
    slug: "clinic-and-hospital-websites",
    kind: "industry",
    label: "Clinics & hospitals",
    metaTitle: "Clinic & Hospital Website Design | Ignivance",
    metaDescription:
      "Websites for clinics, doctors, diagnostic centres and hospitals: doctor profiles, appointment booking, WhatsApp and local SEO so patients find you first.",
    eyebrow: "Industry · Healthcare",
    h1: "Websites for Clinics and *Hospitals*",
    intro:
      "Patients compare doctors online before they book. We build healthcare sites that explain treatments clearly, build trust and make booking simple.",
    answer:
      "Ignivance builds websites for clinics, doctors, diagnostic centres and hospitals. They include doctor profiles, treatment pages written in plain language, appointment booking or WhatsApp booking, and local SEO and medical schema so patients find the practice on Google search and Maps.",
    sections: [
      {
        heading: "Trust first",
        paras: [
          "Patients want to know who will treat them. Each doctor gets a profile with qualifications, experience and timings, and each treatment gets a page that explains it in plain language, reviewed by your team before publishing.",
        ],
      },
      {
        heading: "Booking without the phone queue",
        paras: [
          "Visitors can request an appointment online or on WhatsApp, choosing the doctor, branch and time. Your front desk gets the request instantly, and reminders can be automated.",
        ],
      },
      {
        heading: "Found for local searches",
        paras: [
          "Searches such as 'dermatologist near me' are decided largely in Google Maps. We optimise your Google Business Profile, add medical structured data and give each speciality and branch its own page.",
        ],
      },
    ],
    included: ["Doctor and speciality pages", "Online and WhatsApp appointments", "Branch and timing information", "Medical schema markup", "Google Business Profile optimisation", "Privacy-conscious forms"],
    faqs: [
      {
        question: "Can patients book appointments online?",
        answer: "Yes. We can add a booking form, WhatsApp booking or connect your existing practice software.",
      },
      {
        question: "Do you write the medical content?",
        answer: "We draft it in plain language from your input, and your doctors review and approve every page before it goes live.",
      },
    ],
    serviceSlugs: ["web-development", "digital-marketing", "business-automation"],
    projectSlugs: ["best-ambulance-service", "sri-sai-deekshitha-ambulance"],
    local: true,
    primaryKeyword: "hospital website design hyderabad",
    keywords: [
      "clinic website design",
      "doctor website development",
      "dental clinic website hyderabad",
      "diagnostic centre website",
      "healthcare website development india",
    ],
  },
  {
    slug: "real-estate-websites",
    kind: "industry",
    label: "Real estate",
    metaTitle: "Real Estate Website Development in Hyderabad | Ignivance",
    metaDescription:
      "Real estate websites for builders, developers and agents in Hyderabad: project pages, floor plans, location maps, brochures and lead capture that connects to your CRM.",
    eyebrow: "Industry · Real estate",
    h1: "Real Estate Websites That Capture *Leads*",
    intro:
      "Buyers research projects for months before they visit. We build real estate sites that answer their questions and capture serious leads for your sales team.",
    answer:
      "Ignivance develops real estate websites for builders, developers and agents in Hyderabad. Each project gets a page with floor plans, amenities, location map, approvals and brochure download, and every enquiry goes to your CRM or WhatsApp with the project and budget attached.",
    sections: [
      {
        heading: "A page for every project",
        paras: [
          "Each project gets its own page with configurations, carpet areas, floor plans, amenities, approvals and a location map with nearby schools, offices and transport. That page can rank for the project name and the locality.",
        ],
      },
      {
        heading: "Leads your team can act on",
        paras: [
          "Brochure downloads and site-visit requests capture the buyer's name, number, budget and preferred project. Leads can go straight into a CRM, so your sales team follows up while interest is high.",
        ],
      },
    ],
    included: ["Project and listing pages", "Floor plans and galleries", "Location maps", "Brochure download with lead capture", "CRM and WhatsApp integration", "Ad landing pages"],
    faqs: [
      {
        question: "Can you connect the website to our CRM?",
        answer: "Yes. We connect forms to your CRM, or build a simple lead dashboard if you do not have one.",
      },
      {
        question: "Can we add new projects ourselves?",
        answer: "Yes. New projects and listings can be added from an editor without a developer.",
      },
    ],
    serviceSlugs: ["web-development", "software-solutions", "digital-marketing"],
    projectSlugs: [],
    local: true,
    primaryKeyword: "real estate website development hyderabad",
    keywords: ["real estate website design", "builder website design hyderabad", "property listing website development", "real estate crm integration"],
  },
  {
    slug: "restaurant-and-cafe-websites",
    kind: "industry",
    label: "Restaurants & cafes",
    metaTitle: "Restaurant & Cafe Websites in Hyderabad | Ignivance",
    metaDescription:
      "Restaurant and cafe websites with menus that load fast, table booking, direct online ordering to cut commission, and Google Maps visibility in your area.",
    eyebrow: "Industry · Food & hospitality",
    h1: "Websites for Restaurants and *Cafes*",
    intro:
      "Your website should help hungry people decide in seconds: menu, photos, location, timings, and a way to book or order directly.",
    answer:
      "Ignivance builds websites for restaurants, cafes and cloud kitchens with fast mobile menus, table booking, direct online ordering with UPI payments, and Google Business Profile optimisation, so diners can find, choose and order without paying aggregator commission on every order.",
    sections: [
      {
        heading: "Menus people can actually read",
        paras: [
          "A PDF menu is hard to read on a phone and invisible to Google. We build the menu as a real page with categories, prices and photos, which you can update yourself when prices change.",
        ],
      },
      {
        heading: "Direct orders and bookings",
        paras: [
          "Direct ordering with Razorpay or UPI lets regular customers order without the aggregator commission. Table booking can go to WhatsApp or a simple dashboard.",
        ],
      },
    ],
    included: ["Mobile menu page", "Table booking", "Direct ordering with UPI", "Google Business Profile set-up", "Photo galleries", "Offers and events pages"],
    faqs: [
      {
        question: "Can customers order food directly from my website?",
        answer: "Yes. We can add ordering with UPI and card payments, delivered by your own staff or a delivery partner.",
      },
      {
        question: "Can I update menu prices myself?",
        answer: "Yes. The menu is editable from a simple dashboard.",
      },
    ],
    serviceSlugs: ["web-development", "ecommerce", "digital-marketing"],
    projectSlugs: [],
    local: true,
    primaryKeyword: "restaurant website design hyderabad",
    keywords: ["cafe website design", "restaurant online ordering website", "cloud kitchen website development", "restaurant table booking website"],
  },
  {
    slug: "school-and-coaching-websites",
    kind: "industry",
    label: "Schools & coaching",
    metaTitle: "School & Coaching Centre Websites | Ignivance",
    metaDescription:
      "Websites for schools, colleges and coaching institutes: courses, fees, results, admissions enquiries and parent communication, built to rank locally.",
    eyebrow: "Industry · Education",
    h1: "Websites for Schools and Coaching *Centres*",
    intro:
      "Parents and students compare institutes online. We build education websites that make courses, results and admissions clear and turn visits into enquiries.",
    answer:
      "Ignivance builds websites for schools, colleges and coaching centres with course and fee pages, results and faculty profiles, admission enquiry forms, and local SEO for each branch, so parents and students can compare options and enquire easily.",
    sections: [
      {
        heading: "Everything parents ask about",
        paras: [
          "Courses, batches, fees, faculty, results, facilities, transport and admission dates. Each has a clear place, so the admissions team answers fewer repeated calls.",
        ],
      },
      {
        heading: "Admissions season ready",
        paras: [
          "Admission enquiry forms capture the class or course, and campaigns get their own landing pages. Enquiries can flow into a CRM or WhatsApp for quick follow-up.",
        ],
      },
    ],
    included: ["Course and fee pages", "Faculty and results pages", "Admission enquiry forms", "Branch pages", "Notice board and events", "Campaign landing pages"],
    faqs: [
      {
        question: "Can we post notices and results ourselves?",
        answer: "Yes. Staff can post notices, events and results from an editor.",
      },
      {
        question: "Can you build a student or parent portal?",
        answer: "Yes. Portals for attendance, fees or study material are custom software projects we quote separately.",
      },
    ],
    serviceSlugs: ["web-development", "software-solutions", "digital-marketing"],
    projectSlugs: [],
    local: true,
    primaryKeyword: "school website design hyderabad",
    keywords: ["coaching institute website design", "college website development", "education website design india", "admission enquiry website"],
  },
];

export const serviceLandings = landingPages.filter((p) => p.kind === "service");
export const industryLandings = landingPages.filter((p) => p.kind === "industry");
export const landingHref = (p: LandingPage) => (p.kind === "industry" ? `/industries/${p.slug}` : `/${p.slug}`);
export const getLanding = (kind: LandingPage["kind"], slug: string) => landingPages.find((p) => p.kind === kind && p.slug === slug);

/* Places we serve. Listed once (no thin per-area pages). */
export const hyderabadAreas = [
  "Hitech City", "Gachibowli", "Madhapur", "Kondapur", "Kukatpally", "Miyapur", "Manikonda", "Financial District",
  "Jubilee Hills", "Banjara Hills", "Ameerpet", "Begumpet", "Secunderabad", "Somajiguda", "Himayatnagar", "Abids",
  "Dilsukhnagar", "LB Nagar", "Uppal", "Kompally", "Shamshabad", "Mehdipatnam", "Tolichowki", "Nizampet",
];
export const widerAreas = ["Telangana", "Warangal", "Karimnagar", "Andhra Pradesh", "Vijayawada", "Visakhapatnam", "Bengaluru", "Chennai", "Pune", "Mumbai", "Delhi NCR", "Clients abroad, remotely"];
