import React from "react";
import type { Metadata } from "next";
import { BriefcaseBusiness, ChevronDown, Mail } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { SectionHeader } from "@/components/layout/Accent";
import { values } from "@/data/company";
import { careersEmail, positions } from "@/data/careers";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Careers at Ignivance | Hyderabad",
  description:
    "Work with Ignivance in Hyderabad on websites, software, apps and AI solutions. See open positions or send us your CV.",
  path: "/careers",
});

const WORKING = [
  { title: "Real work from day one", text: "You work on live client projects, with a senior person reviewing and pairing with you." },
  { title: "Close to the client", text: "There are no layers between you and the people you build for, so you see the impact of your work." },
  { title: "Room to grow", text: "We are a young company. People who take ownership grow quickly with it." },
];

export default function CareersPage() {
  const mail = (subject: string) => `mailto:${careersEmail}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <PageHero
        image="page-careers"
        eyebrow="Careers"
        title="Build With *Us*."
        intro="We are building a team of people who care about good design, clean engineering and the businesses we serve."
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Careers", item: "/careers" },
        ]}
      />

      <section aria-labelledby="working-heading" className="section bg-paper-2">
        <SectionHeader id="working-heading" eyebrow="Working at Ignivance" title="Small Team, Real *Responsibility*" />
        <ul className="wrap mt-12 grid gap-4 md:grid-cols-3">
          {WORKING.map((w, i) => (
            <li key={w.title} className="card p-7" data-reveal>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-sm text-white">{i + 1}</span>
              <h3 className="t-h3 mt-5">{w.title}</h3>
              <p className="t-small mt-2">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="culture-heading" className="py-6 md:py-10">
        <div className="wrap">
          <div className="on-dark rounded-frame bg-ink px-6 py-16 md:px-12 md:py-24">
            <SectionHeader id="culture-heading" eyebrow="Culture and values" title="How We Work *Together*" />
            <ol className="mx-auto mt-12 grid max-w-[56rem] gap-3 sm:grid-cols-2">
              {values.map((v) => (
                <li key={v.number} className="rounded-card bg-white/5 p-6 ring-1 ring-white/10" data-reveal>
                  <span className="font-mono text-sm text-ember-soft">{v.number}</span>
                  <h3 className="t-h3 mt-2">{v.title}</h3>
                  <p className="t-small mt-2">{v.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="roles-heading" className="section">
        <SectionHeader id="roles-heading" eyebrow="Join us" title="Open *Positions*" />
        <div className="wrap mt-12 max-w-[48rem]">
          {positions.length === 0 ? (
            <div className="card p-8 text-center md:p-10">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mist text-ink">
                <BriefcaseBusiness size={28} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="t-h3 mt-6">There are no open positions right now.</p>
              <p className="t-small mx-auto mt-3 max-w-lg">
                Send your CV and a few lines about what you want to build. We will get in touch when a role opens.
              </p>
              <a href={mail("CV for future roles")} className="btn btn-primary mt-6">
                <Mail size={17} aria-hidden="true" /> Email {careersEmail}
              </a>
            </div>
          ) : (
            <ul className="space-y-3">
              {positions.map((p) => (
                <li key={p.slug} className="card">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-1 p-6 [&::-webkit-details-marker]:hidden">
                      <span className="t-h3 flex-1">{p.title}</span>
                      <span className="text-sm text-muted">
                        {p.type} · {p.location}
                      </span>
                      <ChevronDown size={18} className="transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="grid gap-8 px-6 pb-8 md:grid-cols-2">
                      <p className="t-small md:col-span-2">{p.summary}</p>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">What you will do</h3>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.9375rem]">
                          {p.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">What we look for</h3>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.9375rem]">
                          {p.requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <a href={mail(`Application: ${p.title}`)} className="btn btn-primary md:col-span-2 md:w-fit">
                        Apply for this role
                      </a>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CtaBand title="Have a project *instead*?" text="If you are here to build something with us, we would love to hear about it." />
    </>
  );
}
