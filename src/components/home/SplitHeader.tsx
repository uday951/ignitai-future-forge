import React from "react";
import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import { Accent } from "@/components/layout/Accent";

/*
 * Editorial section header: eyebrow and a masked, line-by-line heading on the left; a short
 * lead and an optional link on the right. Lines are given explicitly so each one rises on its own.
 */
export function SplitHeader({
  id,
  eyebrow,
  lines,
  sub,
  link,
}: {
  id: string;
  eyebrow: string;
  lines: string[];
  sub?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-12">
      <div>
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} className="t-h2 mt-5" data-reveal="mask">
          {lines.map((l, i) => (
            <span key={l} className="ln" style={{ "--i": i } as React.CSSProperties}>
              <span>
                {l.includes("*") ? <Accent text={l} /> : l}
              </span>
            </span>
          ))}
        </h2>
      </div>
      {(sub || link) && (
        <div className="md:pb-2" data-reveal data-delay="200">
          {sub && <p className="t-lead max-w-[30rem]">{sub}</p>}
          {link && (
            <Link href={link.href} className="link-draw mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-bold">
              {link.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
