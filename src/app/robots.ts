import { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: ["OAI-SearchBot", "PerplexityBot", "Applebot-Extended"],
        allow: "/",
      },
      {
        userAgent: ["Google-Extended", "GPTBot", "ClaudeBot"],
        allow: ["/", "/blog/", "/services/", "/projects/", "/how-we-built-this-site"],
        disallow: ["/api/"],
      },
    ],
    sitemap: `${company.url}/sitemap.xml`,
    host: company.url,
  };
}
