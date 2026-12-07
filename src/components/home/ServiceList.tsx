import React from "react";
import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SplitHeader } from "./SplitHeader";

/*
 * Services as an editorial list. Each row draws its divider as it arrives; on hover the row
 * lifts, its ember underline runs across and the other rows step back.
 */
export function ServiceList() {
  return (
    <section aria-labelledby="services-heading" className="section relative bg-paper-2" data-section="Services" id="services">
      <div className="wrap">
        <SplitHeader
          id="services-heading"
          eyebrow="Services"
          lines={["Everything You Need", "to Grow *Online.*"]}
          sub="Pick one service or several. We publish our starting prices and quote the rest after a short call."
          link={{ href: "/services", label: "Plan your project and see prices" }}
        />
        <ol className="svc-list mt-14">
          {services.map((s, i) => (
            <li key={s.slug} className="svc-row relative" data-reveal data-delay={String(i * 60)}>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line-strong" data-reveal="line" data-delay={String(i * 60)} />
              <Link
                href={`/services/${s.slug}`}
                className="group relative grid grid-cols-[2.5rem_1fr_3rem] items-center gap-x-4 gap-y-2 py-6 md:grid-cols-[3.5rem_1.1fr_1.3fr_9rem_3rem] md:gap-x-8 md:py-8"
              >
                <span className="font-mono text-sm text-ink/55 transition-colors group-hover:text-ember-strong">{s.number}</span>
                <span className="flex items-center gap-3 transition-transform duration-500 ease-out group-hover:translate-x-2">
                  <span className="hidden h-10 w-10 flex-none place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-ember group-hover:text-white sm:grid">
                    <ServiceIcon name={s.icon} size={18} strokeWidth={1.6} />
                  </span>
                  <span className="t-h3">{s.label}</span>
                </span>
                <span className="t-small col-span-2 col-start-2 row-start-2 max-w-[30rem] md:col-span-1 md:col-start-3 md:row-start-1">{s.summary}</span>
                <span className="col-start-2 row-start-3 text-sm font-semibold text-ink md:col-start-4 md:row-start-1">
                  {s.startingAt ? `From ${s.startingAt}` : "Quoted after a call"}
                </span>
                <span className="col-start-3 row-start-1 grid h-12 w-12 place-items-center justify-self-end rounded-full border border-line-strong bg-white text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white md:col-start-5">
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-45" />
                </span>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ol>
        <span aria-hidden="true" className="block h-px bg-line-strong" data-reveal="line" />
      </div>
    </section>
  );
}
