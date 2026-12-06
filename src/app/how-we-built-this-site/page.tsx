import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { buildDecisions, buildMeasurements } from "@/data/how-we-built";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "How This Site Was Built",
  description:
    "Design tokens, type scale, build measurements and the decisions behind ignivance.in, shown live from the site's own code.",
  path: "/how-we-built-this-site",
});

/* Swatches read the live CSS variables, so they switch with the theme toggle. */
const SWATCHES = [
  { name: "Ink", token: "--ink", use: "Headlines, navigation, dark bands" },
  { name: "Deep ink", token: "--ink-deep", use: "Footer" },
  { name: "Ember", token: "--ember", use: "The spark, accent words, markers" },
  { name: "Ember strong", token: "--ember-strong", use: "Buttons and small links" },
  { name: "Ember soft", token: "--ember-soft", use: "Accents on dark bands" },
  { name: "Paper", token: "--paper-2", use: "Alternate section background" },
  { name: "Mist", token: "--mist", use: "Icon wells, light panels" },
  { name: "Text", token: "--text", use: "Body text" },
];

const TYPE = [
  { cls: "t-display", label: "Display", sample: "Found and called" },
  { cls: "t-h1", label: "Heading 1", sample: "Start a project" },
  { cls: "t-h2", label: "Heading 2", sample: "How quotes work" },
  { cls: "t-h3", label: "Heading 3", sample: "Our scope" },
  { cls: "t-lead", label: "Lead", sample: "A few lines about your business is enough." },
];

export default function HowWeBuiltPage() {
  const areas = ["Design", "Engineering", "Search"] as const;

  return (
    <>
      <PageHero
        image="page-about"
        eyebrow="Build notes"
        title="How this site was built."
        intro="The colours and type below are rendered live from the site's own stylesheet, and the sizes come from a real production build."
        compact
        crumbs={[
          { name: "Home", item: "/" },
          { name: "How this site was built", item: "/how-we-built-this-site" },
        ]}
      />

      {/* Live tokens */}
      <section aria-labelledby="color-heading" className="border-t border-line">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="color-heading" className="t-h3">Colour</h2>
            <p className="t-small mt-3">Every colour on the site comes from these brand tokens.</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:col-span-9">
            {SWATCHES.map((s) => (
              <li key={s.token}>
                <div className="h-20 rounded border border-line" style={{ background: `var(${s.token})` }} />
                <p className="mt-3 font-semibold">{s.name}</p>
                <p className="font-mono text-[0.8125rem] text-ink-3">{s.token}</p>
                <p className="t-small mt-1">{s.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="type-heading" className="border-t border-line">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="type-heading" className="t-h3">Type scale</h2>
            <p className="t-small mt-3">Sizes scale with the screen between a phone and desktop maximum.</p>
          </div>
          <ul className="md:col-span-9">
            {TYPE.map((t) => (
              <li key={t.cls} className="grid gap-2 border-b border-line py-5 first:pt-0 sm:grid-cols-[8rem_1fr] sm:items-baseline">
                <span className="font-mono text-[0.8125rem] text-ink-3">.{t.cls}</span>
                <span className={`${t.cls} min-w-0 break-words`} aria-label={`${t.label} sample`}>
                  {t.sample}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Measurements */}
      <section aria-labelledby="measure-heading" className="section bg-paper-2">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="measure-heading" className="t-h2">Build measurements</h2>
            <p className="t-small mt-4">
              JavaScript sent on first load, gzipped, as reported by {buildMeasurements.source} on{" "}
              {new Date(buildMeasurements.measuredOn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">First load JavaScript per route</caption>
              <thead>
                <tr className="border-b border-line-strong text-sm text-ink-3">
                  <th scope="col" className="py-3 font-semibold">Route</th>
                  <th scope="col" className="py-3 text-right font-semibold">First load JS</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {buildMeasurements.routes.map((r) => (
                  <tr key={r.route} className="border-b border-line">
                    <td className="py-3 font-mono text-[0.9375rem]">{r.route}</td>
                    <td className="py-3 text-right">{r.firstLoadJs}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 text-[0.9375rem] text-ink-2">Shared by all routes</td>
                  <td className="py-3 text-right">{buildMeasurements.sharedFirstLoadJs}</td>
                </tr>
              </tbody>
            </table>
            <dl className="mt-10 space-y-5 text-[0.9375rem]">
              <div>
                <dt className="t-label">Web fonts</dt>
                <dd className="mt-1">{buildMeasurements.webFonts}</dd>
              </div>
              <div>
                <dt className="t-label">Interactive parts</dt>
                <dd className="mt-1">{buildMeasurements.clientComponents}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Decisions grouped by area */}
      <section aria-labelledby="decisions-heading" className="section">
        <div className="wrap">
          <h2 id="decisions-heading" className="t-h2">Decisions and reasons</h2>
          {areas.map((area) => (
            <div key={area} className="mt-14 grid gap-6 md:grid-cols-12">
              <h3 className="t-label md:col-span-3">{area}</h3>
              <ol className="border-t border-line md:col-span-9">
                {buildDecisions
                  .filter((d) => d.area === area)
                  .map((d) => (
                    <li key={d.id} className="grid gap-3 border-b border-line py-7 lg:grid-cols-2 lg:gap-10">
                      <div>
                        <p className="text-[1.125rem] font-semibold leading-snug">{d.title}</p>
                        <p className="t-small mt-2">{d.decision}</p>
                      </div>
                      <p className="text-[0.9375rem] leading-relaxed text-ink">
                        <span className="text-ink-3">Why: </span>
                        {d.reason}
                      </p>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
          <p className="mt-16 max-w-prose text-[1.0625rem]">
            We build client sites the same way.{" "}
            <Link href="/contact" className="link">
              Start a project
            </Link>{" "}
            or{" "}
            <Link href="/projects" className="link">
              see the work
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
