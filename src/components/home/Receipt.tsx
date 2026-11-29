"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Check } from "lucide-react";
import { Lane, SectionHeader } from "@/components/layout/Accent";

const PROMISES = [
  "Every page tested on real phones",
  "Every quote fixed in writing",
  "You own the code, domain and accounts",
  "Every launch ends with a handover call",
  "Marketing clients get a monthly report",
];

/*
 * The handover receipt: a paper receipt slides out of a slot as you scroll, and the spark ticks
 * each promise as it passes.
 */
export function Receipt() {
  const sectionRef = useRef<HTMLElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        paperRef.current,
        { yPercent: -55 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", end: "top 15%", scrub: 0.6 },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="promises-heading" className="relative bg-white py-6 md:py-10" data-section="Promises" id="promises">
      <Lane side="left" />
      <div className="wrap">
        <div className="on-dark rounded-frame bg-ink px-5 py-20 md:px-10 md:py-28">
          <SectionHeader
            id="promises-heading"
            eyebrow="Our promises"
            title="Promises We *Keep*"
            sub="Not stats. The things we do on every project, in writing."
          />

          <div className="above-path relative mx-auto mt-14 max-w-[28rem]">
            <i data-spark="desktop" aria-hidden="true" className="absolute left-[calc(14rem_-_45vw)] top-2 h-0 w-0" />
            {/* The slot */}
            <div className="relative z-[2] h-4 rounded-full bg-ink-deep shadow-[inset_0_2px_6px_rgb(0_0_0/0.5)]" aria-hidden="true" />
            <div className="-mt-2 overflow-hidden px-3 pt-2">
              <div ref={paperRef} className="receipt px-6 pt-7 font-mono text-[0.875rem] shadow-lift md:px-8">
                <p className="text-center text-xs font-medium tracking-[0.25em] text-muted">HANDOVER RECEIPT</p>
                <div className="my-5 border-t border-dashed border-line-strong" />
                <ul className="space-y-4">
                  {PROMISES.map((p) => (
                    <li key={p} className="receipt-line ignitable relative flex items-start gap-3.5">
                      <span
                        data-spark
                        aria-hidden="true"
                        className="tick relative mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full border-2 border-line-strong text-white"
                      >
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                      <span className="font-sans text-[0.9375rem] font-semibold leading-snug text-ink">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="my-5 border-t border-dashed border-line-strong" />
                <div className="flex justify-between text-xs text-muted">
                  <span>Ignivance Technology, Hyderabad</span>
                  <span suppressHydrationWarning>{date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
