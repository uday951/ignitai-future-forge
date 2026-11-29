import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { SectionHeader } from "@/components/layout/Accent";
import { StepCards } from "@/components/layout/Blocks";
import { Founders } from "@/components/home/Founders";
import { company, milestones, values } from "@/data/company";
import { growthStages } from "@/data/process";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "About Ignivance | Technology & Digital Solutions, Hyderabad",
  description:
    "Ignivance is a technology and digital business solutions company in Hyderabad, founded in 2024. Our story, mission, values, approach and team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="page-about"
        eyebrow="About Ignivance"
        title="A Small Team That Builds With *Care*."
        intro={company.positioning}
        crumbs={[
          { name: "Home", item: "/" },
          { name: "About", item: "/about" },
        ]}
      />

      {/* Story */}
      <section aria-labelledby="story-heading" className="section bg-paper-2">
        <SectionHeader id="story-heading" eyebrow="Our story" title={`Started in Hyderabad in *${company.establishedYear}*`} />
        <div className="wrap mt-10 max-w-[44rem] space-y-5 text-center text-[1.125rem] leading-relaxed text-text" data-reveal>
          <p>
            We started Ignivance with a simple belief: a good idea deserves more than a template. It deserves a clear
            strategy, the right technology and careful execution.
          </p>
          <p className="text-muted">{company.supporting}</p>
          <p className="text-muted">
            Today we design and build {company.whatWeBuild.charAt(0).toLowerCase() + company.whatWeBuild.slice(1)}
          </p>
        </div>
      </section>

      {/* Mission and vision */}
      <section aria-labelledby="mission-heading" className="py-6 md:py-10">
        <div className="wrap">
          <div className="on-dark rounded-frame bg-ink px-6 py-16 text-center md:px-14 md:py-24">
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-heading" className="t-h2 mx-auto mt-5 max-w-[24ch]">
              {company.mission}
            </h2>
            {company.vision ? (
              <>
                <p className="eyebrow mt-14">Our vision</p>
                <p className="t-h3 mx-auto mt-4 max-w-[36ch]">{company.vision}</p>
              </>
            ) : (
              process.env.NODE_ENV !== "production" && (
                <p className="draft-note mx-auto mt-10 max-w-md !bg-transparent !text-white/80">
                  Add the vision statement in src/data/company.ts (vision). Hidden on the live site until then.
                </p>
              )
            )}
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="section">
        <SectionHeader id="values-heading" eyebrow="Core values" title="What We Hold Every Project *To*" />
        <ol className="wrap mt-12 grid max-w-[60rem] gap-4 md:grid-cols-2">
          {values.map((v) => (
            <li key={v.number} className="card card-lift p-7" data-reveal>
              <span className="font-mono text-sm text-ember-strong">{v.number}</span>
              <h3 className="t-h3 mt-3">{v.title}</h3>
              <p className="mt-3 text-[1.0625rem] font-medium leading-snug text-ink">{v.summary}</p>
              <p className="t-small mt-2">{v.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Journey: shown only with real milestones */}
      {milestones.length >= 2 && (
        <section aria-labelledby="journey-heading" className="section bg-paper-2">
          <SectionHeader id="journey-heading" eyebrow="Our journey" title="How We *Got* Here" />
          <ol className="wrap mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <li key={m.year + m.text} className="card p-6">
                <p className="text-3xl font-semibold text-ink">{m.year}</p>
                <p className="t-small mt-2">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Approach */}
      <section aria-labelledby="approach-heading" className="section bg-paper-2">
        <SectionHeader id="approach-heading" eyebrow="Our approach" title="How a Project *Runs*" />
        <div className="wrap mt-12">
          <StepCards steps={growthStages.map((s) => ({ title: s.name, text: s.text }))} />
        </div>
      </section>

      <Founders />

      <CtaBand title="Let's build something *together*." />
    </>
  );
}
