import React from "react";
import Link from "@/components/Link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { Accent } from "./Accent";

/* Closing invitation at the end of inner pages: a rounded ink panel. */
export function CtaBand({
  title = "Your next build starts *here*.",
  text = "Tell us what you need. We reply with a clear plan and a fixed quote.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-band-heading" className="bg-white py-16 md:py-24">
      <div className="wrap-wide">
        <div className="on-dark relative overflow-hidden rounded-frame bg-ink px-6 py-16 text-center md:px-12 md:py-20">
          <p className="eyebrow">Your next project</p>
          <h2 id="cta-band-heading" className="t-h2 mx-auto mt-5 max-w-[18ch]" data-reveal>
            <Accent text={title} />
          </h2>
          <p className="t-lead mx-auto mt-5 max-w-xl" data-reveal>
            {text}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3" data-reveal>
            <Link href="/contact" className="btn btn-primary">
              Start a Project <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
