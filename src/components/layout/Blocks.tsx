import React from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FaqList } from "@/components/FaqList";
import type { ServiceItem } from "@/data/services";
import type { Project } from "@/data/projects";
import { SectionHeader } from "./Accent";

/*
 * Shared inner-page sections, in the same language as the homepage:
 * centred header on top, the content full width underneath.
 */

export function ServiceCards({ items }: { items: ServiceItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <li key={s.slug} data-reveal>
          <Link href={`/services/${s.slug}`} className="card card-lift group flex h-full flex-col p-6">
            <span className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ember group-hover:text-white">
                <ServiceIcon name={s.icon} size={22} strokeWidth={1.5} />
              </span>
              <span className="font-mono text-sm text-muted">{s.number}</span>
            </span>
            <span className="t-h3 mt-6 block">{s.title}</span>
            <span className="t-small mt-2 block flex-1">{s.summary}</span>
            <span className="mt-6 inline-flex items-center gap-2 border-t border-line pt-4 text-[0.9375rem] font-bold text-ember-strong">
              {s.startingAt ? `From ${s.startingAt}` : "See the details"}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TechBand({ id, title, sub, items }: { id: string; title: string; sub: string; items: string[] }) {
  return (
    <section aria-labelledby={id} className="py-6 md:py-10">
      <div className="wrap">
        <div className="on-dark rounded-frame bg-ink px-6 py-16 md:px-12 md:py-24">
          <SectionHeader id={id} eyebrow="Technologies" title={title} sub={sub} />
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5" data-reveal>
            {items.map((t) => (
              <li key={t} className="rounded-full border border-white/25 px-4 py-2 text-[0.9375rem] text-white/90">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ProjectCards({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <li key={p.slug} data-reveal>
          <Link href={`/projects/${p.slug}`} className="card card-lift group flex items-center gap-4 p-4">
            <Image src={p.logoPath} alt="" width={56} height={56} className="h-14 w-14 flex-none rounded-full border border-line bg-white object-contain" />
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-ink">{p.clientName}</span>
              <span className="block truncate text-sm text-muted">{p.industry}</span>
            </span>
            <ArrowUpRight size={18} className="flex-none text-muted transition-colors group-hover:text-ember-strong" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FaqSection({
  id,
  title,
  faqs,
  className = "",
}: {
  id: string;
  title: string;
  faqs: { question: string; answer: string }[];
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`section ${className}`}>
      <SectionHeader id={id} eyebrow="Questions" title={title} />
      <div className="wrap mt-12 max-w-[48rem]">
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}

/* Numbered steps in a row of cards (a short version of the build track). */
export function StepCards({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((w, i) => (
        <li key={w.title} className="card p-6" data-reveal>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-sm text-white">{i + 1}</span>
          <h3 className="t-h3 mt-5">{w.title}</h3>
          <p className="t-small mt-2">{w.text}</p>
        </li>
      ))}
    </ol>
  );
}
