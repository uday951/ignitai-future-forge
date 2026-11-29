import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Lane, SectionHeader } from "@/components/layout/Accent";
import { Hero } from "@/components/home/Hero";
import { BuildTrack } from "@/components/home/BuildTrack";
import { DeviceStage } from "@/components/home/DeviceStage";
import { PlanBuilder } from "@/components/home/PlanBuilder";
import { Receipt } from "@/components/home/Receipt";
import { TabSwitcher } from "@/components/home/TabSwitcher";
import { Founders } from "@/components/home/Founders";
import { IgniteForm } from "@/components/home/IgniteForm";
import { SparkJourney } from "@/components/spark/SparkJourney";
import { SearchLinks, homeFaqs } from "@/components/home/SearchLinks";
import { AreasServed } from "@/components/landing/AreasServed";
import { FaqList } from "@/components/FaqList";

export const metadata = constructMetadata({
  title: "Web Development Company in Hyderabad | Ignivance",
  description:
    "Ignivance is a web development company in Hyderabad building fast websites, e-commerce, apps, custom software and SEO. Websites from ₹85,000, fixed quotes.",
  path: "/",
});

/*
 * Homepage: one spark travels from the logo, through seven interactive sections, to the footer.
 * Section order and backgrounds: white, paper-2, white, paper-2, ink band, white, paper-2, white.
 */
export default function Home() {
  return (
    <>
      <SparkJourney />

      <Hero />
      <BuildTrack />

      <section aria-labelledby="inside-heading" className="section relative bg-white" data-section="Inside a project" id="inside">
        <Lane side="left" />
        <SectionHeader
          id="inside-heading"
          eyebrow="Inside a project"
          title="Real Work, Up *Close*"
          sub="Tap the numbers to see what we built and why. Hover the screen to scroll the page."
        />
        <div className="wrap mt-14">
          <DeviceStage />
        </div>
      </section>

      <section aria-labelledby="services-heading" className="section relative bg-paper-2" data-section="Services" id="services">
        <Lane side="left" />
        <SectionHeader
          id="services-heading"
          eyebrow="Services"
          title="Pick What You *Need*"
          sub="Choose the services you want. We show our published starting prices, and quote the rest after a short call."
        />
        <div className="wrap mt-14">
          <PlanBuilder />
        </div>
      </section>

      <Receipt />

      <section aria-labelledby="work-heading" className="section relative bg-white" data-section="Work" id="work">
        <Lane side="left" />
        <SectionHeader
          id="work-heading"
          eyebrow="Live work"
          title="Work You Can Visit *Today*"
          sub="Real client sites, live right now. Hover a page to scroll it, or open the site."
        />
        <div className="wrap mt-14">
          <TabSwitcher />
        </div>
      </section>

      <Founders />

      <SearchLinks />

      <div className="relative">
        <Lane side="right" />
        <Lane side="right" at="bottom" />
        <AreasServed className="bg-paper-2" />
      </div>

      <section aria-labelledby="home-faq-heading" className="section relative bg-white" data-section="Questions" id="questions">
        <Lane side="right" />
        <SectionHeader id="home-faq-heading" eyebrow="Questions" title="Before You *Ask*" />
        <div className="wrap above-path mt-12 max-w-[48rem]">
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <section aria-labelledby="ignite-heading" className="section relative bg-paper-2" data-section="Start" id="ignite">
        <Lane side="right" />
        <SectionHeader
          id="ignite-heading"
          eyebrow="Your next project"
          title="Your Next Build Starts *Here*"
          sub="Tell us what you need in a few lines. We reply with questions, a plan and a fixed quote."
        />
        <div className="wrap above-path mt-12 max-w-[46rem]">
          <IgniteForm />
        </div>
      </section>
    </>
  );
}
