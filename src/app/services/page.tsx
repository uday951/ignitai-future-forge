import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/Accent";
import { PlanBuilder } from "@/components/home/PlanBuilder";
import { CtaBand } from "@/components/layout/CtaBand";
import { FaqSection, ProjectCards, ServiceCards, TechBand } from "@/components/layout/Blocks";
import { BuildTrack } from "@/components/home/BuildTrack";
import { additionalServices, services } from "@/data/services";
import { projects } from "@/data/projects";
import { constructMetadata, getServiceJsonLd } from "@/lib/seo";
import { landingHref, landingPages } from "@/data/landings";

export const metadata: Metadata = constructMetadata({
  title: "Web Development Services in Hyderabad | Ignivance",
  description:
    "Web development services in Hyderabad: websites, e-commerce, custom software, ERP and CRM, mobile apps, AI, SEO and digital marketing, with published starting prices.",
  path: "/services",
});

const faqs = [services[0].faqs[0], services[2].faqs[0], services[4].faqs[0], services[5].faqs[1], services[6].faqs[1]];

export default function ServicesPage() {
  const technologies = Array.from(new Set(services.flatMap((s) => s.technologies)));

  return (
    <>
      {services.map((s) => (
        <script key={s.slug} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getServiceJsonLd(s)) }} />
      ))}

      <PageHero
        image="page-services"
        wash="canopy"
        eyebrow="Our services"
        title="What We *Build*."
        intro="From websites and applications to intelligent business systems, we build digital solutions that help businesses move forward."
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
        ]}
      >
        <Link href="/contact" className="btn btn-primary">
          Start a Project <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      <section aria-label="Specialities" className="pb-16">
        <div className="wrap text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Specialities and industries</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {landingPages.map((p) => (
              <li key={p.slug}>
                <Link href={landingHref(p)} className="chip">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="plan-heading" className="section bg-paper-2">
        <SectionHeader
          id="plan-heading"
          eyebrow="Build your plan"
          title="Pick What You *Need*"
          sub="Choose the services you want. We show our published starting prices, and quote the rest after a short call."
        />
        <div className="wrap mt-14">
          <PlanBuilder />
        </div>
      </section>

      <section aria-labelledby="all-heading" className="section">
        <SectionHeader
          id="all-heading"
          eyebrow="All services"
          title="Seven Ways We *Help*"
          sub="Each service has its own page with the full scope, process, technologies and questions. Most clients combine two or three."
        />
        <div className="wrap mt-14">
          <ServiceCards items={services} />
          <div className="mt-10 text-center" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Also offered</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
              {additionalServices.map((a) => (
                <li key={a.title}>
                  <Link href={`/services/${a.parentSlug}`} className="chip">
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TechBand
        id="tech-heading"
        title="The Right Tools for Each *Job*"
        sub="We choose technology for your goals, budget and team, and explain why before we start."
        items={technologies}
      />

      <BuildTrack />

      <section aria-labelledby="projects-heading" className="section">
        <SectionHeader id="projects-heading" eyebrow="Recent work" title="Projects We Have *Shipped*" />
        <div className="wrap mt-12">
          <ProjectCards items={projects} />
          <p className="mt-8 text-center">
            <Link href="/projects" className="link-draw font-bold text-ember-strong">
              See all work
            </Link>
          </p>
        </div>
      </section>

      <FaqSection id="faq-heading" title="Questions Clients Ask *First*" faqs={faqs} className="bg-paper-2" />

      <CtaBand title="Not sure what *fits*?" text="Describe the problem in a few lines. We will tell you what we would build and what it would take." />
    </>
  );
}
