import React from "react";
import Link from "@/components/Link";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Accent } from "./Accent";

/*
 * Header for every inner page: centred breadcrumbs, eyebrow, H1 with one ember word and
 * the spark resting at its end, then the intro. `image` and `wash` are accepted for older callers.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  compact = false,
}: {
  image?: string;
  wash?: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  crumbs: { name: string; item: string }[];
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`relative bg-white ${compact ? "pb-12 pt-12 md:pb-16 md:pt-16" : "pb-16 pt-14 md:pb-24 md:pt-20"}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbJsonLd(crumbs)) }} />
      <div className="wrap text-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.item} className="flex min-w-0 items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="truncate text-ink">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.item} className="link-draw hover:text-ink">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mt-10">{eyebrow}</p>
        <h1 className="t-h1 mx-auto mt-5 max-w-[20ch]">
          <Accent text={title} />
          <span aria-hidden="true" className="relative ml-2 inline-block h-3 w-3 -translate-y-1 align-baseline">
            <span className="spark-core" />
            <span className="spark-ring" />
          </span>
        </h1>
        {intro && (
          <div className={`t-lead mx-auto mt-6 max-w-[38rem] ${typeof intro === "string" && intro.length > 115 ? "text-left sm:text-center" : ""}`}>{intro}</div>
        )}
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
