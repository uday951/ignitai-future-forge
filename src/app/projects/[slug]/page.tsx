import React from "react";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { ProjectFrame } from "@/components/ProjectFrame";
import { SectionHeader } from "@/components/layout/Accent";
import { ProjectCards } from "@/components/layout/Blocks";
import { projects, getProject } from "@/data/projects";
import { getRelatedForProject } from "@/lib/internal-links";
import { constructMetadata, getCreativeWorkJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return constructMetadata({
    title: `${p.clientName} | Project by Ignivance`,
    description: p.summary,
    path: `/projects/${p.slug}`,
  });
}

/* In development, show where verified case-study text is still missing. Hidden on the live site. */
function Missing({ field }: { field: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return <p className="draft-note mt-4">Add verified text in src/data/projects.ts → caseStudy.{field}. Hidden on the live site until then.</p>;
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const { relatedServices, otherProjects } = getRelatedForProject(p.slug);
  const cs = p.caseStudy ?? {};
  const host = new URL(p.liveUrl).host;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getCreativeWorkJsonLd(p)) }} />

      <PageHero
        image="page-projects"
        wash="canopy"
        eyebrow={p.industry}
        title={p.clientName}
        intro={p.summary}
        compact
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Projects", item: "/projects" },
          { name: p.clientName, item: `/projects/${p.slug}` },
        ]}
      >
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Visit {host} <ExternalLink size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </PageHero>

      {/* The live site */}
      <section aria-label="Screenshot" className="pb-16 md:pb-24">
        <div className="wrap max-w-[64rem]">
          <ProjectFrame work={p} priority sizes="(min-width: 1024px) 1000px, 100vw" />
          <p className="mt-4 text-center text-sm text-muted">
            {p.screenshot
              ? `Screenshot of the live site, captured ${new Date(p.screenshot.capturedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}. Hover to scroll.`
              : "Client logo. Visit the live site for the current design."}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section aria-labelledby="overview-heading" className="section bg-paper-2">
        <SectionHeader id="overview-heading" eyebrow="Project overview" title="What We *Built*" sub={p.summary} />
        <div className="wrap mt-12">
          <dl className="mx-auto grid max-w-[56rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Client", p.clientName],
              ["Industry", p.industry],
              ["Category", p.categories.join(", ")],
              ...(p.year ? [["Year", p.year]] : []),
            ].map(([k, v]) => (
              <div key={k} className="card p-5" data-reveal>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{k}</dt>
                <dd className="mt-2 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          {relatedServices.length > 0 && (
            <ul className="mt-8 flex flex-wrap justify-center gap-2.5" aria-label="Services delivered">
              {relatedServices.map((sv) => (
                <li key={sv.slug}>
                  <Link href={`/services/${sv.slug}`} className="chip">
                    {sv.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {cs.background ? (
            <p className="t-lead mx-auto mt-10 max-w-[44rem] text-center">{cs.background}</p>
          ) : (
            <div className="mx-auto max-w-[44rem]">
              <Missing field="background" />
            </div>
          )}
        </div>
      </section>

      {/* Challenge and solution: verified text only */}
      {(cs.challenge || cs.solution || process.env.NODE_ENV !== "production") && (
        <section aria-label="Challenge and solution" className="section">
          <div className="wrap grid gap-4 md:grid-cols-2">
            <div className="card p-7 md:p-10">
              <p className="eyebrow">The challenge</p>
              {cs.challenge ? <p className="mt-4 text-[1.0625rem] leading-relaxed">{cs.challenge}</p> : <Missing field="challenge" />}
            </div>
            <div className="card p-7 md:p-10">
              <p className="eyebrow">Our solution</p>
              {cs.solution ? <p className="mt-4 text-[1.0625rem] leading-relaxed">{cs.solution}</p> : <Missing field="solution" />}
            </div>
          </div>
        </section>
      )}

      {/* Features on the site */}
      {p.onTheSite && p.onTheSite.length > 0 && (
        <section aria-labelledby="features-heading" className="py-6 md:py-10">
          <div className="wrap">
            <div className="on-dark rounded-frame bg-ink px-6 py-16 md:px-12 md:py-24">
              <SectionHeader id="features-heading" eyebrow="On the live site" title="What You Can *See* There" />
              <ol className="mx-auto mt-12 grid max-w-[56rem] gap-3 sm:grid-cols-2">
                {p.onTheSite.map((f, i) => (
                  <li key={f} className="flex gap-4 rounded-card bg-white/5 p-5 ring-1 ring-white/10" data-reveal>
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-ember font-mono text-sm text-white">{i + 1}</span>
                    <span className="text-[1rem] text-white/90">{f}</span>
                  </li>
                ))}
              </ol>
              {p.stack.length > 0 && (
                <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2.5" aria-label="Technologies">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-full border border-white/25 px-4 py-2 text-[0.9375rem] text-white/85">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Results: only documented outcomes */}
      {cs.results && cs.results.length > 0 ? (
        <section aria-labelledby="results-heading" className="section">
          <SectionHeader id="results-heading" eyebrow="Results" title="Documented *Results*" />
          <ul className="wrap mt-12 grid gap-4 md:grid-cols-3">
            {cs.results.map((r) => (
              <li key={r} className="card p-6 text-[1.0625rem]">
                {r}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        process.env.NODE_ENV !== "production" && (
          <div className="wrap pt-10">
            <Missing field="results" />
          </div>
        )
      )}

      {/* Related */}
      <section aria-labelledby="more-heading" className="section">
        <SectionHeader id="more-heading" eyebrow="More work" title="More *Projects*" />
        <div className="wrap mt-12">
          <ProjectCards items={otherProjects.slice(0, 3)} />
          <p className="mt-8 text-center">
            <Link href="/projects" className="link-draw font-bold text-ember-strong">
              See all work
            </Link>
          </p>
        </div>
      </section>

      <CtaBand title="Want a site like *this*?" />
    </>
  );
}
