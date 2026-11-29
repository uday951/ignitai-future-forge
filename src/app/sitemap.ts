import { MetadataRoute } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { landingHref, landingPages } from "@/data/landings";

const SITE_UPDATED = new Date("2026-11-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = company.url;

  // 1. Core Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/process/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/how-we-built-this-site/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/careers/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/cookies/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // 2. Individual Service Pages
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}/`,
    lastModified: SITE_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 3. Individual Case Study Pages
  const workRoutes: MetadataRoute.Sitemap = projects.map((work) => ({
    url: `${baseUrl}/projects/${work.slug}/`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // 4. Individual Blog Posts
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // 5. Search landing pages and the industries hub
  const landingRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/industries/`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    ...landingPages.map((p) => ({
      url: `${baseUrl}${landingHref(p)}/`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: p.kind === "service" ? 0.9 : 0.8,
    })),
  ];

  return [...staticRoutes, ...serviceRoutes, ...landingRoutes, ...workRoutes, ...blogRoutes];
}
