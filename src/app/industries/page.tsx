import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { industryLandings, landingHref } from "@/data/landings";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Industries We Build Websites For | Ignivance Hyderabad",
  description:
    "Websites and software for ambulance and emergency services, events and weddings, clinics, real estate, restaurants and schools, from a Hyderabad web development team.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Websites Built for Your *Industry*"
        intro="Every industry has different customers and different questions. These pages explain what we build for each, with live projects where we have them."
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Industries", item: "/industries" },
        ]}
      />
      <section aria-label="Industries" className="pb-20">
        <ul className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industryLandings.map((p) => (
            <li key={p.slug} data-reveal>
              <Link href={landingHref(p)} className="card card-lift group flex h-full flex-col p-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{p.label}</span>
                <span className="t-h3 mt-4">{p.h1.replace(/\*/g, "")}</span>
                <span className="t-small mt-3 flex-1">{p.intro}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 font-bold text-ember-strong">
                  Read more <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
