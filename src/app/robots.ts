import { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: ["OAI-SearchBot", "PerplexityBot", "Applebot-Extended"],
        allow: "/",
        disallow: ["/admin/"],
      },
      {
        userAgent: ["Google-Extended", "GPTBot", "ClaudeBot"],
        allow: ["/", "/blog/", "/services/", "/projects/", "/how-we-built-this-site"],
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${company.url}/sitemap.xml`,
  };
}
