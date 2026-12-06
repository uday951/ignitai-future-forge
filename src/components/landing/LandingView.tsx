import React from "react";
import Link from "@/components/Link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/Accent";
import { CtaBand } from "@/components/layout/CtaBand";
import { FaqSection, ProjectCards, StepCards } from "@/components/layout/Blocks";
import { AreasServed } from "./AreasServed";
import { landingHref, landingPages, type LandingPage } from "@/data/landings";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { company } from "@/data/company";
import { getLandingJsonLd } from "@/lib/seo";

const STEPS = [
  { title: "Call", text: "A short call about your business, customers and goals." },
  { title: "Quote", text: "A written scope, timeline and fixed price before any work." },
  { title: "Build", text: "Design and development with a private preview link." },
  { title: "Launch", text: "Testing, go-live, search set-up and support after launch." },
];

/* One template for every search landing page. Content comes from data/landings.ts. */
export function LandingView({ page }: { page: LandingPage }) {
  const href = landingHref(page);
  const plainTitle = page.h1.replace(/\*/g, "");
  const crumbs =
    page.kind === "industry"
      ? [
          { name: "Home", item: "/" },
          { name: "Industries", item: "/industries" },
          { name: page.label, item: href },
        ]
      : [
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: page.label, item: href },
        ];
  const related = projects.filter((p) => page.projectSlugs.includes(p.slug));
  const linkedServices = services.filter((s) => page.serviceSlugs.includes(s.slug));
  const siblings = landingPages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getLandingJsonLd(page, href, plainTitle)) }} />
      <PageHero eyebrow={page.eyebrow} title={page.h1} intro={page.intro} crumbs={crumbs}>
        <Link href={`/contact?service=${page.serviceSlugs[0] ?? ""}`} className="btn btn-primary">
          Get a fixed quote <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          WhatsApp us
        </a>
      </PageHero>

      {/* The short answer: first thing on the page, easy to quote. */}
      <section aria-label="In short" className="pb-4">
        <div className="wrap max-w-[48rem]">
          <p className="rounded-card border border-line bg-paper-2 p-6 text-[1.0625rem] leading-relaxed text-ink md:p-8" data-reveal>
            <strong className="font-semibold">In short: </strong>
            {page.answer}
          </p>
        </div>
      </section>

      <section aria-label={plainTitle} className="section">
        <div className="wrap max-w-[48rem] space-y-14">
          {page.sections.map((sec) => (
            <div key={sec.heading} data-reveal>
              <h2 className="t-h2">{sec.heading}</h2>
              {sec.paras.map((p) => (
                <p key={p.slice(0, 40)} className="mt-5 text-[1.0625rem] leading-relaxed text-text">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[1.0625rem] text-ink">
                      <Check size={18} strokeWidth={2.5} className="mt-1 flex-none text-ember" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="included-heading" className="section bg-paper-2">
        <SectionHeader id="included-heading" eyebrow="What is included" title="Everything You *Get*" />
        <ul className="wrap mt-12 grid max-w-[56rem] gap-3 sm:grid-cols-2">
          {page.included.map((f) => (
            <li key={f} className="flex items-start gap-3 rounded-card bg-white p-4 text-[1rem] text-ink" data-reveal>
              <Check size={18} strokeWidth={2.5} className="mt-0.5 flex-none text-ember" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="proof-heading" className="section">
          <SectionHeader id="proof-heading" eyebrow="Real work" title="Live Sites We *Built*" sub="Open any project to see the site, what we did and why." />
          <div className="wrap mt-12">
            <ProjectCards items={related} />
          </div>
        </section>
      )}

      <section aria-labelledby="steps-heading" className={`section ${related.length ? "bg-paper-2" : ""}`}>
        <SectionHeader id="steps-heading" eyebrow="How it works" title="From Call to *Launch*" />
        <div className="wrap mt-12">
          <StepCards steps={STEPS} />
        </div>
      </section>

      {page.local && <AreasServed />}

      <FaqSection id="faq-heading" title="Common *Questions*" faqs={page.faqs} className="bg-paper-2" />

      <section aria-label="Related pages" className="section">
        <div className="wrap text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Related services</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {linkedServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="chip">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-ink/70">You may also need</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {siblings.map((p) => (
              <li key={p.slug}>
                <Link href={landingHref(p)} className="chip">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Tell us what you want to *build*." />
    </>
  );
}
