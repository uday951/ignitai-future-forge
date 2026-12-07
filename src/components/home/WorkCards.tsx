import React from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SplitHeader } from "./SplitHeader";

/* Client logos, quiet until hovered. */
export function ClientLogos() {
  return (
    <section aria-label="Businesses we have built for" className="bg-white pb-6">
      <div className="wrap">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-ink/60" data-reveal>
          Built for businesses like these
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal data-delay={String(i * 70)}>
              <Image
                src={p.logoPath}
                alt={p.clientName}
                width={160}
                height={64}
                className="h-11 w-auto max-w-[9rem] object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/*
 * Work cards: each one fans out three real screens of the client's live site (desktop top,
 * a section further down, and the phone view). The stack opens wider on hover.
 */
export function WorkCards() {
  const shown = projects.filter((p) => p.screenshot);
  return (
    <section aria-labelledby="work-heading" className="section relative bg-white" data-section="Work" id="work">
      <div className="wrap">
        <SplitHeader
          id="work-heading"
          eyebrow="Live work"
          lines={["Real Websites for", "Real *Businesses.*"]}
          sub="Every site here is live today, built by us for a client in Hyderabad. Open a card for the full story."
          link={{ href: "/projects", label: "All projects" }}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <li key={p.slug} data-reveal data-delay={String((i % 2) * 140)}>
              <Link href={`/projects/${p.slug}`} className="group block rounded-frame bg-paper-2 p-5 transition-colors duration-500 hover:bg-mist md:p-7">
                <div className="fan relative aspect-[16/10] overflow-hidden rounded-card" data-reveal="clip" data-delay={String(120 + (i % 2) * 140)}>
                  <div className="absolute inset-x-[14%] bottom-[-6%] top-[12%]">
                    <Image
                      src={`/work/${p.slug}-mid.webp`}
                      alt=""
                      width={720}
                      height={450}
                      loading="lazy"
                      className="fan-l absolute inset-0 h-full w-full rounded-[12px] object-cover object-top opacity-90 shadow-lift"
                    />
                    <Image
                      src={`/work/${p.slug}-phone.webp`}
                      alt=""
                      width={300}
                      height={600}
                      loading="lazy"
                      className="fan-r absolute right-0 top-[4%] h-[104%] w-auto rounded-[12px] object-cover object-top shadow-lift"
                    />
                    <Image
                      src={`/work/${p.slug}-top.webp`}
                      alt={`${p.clientName} website, first screen`}
                      width={720}
                      height={450}
                      loading="lazy"
                      className="fan-c absolute inset-0 h-full w-full rounded-[12px] border border-white object-cover object-top shadow-lift transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="mt-6 flex items-end justify-between gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/60">{p.industry}</p>
                    <h3 className="t-h3 mt-2">{p.clientName}</h3>
                    <p className="t-small mt-2 max-w-[28rem]">{p.summary}</p>
                  </div>
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-ember-strong">
                    <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
