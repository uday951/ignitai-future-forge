import React from "react";
import Link from "@/components/Link";
import { ArrowUpRight } from "lucide-react";
import { Lane, SectionHeader } from "@/components/layout/Accent";
import { industryLandings, landingHref, serviceLandings } from "@/data/landings";

/* Homepage: specialities and industries, linking to their own pages. */
export function SearchLinks() {
  return (
    <section aria-labelledby="special-heading" className="section relative bg-paper-2" data-section="Specialities" id="specialities">
      <Lane side="right" />
      <Lane side="right" at="bottom" />
      <SectionHeader
        id="special-heading"
        eyebrow="Specialities"
        title="What Hyderabad Businesses Hire Us *For*"
        sub="Each page explains what is included, what it costs where we publish a price, and the live work behind it."
      />
      <div className="wrap above-path mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">By service</h3>
          <ul className="mt-5 grid gap-2.5">
            {serviceLandings.map((p) => (
              <li key={p.slug}>
                <Link href={landingHref(p)} className="card card-lift group flex items-center justify-between gap-4 px-5 py-4 font-semibold text-ink">
                  {p.h1.replace(/\*/g, "")}
                  <ArrowUpRight size={17} className="flex-none text-muted transition-colors group-hover:text-ember-strong" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">By industry</h3>
          <ul className="mt-5 grid gap-2.5">
            {industryLandings.map((p) => (
              <li key={p.slug}>
                <Link href={landingHref(p)} className="card card-lift group flex items-center justify-between gap-4 px-5 py-4 font-semibold text-ink">
                  {p.h1.replace(/\*/g, "")}
                  <ArrowUpRight size={17} className="flex-none text-muted transition-colors group-hover:text-ember-strong" aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/industries" className="link-draw mt-2 inline-block font-bold text-ember-strong">
                All industries
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Homepage questions: short, direct answers people (and AI search) can quote. */
export const homeFaqs = [
  {
    question: "What does Ignivance do?",
    answer:
      "Ignivance is a web development company in Hyderabad. We design and build websites, e-commerce stores, custom software, mobile apps and AI automation, and we help businesses get found on Google with SEO and digital marketing.",
  },
  {
    question: "How much does a website cost in Hyderabad?",
    answer:
      "A custom business website from Ignivance starts at ₹85,000 and usually takes three to six weeks. You get a fixed written quote after a short call, before any work starts.",
  },
  {
    question: "Do you have an office I can visit?",
    answer:
      "We are a remote team based in Hyderabad. We meet clients by video call, or in person at their office anywhere in Hyderabad and Secunderabad.",
  },
  {
    question: "Do you work with clients outside Hyderabad?",
    answer: "Yes. We work remotely, so we take projects from businesses across India and abroad.",
  },
  {
    question: "Who owns the website after it is built?",
    answer: "You do. The code, design files, domain and accounts are yours from day one.",
  },
  {
    question: "Can you help my business rank on Google?",
    answer:
      "Yes. Every site we build has technical SEO set up from the start, and our SEO and digital marketing plans, from ₹35,000 per month, cover local SEO, Google Business Profile and content. No honest agency can guarantee a number one ranking; we report the results every month.",
  },
];
