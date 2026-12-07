import React from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ArrowUpRight, BadgeIndianRupee, FileCheck2, KeyRound, MapPin } from "lucide-react";
import { Magnetic } from "@/components/layout/Magnetic";
import { Typer } from "@/components/motion/Typer";
import { HeroStripDrift } from "./HeroStripDrift";

const FACTS = [
  { icon: MapPin, text: "Hyderabad team, working remotely" },
  { icon: FileCheck2, text: "Fixed quote before work starts" },
  { icon: BadgeIndianRupee, text: "Published starting prices" },
  { icon: KeyRound, text: "You own the code and domain" },
];

/* Real client sites (first screens), arranged on a gentle curve. */
const STRIP = [
  { src: "/work/pooja-sounds-phone.webp", w: 300, h: 600, alt: "Pooja Sounds website on a phone" },
  { src: "/work/best-ambulance-service-top.webp", w: 720, h: 450, alt: "Best Ambulance Service website" },
  { src: "/work/outstation-ambulance-mid.webp", w: 720, h: 450, alt: "Outstation Ambulance services section" },
  { src: "/work/pooja-sounds-top.webp", w: 720, h: 450, alt: "Pooja Sounds and Events website" },
  { src: "/work/dead-body-freezer-box-hyderabad-top.webp", w: 720, h: 450, alt: "Dead Body Freezer Box Hyderabad website" },
  { src: "/work/outstation-ambulance-phone.webp", w: 300, h: 600, alt: "Outstation Ambulance website on a phone" },
  { src: "/work/best-ambulance-service-mid.webp", w: 720, h: 450, alt: "Best Ambulance Service details section" },
];

const WORDS = ["Website.", "App.", "Software.", "Customers."];

/* Hero: the headline rises line by line, the last word types itself, then real work fans in. */
export function Hero() {
  const mid = (STRIP.length - 1) / 2;
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-white pb-16 pt-12 md:pb-24 md:pt-16" data-section="Home" id="home">
      <span aria-hidden="true" className="hero-glow -left-[10%] -top-[30%] h-[36rem] w-[36rem] bg-[radial-gradient(circle,rgb(242_84_27/0.10),transparent_65%)]" />
      <span aria-hidden="true" className="hero-glow -right-[12%] top-[10%] h-[40rem] w-[40rem] bg-[radial-gradient(circle,rgb(16_32_74/0.07),transparent_65%)]" />

      <div className="wrap relative text-center">
        <h1 id="hero-heading" aria-label="Web development company in Hyderabad. From idea to website, app, software and more customers.">
          <span className="eyebrow rise max-sm:tracking-[0.08em]" style={{ "--d": "0ms" } as React.CSSProperties}>
            Web development company in Hyderabad
          </span>
          <span className="t-display mx-auto mt-6 block max-w-[16ch]">
            <span className="ln rise-ln" style={{ "--d": "80ms" } as React.CSSProperties}>
              <span>From Idea</span>
            </span>
            <span className="ln rise-ln" style={{ "--d": "180ms" } as React.CSSProperties}>
              <span>
                to <Typer words={WORDS} className="t-accent" startAfter={3200} />
              </span>
            </span>
          </span>
        </h1>
        <p className="t-lead rise mx-auto mt-6 max-w-[34rem]" style={{ "--d": "380ms" } as React.CSSProperties}>
          We design and build websites, apps and software for growing businesses, then help you get found on Google.
        </p>
        <div className="rise mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" style={{ "--d": "480ms" } as React.CSSProperties}>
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

      <HeroStripDrift>
        <ul className="hero-strip mx-auto mt-14 flex w-max items-center gap-3 md:mt-16 md:gap-4" aria-label="Recent client websites">
          {STRIP.map((s, i) => {
            const off = i - mid;
            const phone = s.h > s.w;
            return (
              <li
                key={s.src}
                className="relative flex-none"
                style={{ "--ry": `${off * -7}deg`, "--tz": `${Math.abs(off) * 18}px`, zIndex: 10 - Math.abs(off) } as React.CSSProperties}
              >
                <div
                  className="spread overflow-hidden rounded-[14px] border border-line bg-paper-2 shadow-lift"
                  style={{ "--fx": `${-off * 100}%`, "--fo": off === 0 ? 1 : 0 } as React.CSSProperties}
                >
                  <Image
                    src={s.src}
                    width={s.w}
                    height={s.h}
                    alt={s.alt}
                    priority={Math.abs(off) < 2}
                    className={`block h-[clamp(9.5rem,21vw,17.5rem)] object-cover object-top ${phone ? "w-[clamp(4.75rem,10.5vw,8.75rem)]" : "w-[clamp(15rem,33vw,28rem)]"}`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </HeroStripDrift>

      <ul className="wrap rise mt-14 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4" style={{ "--d": "900ms" } as React.CSSProperties} aria-label="Good to know">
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
