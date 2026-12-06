"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectCategory } from "@/data/projects";

export interface GridProject {
  slug: string;
  name: string;
  industry: string;
  categories: ProjectCategory[];
  summary: string;
  screenshot: string | null;
  logo: string;
}

/* Project index with category filters. Filters with no projects are not offered. */
export function ProjectsGrid({ projects, categories }: { projects: GridProject[]; categories: ProjectCategory[] }) {
  const [active, setActive] = useState<ProjectCategory | "All">("All");
  const used = categories.filter((c) => projects.some((p) => p.categories.includes(c)));
  const shown = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <>
      {used.length > 0 && (
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2">
          {(["All", ...used] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className="chip"
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <p className="mt-4 text-center text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {projects.length} projects
      </p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug}>
            <article className="card card-lift group h-full overflow-hidden">
              <Link href={`/projects/${p.slug}`} className="block overflow-hidden bg-paper-2" tabIndex={-1} aria-hidden="true">
                <div className="relative aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]">
                  {p.screenshot ? (
                    <Image src={p.screenshot} alt="" fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover object-top" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-paper-2">
                      <Image src={p.logo} alt="" width={140} height={140} loading="eager" className="h-[8.75rem] w-[8.75rem] rounded-card bg-white object-contain p-3 shadow-lift" />
                    </div>
                  )}
                </div>
              </Link>
              <div className="flex items-start gap-4 p-6">
                <Image src={p.logo} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full border border-line bg-white object-contain" />
                <div>
                  <p className="text-sm text-muted">
                    {p.industry} · {p.categories.join(", ")}
                  </p>
                  <h2 className="t-h3 mt-1">
                    <Link href={`/projects/${p.slug}`} className="hit hover:underline hover:decoration-1 hover:underline-offset-4">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="t-small mt-2">{p.summary}</p>
                  <Link href={`/projects/${p.slug}`} className="hit mt-3 inline-flex items-center gap-2 text-[0.9375rem] font-bold text-ember-strong">
                    View case study <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
