"use client";

import React, { useState } from "react";
import Link from "@/components/Link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { sendBrief } from "@/lib/brief";

/* Parses "₹85,000" or "₹35,000 / month" into a number and whether it repeats monthly. */
function parsePrice(p: string | null) {
  if (!p) return null;
  const n = Number(p.replace(/[^\d]/g, ""));
  return n ? { n, monthly: /month/i.test(p) } : null;
}
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/*
 * Plan builder: pick services, see a plan with the published starting prices (and which ones are
 * quoted after a call), then send it to the contact form.
 */
export function PlanBuilder({ preselect }: { preselect?: string }) {
  const [picked, setPicked] = useState<string[]>(preselect ? [preselect] : []);
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  const chosen = services.filter((s) => picked.includes(s.slug));
  let once = 0;
  let monthly = 0;
  let quoted = 0;
  chosen.forEach((s) => {
    const p = parsePrice(s.startingAt);
    if (!p) quoted++;
    else if (p.monthly) monthly += p.n;
    else once += p.n;
  });

  return (
    <div className="above-path">
      <div className="relative">
        {/* The path runs down the left of the grid instead of over the cards */}
        <i data-spark="desktop" aria-hidden="true" className="absolute -left-7 top-6 h-0 w-0" />
        <i data-spark="desktop" aria-hidden="true" className="absolute -left-7 bottom-6 h-0 w-0" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const on = picked.includes(s.slug);
          return (
            <li key={s.slug} className="relative">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.slug)}
                className={`card card-lift flex h-full w-full flex-col items-start p-5 pb-12 text-left ${on ? "!border-ink ring-1 ring-ink" : ""}`}
              >
                <span className="flex w-full items-start justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${on ? "bg-ember text-white" : "bg-mist text-ink"}`}>
                    <ServiceIcon name={s.icon} size={20} strokeWidth={1.5} />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid h-6 w-6 place-items-center rounded-full border-2 transition-colors ${on ? "border-ember bg-ember text-white" : "border-line-strong"}`}
                  >
                    {on && <Check size={14} strokeWidth={3} />}
                  </span>
                </span>
                <span className="mt-4 text-base font-bold text-ink">{s.label}</span>
                <span className={`mt-1 text-sm ${s.startingAt ? "font-bold text-ember-strong" : "text-muted"}`}>
                  {s.startingAt ? `From ${s.startingAt}` : "Quoted after a call"}
                </span>
                <span className="mt-1.5 text-sm leading-snug text-muted">{s.summary}</span>
              </button>
              <Link
                href={`/services/${s.slug}`}
                className="link-draw absolute bottom-4 left-5 text-[0.8125rem] font-bold text-ember-strong"
                aria-label={`Details about ${s.label}`}
              >
                Details
              </Link>
            </li>
          );
        })}
      </ul>
      </div>

      {/* The plan */}
      <div className="ignitable mx-auto mt-10 max-w-[40rem]">
        <div className="relative rounded-frame border border-line bg-white p-6 shadow-lift md:p-8">
          <i data-spark aria-hidden="true" className="absolute left-0 top-10 h-px w-px" />
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Your plan</p>
            <p className="text-sm text-muted">
              {chosen.length} {chosen.length === 1 ? "service" : "services"}
            </p>
          </div>

          <div aria-live="polite">
            {chosen.length === 0 ? (
              <p className="mt-5 rounded-card bg-paper-2 px-4 py-6 text-center text-[0.9375rem] text-muted">
                Pick one or more services above to build your plan.
              </p>
            ) : (
              <>
                <ul className="mt-4 divide-y divide-line">
                  {chosen.map((s) => (
                    <li key={s.slug} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-[0.9375rem] font-semibold text-ink">{s.label}</span>
                      <span className={`text-right text-sm ${s.startingAt ? "font-bold text-ink" : "text-muted"}`}>
                        {s.startingAt ? `From ${s.startingAt}` : "Quoted after a short call"}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t border-ink pt-4">
                  {once + monthly > 0 ? (
                    <p className="font-display text-[1.75rem] leading-tight text-ink">
                      Starting from {once > 0 && inr(once)}
                      {once > 0 && monthly > 0 && " + "}
                      {monthly > 0 && `${inr(monthly)} / month`}
                    </p>
                  ) : (
                    <p className="font-display text-[1.5rem] leading-tight text-ink">Priced after a short call</p>
                  )}
                  {quoted > 0 && once + monthly > 0 && (
                    <p className="mt-1 text-sm font-semibold text-ember-strong">
                      + quote for {quoted} {quoted === 1 ? "service" : "services"}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <p className="mt-4 text-sm text-muted">Final price is fixed in writing after a short call.</p>
          <button
            type="button"
            disabled={chosen.length === 0}
            onClick={() => sendBrief(`I'd like a plan for: ${chosen.map((s) => s.label).join(", ")}.`)}
            className="btn btn-primary mt-6 w-full"
          >
            Send this plan <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
