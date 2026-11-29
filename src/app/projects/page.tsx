import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { TabSwitcher } from "@/components/home/TabSwitcher";
import { SectionHeader } from "@/components/layout/Accent";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Projects | Websites and Digital Products by Ignivance",
  description:
    "Websites and digital products built by Ignivance for Pooja Sounds, Best Ambulance Service, Outstation Ambulance, Sri Sai Deekshitha Ambulance and more.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image="page-projects"
        wash="canopy"
        eyebrow="Our projects"
        title="Work You Can *Visit*."
        intro="Real client sites, live right now. Switch tabs, hover a page to scroll it, or open the site."
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Projects", item: "/projects" },
        ]}
      />
      <section aria-label="Live client sites" className="pb-20 md:pb-28">
        <div className="wrap">
          <TabSwitcher />
        </div>
      </section>
      <section aria-labelledby="all-heading" className="section bg-paper-2">
        <SectionHeader
          id="all-heading"
          eyebrow="All projects"
          title="Every Project, One *Place*"
          sub="Filter by type. Each case study links to the live site."
        />
        <div className="wrap mt-12">
          <ProjectsGrid
            categories={PROJECT_CATEGORIES}
            projects={projects.map((p) => ({
              slug: p.slug,
              name: p.clientName,
              industry: p.industry,
              categories: p.categories,
              summary: p.summary,
              screenshot: p.screenshot?.src ?? null,
              logo: p.logoPath,
            }))}
          />
        </div>
      </section>
      <CtaBand title="Want your site *next*?" />
    </>
  );
}
