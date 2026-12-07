import React from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { company } from "@/data/company";
import { Typer } from "@/components/motion/Typer";
import { IgniteForm } from "./IgniteForm";
import { HeroStripDrift } from "./HeroStripDrift";

const SHOTS = [
  "pooja-sounds-top",
  "best-ambulance-service-phone",
  "outstation-ambulance-top",
  "dead-body-freezer-box-hyderabad-mid",
  "pooja-sounds-phone",
  "best-ambulance-service-top",
  "dead-body-freezer-box-hyderabad-phone",
  "outstation-ambulance-mid",
  "pooja-sounds-mid",
];

/*
 * The closing scene: a dark card ("Have an idea? Let's build it.") with the brief form, then a
 * strip of real work that slides sideways as the page scrolls.
 */
export function FinalCta() {
  return (
    <section aria-labelledby="ignite-heading" className="relative bg-white pb-16 pt-6 md:pb-24" data-section="Start" id="ignite">
      <div className="wrap-wide">
        <div className="overflow-hidden rounded-[2rem] bg-ink-deep px-6 py-14 md:px-14 md:py-20" data-reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div className="on-dark">
              <p className="eyebrow">Your next project</p>
              <h2 id="ignite-heading" className="mt-6 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium uppercase leading-[1] tracking-[-0.03em] text-white" data-reveal="mask">
                <span className="ln">
                  <span>Have an idea?</span>
                </span>
                <span className="ln" style={{ "--i": 1 } as React.CSSProperties}>
                  <span>
                    Let&rsquo;s <Typer words={["build it.", "design it.", "launch it."]} className="text-ember-soft" />
                  </span>
                </span>
              </h2>
              <p className="t-lead mt-6 max-w-[28rem]">Tell us what you need in a few lines. We reply with questions, a plan and a fixed quote.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Start a Project <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                  <MessageCircle size={17} aria-hidden="true" /> WhatsApp us
                </a>
              </div>
            </div>
            <div className="rounded-frame bg-white p-5 text-text md:p-8">
              <IgniteForm />
            </div>
          </div>
        </div>
      </div>

      <HeroStripDrift distance={-14} className="mt-10 md:mt-14">
        <ul className="flex w-max gap-3 pl-[8vw] md:gap-4" aria-label="More of our work" data-reveal>
          {SHOTS.map((s) => {
            const phone = s.endsWith("phone");
            return (
              <li key={s} className="flex-none overflow-hidden rounded-[14px] border border-line bg-paper-2">
                <Image
                  src={`/work/${s}.webp`}
                  alt=""
                  width={phone ? 300 : 720}
                  height={phone ? 600 : 450}
                  loading="lazy"
                  className={`block h-[clamp(9rem,17vw,14rem)] object-cover object-top ${phone ? "w-[clamp(4.5rem,8.5vw,7rem)]" : "w-[clamp(14.4rem,27vw,22.4rem)]"}`}
                />
              </li>
            );
          })}
        </ul>
      </HeroStripDrift>
    </section>
  );
}
