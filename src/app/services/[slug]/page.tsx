import React from "react";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/Accent";
import { PlanBuilder } from "@/components/home/PlanBuilder";
import { CtaBand } from "@/components/layout/CtaBand";
import { FaqSection, ProjectCards, StepCards, TechBand } from "@/components/layout/Blocks";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services, getService } from "@/data/services";
import { getRelatedForService } from "@/lib/internal-links";
import { constructMetadata, getServiceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return constructMetadata({
    title: `${s.title} in Hyderabad | Ignivance`,
    description: `${s.summary} ${s.startingAt ? `From ${s.startingAt}. ` : ""}Hyderabad team, fixed written quote before work starts.`,
    path: `/services/${s.slug}`,
    keywords: [s.primaryKeyword, ...s.keywords],
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();
  const { relatedProjects, relatedArticles, otherServices } = getRelatedForService(s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getServiceJsonLd(s)) }} />

      <PageHero
        image="page-services"
        wash="canopy"
        eyebrow={`Service ${s.number}`}
        title={s.title}
        intro={s.heroLine}
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: s.title, item: `/services/${s.slug}` },
        ]}
      >
        <Link href={`/contact?service=${s.slug}`} className="btn btn-primary">
          Get a quote <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Problem and solution */}
      <section aria-label="Problem and solution" className="section bg-paper-2">
        <div className="wrap grid gap-4 md:grid-cols-2">
          <div className="card p-7 md:p-10" data-reveal>
            <p className="eyebrow">The problem</p>
            <p className="mt-5 text-[clamp(1.35rem,2.2vw,1.75rem)] font-medium leading-snug tracking-[-0.02em] text-ink">{s.problem}</p>
          </div>
          <div className="card p-7 md:p-10" data-reveal>
            <p className="eyebrow">Our solution</p>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-text">{s.solution}</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Starts at</dt>
                <dd className="mt-1 text-2xl font-semibold text-ink">{s.startingAt ?? "After a short call"}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Typical timeline</dt>
                <dd className="mt-1 text-[1.0625rem] text-ink">{s.timeline ?? "Agreed in the scope"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="cap-heading" className="section">
        <SectionHeader id="cap-heading" eyebrow="Capabilities" title="What We Can *Build*" />
        <ul className="wrap mt-12 grid gap-4 sm:grid-cols-2">
          {s.capabilities.map((c) => (
            <li key={c.title} className="card card-lift flex gap-5 p-6" data-reveal>
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-mist text-ink">
                <ServiceIcon name={s.icon} size={20} strokeWidth={1.5} />
              </span>
              <span>
                <h3 className="t-h3">{c.title}</h3>
                <p className="t-small mt-2">{c.text}</p>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Included */}
      <section aria-labelledby="included-heading" className="section bg-paper-2">
        <SectionHeader id="included-heading" eyebrow="What is included" title="Everything You *Get*" />
        <ul className="wrap mt-12 grid max-w-[56rem] gap-3 sm:grid-cols-2">
          {s.features.map((f) => (
            <li key={f} className="flex items-start gap-3 rounded-card bg-white p-4 text-[1rem] text-ink" data-reveal>
              <Check size={18} strokeWidth={2.5} className="mt-0.5 flex-none text-ember" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      <TechBand
        id="tech-heading"
        title="Built With Proven *Tools*"
        sub="The usual stack for this service. We pick what fits your project and explain why."
        items={s.technologies}
      />

      {/* Workflow */}
      <section aria-labelledby="flow-heading" className="section">
        <SectionHeader id="flow-heading" eyebrow="Workflow" title="How the Work *Runs*" />
        <div className="wrap mt-12">
          <StepCards steps={s.workflow} />
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-heading" className="section bg-paper-2">
          <SectionHeader id="related-heading" eyebrow="Related work" title="Projects That Used This *Service*" />
          <div className="wrap mt-12">
            <ProjectCards items={relatedProjects.slice(0, 6)} />
          </div>
        </section>
      )}

      <section aria-labelledby="plan-heading" className="section">
        <SectionHeader
          id="plan-heading"
          eyebrow="Build your plan"
          title="Add What Else You *Need*"
          sub="This service is already picked. Add others to see the published starting prices together."
        />
        <div className="wrap mt-14">
          <PlanBuilder preselect={s.slug} />
        </div>
      </section>

      <FaqSection id="faq-heading" title={`Questions About ${s.label}`} faqs={s.faqs} className="bg-paper-2" />

      {/* More */}
      <section aria-label="More from Ignivance" className="section">
        <div className="wrap text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Other services</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {otherServices.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="chip">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
          {relatedArticles.length > 0 && (
            <>
              <p className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-ink/70">From the journal</p>
              <ul className="mt-5 space-y-2">
                {relatedArticles.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/blog/${a.slug}`} className="link-draw font-semibold text-ink">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <CtaBand title={`Let's talk about your *${s.label.toLowerCase()}*.`} />
    </>
  );
}
