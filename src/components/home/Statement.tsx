"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Launching is just the beginning. We stay with you *after launch,* keep your site fast, safe and up to date, and help it bring in *more customers* every month.";

const PROMISES = [
  "Every page tested on real phones",
  "Every quote fixed in writing",
  "You own the code, domain and accounts",
  "Every launch ends with a handover call",
  "Marketing clients get a monthly report",
];

/*
 * A statement that darkens word by word as it scrolls through the screen, then our promises.
 * Without scripts, or with reduced motion, the whole paragraph is simply dark.
 */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = ref.current!.querySelectorAll<HTMLElement>("[data-w]");
    const tween = gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.3 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // Split into words; *marked* runs are ember.
  const parts: { w: string; hot: boolean }[] = [];
  TEXT.split(/(\*[^*]+\*)/).forEach((chunk) => {
    const hot = chunk.startsWith("*");
    chunk
      .replace(/\*/g, "")
      .split(" ")
      .filter(Boolean)
      .forEach((w) => parts.push({ w, hot }));
  });

  return (
    <section aria-labelledby="after-heading" className="section relative bg-white" data-section="After launch" id="after-launch">
      <div className="wrap max-w-[60rem]">
        <h2 id="after-heading" className="eyebrow" data-reveal>
          After launch
        </h2>
        <p ref={ref} className="mt-8 font-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.18] tracking-[-0.025em] text-ink">
          {parts.map((p, i) => (
            <React.Fragment key={i}>
              <span data-w className={p.hot ? "text-ember-strong" : undefined}>
                {p.w}
              </span>{" "}
            </React.Fragment>
          ))}
        </p>
        <ul className="mt-12 flex flex-wrap gap-3" aria-label="Our promises">
          {PROMISES.map((t, i) => (
            <li key={t} className="flex min-h-12 items-center gap-2.5 rounded-full border border-line bg-paper-2 px-4 py-2 text-[0.9375rem] font-semibold text-ink" data-reveal data-delay={String(i * 70)}>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ember text-white">
                <Check size={14} strokeWidth={2.5} aria-hidden="true" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
