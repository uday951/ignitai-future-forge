import React from "react";
import { hyderabadAreas, widerAreas } from "@/data/landings";
import { SectionHeader } from "@/components/layout/Accent";

/* Where we work. One list for the whole site instead of thin per-area pages. */
export function AreasServed({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="areas-heading" className={`section ${className}`}>
      <SectionHeader
        id="areas-heading"
        eyebrow="Areas we serve"
        title="Across Hyderabad and *Beyond*"
        sub="We are a remote team based in Hyderabad. We meet by video call, or in person at your office anywhere in the city."
      />
      <div className="wrap above-path mt-12 max-w-[56rem] text-center">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Hyderabad and Secunderabad</h3>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {hyderabadAreas.map((a) => (
            <li key={a} className="chip">
              {a}
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-ink/70">We also take projects from</h3>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {widerAreas.map((a) => (
            <li key={a} className="chip">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
