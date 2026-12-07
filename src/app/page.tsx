import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Lane, SectionHeader } from "@/components/layout/Accent";
import { Intro } from "@/components/home/Intro";
import { Hero } from "@/components/home/Hero";
import { ClientLogos, WorkCards } from "@/components/home/WorkCards";
import { ServiceList } from "@/components/home/ServiceList";
import { ProcessPath } from "@/components/home/ProcessPath";
import { DeviceStage } from "@/components/home/DeviceStage";
import { Founders } from "@/components/home/Founders";
import { Statement } from "@/components/home/Statement";
import { FinalCta } from "@/components/home/FinalCta";
import { SearchLinks, homeFaqs } from "@/components/home/SearchLinks";
import { AreasServed } from "@/components/landing/AreasServed";
import { FaqList } from "@/components/FaqList";
import { company } from "@/data/company";

export const metadata = constructMetadata({
  title: "Web Development Company in Hyderabad | Ignivance",
  description:
    "Ignivance is a web development company in Hyderabad building fast websites, e-commerce, apps, custom software and SEO. Websites from ₹85,000, fixed quotes.",
  path: "/",
});

/*
 * Homepage, told as one story: intro, hero, clients, work, services, the process on a dark band
 * (its ember line draws as you scroll and runs on into the next section), inside a project,
 * founders, the after-launch statement, specialities, areas, questions, and the closing card.
 * Mostly white, with dark scenes in between.
 */
export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <ClientLogos />
      <WorkCards />
      <ServiceList />
      <ProcessPath />

      <section aria-labelledby="inside-heading" className="section relative bg-white" data-section="Inside a project" id="inside">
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

      <Founders />
      <Statement />
      <SearchLinks />

      <div className="relative">
        <Lane side="right" />
        <AreasServed className="bg-white" />
      </div>

      <section aria-labelledby="home-faq-heading" className="section relative bg-paper-2" data-section="Questions" id="questions">
        <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="eyebrow" data-reveal>
              Questions
            </p>
            <h2 id="home-faq-heading" className="t-h2 mt-5" data-reveal="mask">
              <span className="ln">
                <span>Questions</span>
              </span>
              <span className="ln" style={{ "--i": 1 } as React.CSSProperties}>
                <span>
                  Clients <em className="t-accent">Ask.</em>
                </span>
              </span>
            </h2>
            <p className="t-small mt-5 max-w-[22rem]" data-reveal data-delay="200">
              Something else on your mind?{" "}
              <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="link-draw font-bold text-ink">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div data-reveal data-delay="150">
            <FaqList faqs={homeFaqs} numbered />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
