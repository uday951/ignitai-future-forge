import { Metadata } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import type { LandingPage } from "@/data/landings";

/** Absolute URL with the trailing slash the static export serves. */
export const abs = (path: string) => `${company.url}${path === "/" || path === "" ? "/" : `${path.replace(/\/$/, "")}/`}`;

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

function formatSeoTitle(rawTitle: string): string {
  if (rawTitle.includes("Ignivance")) {
    if (rawTitle.length <= 60) return rawTitle;
    const lastSpace = rawTitle.lastIndexOf(" ", 57);
    return (lastSpace > 20 ? rawTitle.slice(0, lastSpace) : rawTitle.slice(0, 57)) + "...";
  }
  const withFullBrand = `${rawTitle} | Ignivance Technology`;
  if (withFullBrand.length <= 60) return withFullBrand;

  const withShortBrand = `${rawTitle} | Ignivance`;
  if (withShortBrand.length <= 60) return withShortBrand;

  // Long article titles: keep the whole headline and drop the brand rather than cutting mid-phrase.
  // Search engines show what fits; a chopped title reads as broken in tabs and shares.
  return rawTitle;
}

function formatSeoDescription(desc: string): string {
  if (desc.length <= 158) return desc;
  const lastSpace = desc.lastIndexOf(" ", 155);
  return (lastSpace > 80 ? desc.slice(0, lastSpace) : desc.slice(0, 155)) + "...";
}

export function constructMetadata({
  title,
  description,
  path,
  keywords = [],
  ogType = "website",
  publishedTime,
  modifiedTime,
  authors
}: SEOProps): Metadata {
  const url = abs(path); // trailing slash: static export serves folders
  const formattedTitle = formatSeoTitle(title);
  const formattedDesc = formatSeoDescription(description);

  return {
    title: formattedTitle,
    description: formattedDesc,
    ...(keywords.length ? { keywords } : {}),
    authors: authors ? authors.map(name => ({ name })) : [{ name: "Uday Kiran" }, { name: "Mahathi Godala" }],
    creator: "Ignivance Technology",
    publisher: "Ignivance Technology",
    metadataBase: new URL(company.url),
    alternates: {
      canonical: url
    },
    openGraph: {
      title: formattedTitle,
      description: formattedDesc,
      url,
      siteName: company.name,
      locale: "en_IN",
      type: ogType,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ignivance: where ideas take shape" }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      ...(modifiedTime ? { modifiedTime } : {})
    },
    twitter: {
      card: "summary_large_image",
      title: formattedTitle,
      description: formattedDesc,
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1
      }
    }
  };
}

// JSON-LD Schemas
export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${company.url}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: company.url,
    logo: `${company.url}/logo.png`,
    image: `${company.url}/og-image.jpg`,
    slogan: company.tagline,
    description: company.positioning,
    email: company.contact.email,
    telephone: company.contact.phone,
    priceRange: "₹₹₹",
    foundingDate: "2024",
    founder: [
      {
        "@type": "Person",
        name: "Uday Kiran",
        jobTitle: "Founder & CEO",
        sameAs: [
          "https://www.linkedin.com/in/udaykiran-koshika-a51142283/",
          "https://github.com/uday951"
        ]
      },
      {
        "@type": "Person",
        name: "Mahathi Godala",
        jobTitle: "Co-Founder",
        sameAs: [
          "https://www.linkedin.com/in/godala-mahathi/",
          "https://github.com/mahathireddy02"
        ]
      }
    ],
    // Remote team: city only, no street address.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN"
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: company.contact.phone,
      email: company.contact.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Telugu"]
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "19:30"
    },
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "State", name: "Telangana" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" }
    ],
    knowsAbout: [
      ...services.map((sv) => sv.title),
      "Web development", "Website design", "Search engine optimisation", "Next.js", "React", "UI/UX design", "Mobile app development", "AI automation"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ignivance services",
      itemListElement: services.map((sv) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: sv.title, url: abs(`/services/${sv.slug}`) },
      })),
    },
    sameAs: [company.social.linkedin, company.social.instagram, company.social.github, company.social.googleBusiness].filter(Boolean)
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${company.url}/#website`,
    url: abs("/"),
    name: company.name,
    alternateName: ["Ignivance", "Ignivance Technology Hyderabad"],
    description: company.positioning,
    publisher: {
      "@id": `${company.url}/#organization`
    },
    inLanguage: "en-IN"
  };
}

export function getBreadcrumbJsonLd(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item.startsWith("http") ? crumb.item : abs(crumb.item)
    }))
  };
}

export function getServiceJsonLd(service: { title: string; slug: string; summary: string; startingAt: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.summary,
    url: abs(`/services/${service.slug}`),
    provider: { "@id": `${company.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "Country", name: "India" }
    ],
    ...(service.startingAt
      ? { offers: { "@type": "Offer", priceCurrency: "INR", description: `Starts at ${service.startingAt}` } }
      : {}),
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function getCreativeWorkJsonLd(work: {
  clientName: string;
  slug: string;
  summary: string;
  industry: string;
  liveUrl: string;
  year: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${work.clientName} website`,
    headline: work.summary,
    creator: {
      "@id": `${company.url}/#organization`
    },
    about: work.industry,
    ...(work.year ? { dateCreated: work.year } : {}),
    url: abs(`/projects/${work.slug}`),
    sameAs: work.liveUrl
  };
}

export function getArticleJsonLd(post: {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  author: { name: string; role: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: abs(`/blog/${post.slug}`),
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role
    },
    publisher: {
      "@id": `${company.url}/#organization`
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": abs(`/blog/${post.slug}`)
    }
  };
}

/* Search landing pages: the page itself plus the service it describes. */
export function getLandingJsonLd(page: LandingPage, path: string, name: string) {
  const url = abs(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${company.url}/#website` },
        about: { "@id": `${url}#service` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1"] }
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: page.label,
        description: page.answer,
        url,
        provider: { "@id": `${company.url}/#organization` },
        areaServed: page.local
          ? [{ "@type": "City", name: "Hyderabad" }, { "@type": "State", name: "Telangana" }, { "@type": "Country", name: "India" }]
          : [{ "@type": "Country", name: "India" }]
      }
    ]
  };
}
