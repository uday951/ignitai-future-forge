import React from "react";
import Link from "next/link";
import { ArrowUpRight, BadgeIndianRupee, FileCheck2, KeyRound, MapPin } from "lucide-react";
import { Magnetic } from "@/components/layout/Magnetic";
import { LiveBuild } from "./LiveBuild";

const FACTS = [
  { icon: MapPin, text: "Hyderabad team, working remotely" },
  { icon: FileCheck2, text: "Fixed quote before work starts" },
  { icon: BadgeIndianRupee, text: "Published starting prices" },
  { icon: KeyRound, text: "You own the code and domain" },
];

/* Hero: the live build. The spark drops out of the logo into the browser and the site builds itself. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white pb-20 pt-12 md:pb-28 md:pt-16" data-section="Home" id="home">
      <div className="wrap above-path text-center">
        <p className="eyebrow">
          Hyderabad <span aria-hidden="true">·</span> Websites <span aria-hidden="true">·</span> Apps
          <span className="hidden sm:contents">
            {" "}
            <span aria-hidden="true">·</span> Automation <span aria-hidden="true">·</span> Marketing
          </span>
        </p>
        <h1 id="hero-heading" className="t-display mx-auto mt-6 max-w-[19ch]">
          Hyderabad Web Development That Grows Your{" "}
          <em className="t-accent relative inline-block">
            Business
            <svg className="brush absolute -bottom-[0.06em] left-0 h-[0.18em] w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 8 C 50 2, 120 2, 197 6" pathLength={1} stroke="#F2541B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </svg>
          </em>
          .
        </h1>
        <p className="t-lead mx-auto mt-6 max-w-[34rem]">
          Ignivance is a web development company in Hyderabad. We design, build and grow websites, apps and software for businesses across India.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Magnetic>
            <Link href="/contact" className="btn btn-primary">
              Start a Project <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Magnetic>
          <a href="#work" className="link-draw text-[0.9375rem] font-bold text-ink">
            See our work
          </a>
        </div>
      </div>

      <div className="wrap-wide mt-14 md:mt-16">
        <LiveBuild />
      </div>

      <ul className="wrap above-path mt-14 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4" aria-label="Good to know">
        {FACTS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex flex-col items-center gap-3 text-center text-[0.9375rem] font-semibold text-ink md:flex-row md:justify-center md:text-left">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-line bg-white">
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="max-w-[12rem]">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
