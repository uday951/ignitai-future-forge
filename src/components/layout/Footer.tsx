import React from "react";
import Link from "@/components/Link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { navigationConfig } from "@/lib/internal-links";
import { BackToTop } from "./BackToTop";
import { CopyButton } from "./CopyButton";
import { Wordmark } from "./Wordmark";
import { Lane } from "./Accent";

/* Footer. On the homepage the spark ends its journey as the dot of the giant wordmark. */
export function Footer() {
  const year = new Date().getFullYear();
  const tel = company.contact.phone.replace(/\s/g, "");

  const columns = [
    { title: "Services", links: navigationConfig.footer.services },
    { title: "Specialities", links: navigationConfig.footer.specialities },
    { title: "Company", links: navigationConfig.footer.company },
    { title: "Work", links: projects.map((p) => ({ label: p.clientName, href: `/projects/${p.slug}` })) },
  ];

  return (
    <footer className="on-dark relative overflow-hidden bg-ink-deep" id="contact">
      <Lane side="right" />
      {/* Last bend before the landing (all sizes) */}
      <i data-spark aria-hidden="true" className="absolute bottom-36 right-[4%] h-0 w-0 md:bottom-16" />
      <div className="wrap-wide above-path pb-8 pt-20 md:pt-24">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight text-white">
              Have something to build<span className="text-ember-soft">?</span>
            </p>
            <p className="t-small mt-2">{company.contact.supportHours}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Start a Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.3fr]">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/55">{col.title}</h2>
              <ul className="mt-5 space-y-6 text-[0.9375rem] md:space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-draw text-white/80 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/55">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.9375rem] md:space-y-2">
              <li className="flex flex-wrap items-center gap-1">
                <a href={`mailto:${company.contact.email}`} className="link-draw break-all text-white/85 hover:text-white">
                  {company.contact.email}
                </a>
                <CopyButton value={company.contact.email} label="email address" />
              </li>
              <li className="flex flex-wrap items-center gap-1">
                <a href={`tel:${tel}`} className="link-draw text-white/85 hover:text-white">
                  {company.contact.phone}
                </a>
                <CopyButton value={company.contact.phone} label="phone number" />
              </li>
              <li>
                <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-white/85 hover:text-white">
                  WhatsApp
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/70">Remote team, based in Hyderabad.<br />Serving clients across India and abroad.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/65">
            © {year} {company.name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-6 text-white/75 sm:gap-y-2">
            {navigationConfig.footer.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-draw hover:text-white">
                  {l.label} (Draft)
                </Link>
              </li>
            ))}
          </ul>
          <BackToTop />
        </div>
      </div>

      {/* The landing: a giant wordmark whose dot the spark lands in */}
      <div className="wrap-wide above-path pb-6" aria-hidden="true">
        <Wordmark
          className="w-full justify-center text-[clamp(3rem,13.5vw,12.5rem)] tracking-[0.02em] text-white/[0.08]"
          dotProps={{ "data-spark-final": "true" }}
        />
      </div>
    </footer>
  );
}
