import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { landingHref, serviceLandings } from "@/data/landings";

export interface NavLink {
  label: string;
  href: string;
}

export const navigationConfig = {
  primary: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/projects" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
  ] as NavLink[],
  footer: {
    company: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Careers", href: "/careers" },
      { label: "Journal", href: "/blog" },
      { label: "How we work", href: "/process" },
      { label: "Industries", href: "/industries" },
    ] as NavLink[],
    services: services.map((s) => ({ label: s.label, href: `/services/${s.slug}` })),
    specialities: [
      ...serviceLandings.map((p) => ({ label: p.label, href: landingHref(p) })),
      { label: "Industries", href: "/industries" },
    ] as NavLink[],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ] as NavLink[],
  },
};

export function getRelatedForService(serviceSlug: string) {
  return {
    service: services.find((s) => s.slug === serviceSlug),
    relatedProjects: projects.filter((p) => p.serviceSlugs.includes(serviceSlug)),
    relatedArticles: blogPosts.filter((b) => b.relatedServiceSlug === serviceSlug),
    otherServices: services.filter((s) => s.slug !== serviceSlug),
  };
}

export function getRelatedForProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  return {
    project,
    relatedServices: services.filter((s) => project?.serviceSlugs.includes(s.slug)),
    otherProjects: projects.filter((p) => p.slug !== slug),
  };
}

export function getRelatedForBlog(blogSlug: string) {
  const post = blogPosts.find((b) => b.slug === blogSlug);
  return {
    post,
    relatedService: services.find((s) => s.slug === post?.relatedServiceSlug),
    relatedProject: projects.find((p) => p.slug === post?.relatedCaseStudySlug),
    otherPosts: blogPosts.filter((b) => b.slug !== blogSlug).slice(0, 2),
  };
}
