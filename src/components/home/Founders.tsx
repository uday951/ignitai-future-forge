import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { teamMembers } from "@/data/company";
import { Typer } from "@/components/motion/Typer";

const NOTES: Record<string, { line: string; about: string }> = {
  "Uday Kiran": { line: "Leads design and engineering on every project.", about: "tech, builds and timelines" },
  "Mahathi Godala": { line: "Leads planning, delivery and client support.", about: "projects, delivery and support" },
};

/* The founders: "Hello, we're ..." types itself; the photos hang like ID badges and swing in. */
export function Founders() {
  return (
    <section aria-labelledby="founders-heading" className="section relative bg-paper-2" data-section="Founders" id="founders">
      <div className="wrap max-w-[56rem]">
        <p className="eyebrow" data-reveal>
          The founders
        </p>
        <h2 id="founders-heading" className="t-h2 mt-5" data-reveal="mask">
          <span className="ln">
            <span>Hello,</span>
          </span>
          <span className="ln" style={{ "--i": 1 } as React.CSSProperties}>
            <span>
              we&rsquo;re <Typer words={["Uday & Mahathi.", "your build team.", "one call away."]} className="t-accent" />
            </span>
          </span>
        </h2>
        <p className="t-lead mt-5 max-w-[36rem]" data-reveal data-delay="200">
          A small team in Hyderabad. You talk to the people who design and build your project, from the first call to launch day.
        </p>
      </div>
      <ul className="wrap mt-14 grid max-w-[56rem] gap-10 sm:grid-cols-2 sm:gap-6">
        {teamMembers.map((m) => {
          const note = NOTES[m.name];
          return (
            <li key={m.name} className="group" data-reveal>
              {/* A lanyard: the badge hangs from it and swings once as it arrives */}
              <div className="badge-swing relative origin-top pt-12">
                <span aria-hidden="true" className="absolute left-1/2 top-0 h-12 w-[6px] -translate-x-1/2 rounded-full bg-ink" />
                <span aria-hidden="true" className="absolute left-1/2 top-9 z-[1] h-5 w-9 -translate-x-1/2 rounded-md border-2 border-ink bg-paper-3" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-frame bg-mist shadow-lift transition-transform duration-500 ease-out group-hover:-rotate-2">
                  <Image src={m.image} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 640px) 440px, 100vw" className="object-cover" />
                </div>
                {note && (
                  <p className="absolute bottom-4 left-4 right-4 translate-y-2 rounded-card bg-white px-4 py-3 text-sm text-ink opacity-0 shadow-lift transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-bold">Talk to me about:</span> {note.about}
                  </p>
                )}
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="t-h3">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-ember-strong">{m.role}</p>
                  {note && <p className="t-small mt-2">{note.line}</p>}
                </div>
                <a
                  href={m.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hit inline-flex flex-none items-center gap-1 rounded-full border border-line-strong bg-white px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink"
                  aria-label={`${m.name} on LinkedIn`}
                >
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
