import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BuildTrack } from "@/components/home/BuildTrack";
import { SectionHeader } from "@/components/layout/Accent";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/layout/CtaBand";
import { processPhases } from "@/data/process";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "How a Website Project Runs",
  description:
    "The five stages of an Ignivance website project, from discovery to launch: what we need from you, what you receive and how long each stage takes.",
  path: "/process",
  keywords: ["web development process", "website project timeline"],
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        image="page-about"
        eyebrow="How we work"
        title="Five Stages, No *Surprises*."
        intro="This is the plan we share on the first call. Every stage ends with something you can review and approve."
        compact
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Process", item: "/process" },
        ]}
      />
      <BuildTrack />

      <section aria-labelledby="detail-heading" className="section">
        <SectionHeader
          id="detail-heading"
          eyebrow="Stage by stage"
          title="Every Stage in *Detail*"
          sub="What we need from you, what you receive, and the rules we keep at each step."
        />
        <nav aria-label="Stages" className="wrap mt-10">
          <ol className="flex flex-wrap justify-center gap-2.5">
            {processPhases.map((p) => (
              <li key={p.step}>
                <a href={`#stage-${p.step}`} className="chip">
                  <span className="font-mono text-xs text-ember-strong">{p.step}</span> {p.duration}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="wrap mt-12 max-w-[60rem] space-y-5">
          {processPhases.map((phase) => (
            <section
              key={phase.step}
              id={`stage-${phase.step}`}
              aria-labelledby={`stage-${phase.step}-title`}
              className="card p-6 md:p-10"
              data-reveal
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-mono text-sm text-white">{phase.step}</span>
                <span className="rounded-full bg-mist px-3 py-1 text-sm font-semibold text-ink">{phase.duration}</span>
              </div>
              <h2 id={`stage-${phase.step}-title`} className="t-h3 mt-5">
                {phase.name}
              </h2>
              <p className="mt-3 text-[1.1875rem] font-medium leading-snug tracking-[-0.01em] text-ink">{phase.tagline}</p>
              <p className="t-small mt-3 max-w-prose">{phase.description}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["What we need from you", phase.inputsRequired],
                  ["What you receive", phase.clientDeliverables],
                ].map(([title, list]) => (
                  <div key={title as string} className="rounded-card bg-paper-2 p-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{title as string}</h3>
                    <ul className="mt-3 space-y-2 text-[0.9375rem] text-text">
                      {(list as string[]).map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <Check size={16} strokeWidth={2.5} className="mt-1 flex-none text-ember" aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-l-2 border-ember pl-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Rules we keep</h3>
                <ul className="mt-2 space-y-1 text-[0.9375rem] text-ink">
                  {phase.rulesWeFollow.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section aria-labelledby="after-heading" className="section bg-paper-2">
        <SectionHeader
          id="after-heading"
          eyebrow="After launch"
          title="We Stay *After* Launch"
          sub="Most clients keep us on a monthly plan for updates, monitoring and small features. You can also take the code in-house: the repository, design files and hosting accounts are yours."
        />
        <p className="mt-8 text-center">
          <Link href="/services/web-development" className="link-draw font-bold text-ember-strong">
            Maintenance and support
          </Link>
        </p>
      </section>

      <CtaBand title="Ready for the first *call*?" text="Send a brief and we will book a 30 minute call to walk through stage one with you." />
    </>
  );
}
