"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BarChart3, FileText, Mail, MonitorSmartphone, Search, Zap } from "lucide-react";
import { projectShots } from "@/data/project-shots";
import { projects } from "@/data/projects";
import { useNear, useShown } from "./useNear";

const DELIVERABLES = [
  { icon: MonitorSmartphone, text: "Responsive design" },
  { icon: Search, text: "SEO setup" },
  { icon: BarChart3, text: "Analytics" },
  { icon: Mail, text: "Contact forms" },
  { icon: Zap, text: "Speed tuning" },
  { icon: FileText, text: "Handover docs" },
];

const items = projectShots.map((s) => ({ ...s, project: projects.find((p) => p.slug === s.slug)! }));
const VISIBLE = 750; // the laptop screen shows 1200 x 750 of the screenshot (16:10)

/*
 * Device stage: a laptop and a phone showing a real client site. Numbered hotspots explain what
 * we built; the spark opens the first one. Hover the laptop to scroll the page.
 */
export function DeviceStage() {
  const [idx, setIdx] = useState(0);
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const [spot, setSpot] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const near = useNear(stageRef);
  const isShown = useShown(idx, near, (i) => [items[i].desktop.src, items[i].mobile.src], items.length);
  const item = items[idx];

  // The spark lights the first hotspot when it arrives.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const on = () => setSpot((s) => (s === null ? 0 : s));
    if (el.classList.contains("is-lit")) on();
    el.addEventListener("ignite", on);
    return () => el.removeEventListener("ignite", on);
  }, []);

  const pick = (i: number) => {
    setIdx(i);
    setSpot(stageRef.current?.classList.contains("is-lit") ? 0 : null);
    setView("desktop");
  };

  // Offset (in screenshot px) so the open hotspot is on screen.
  const maxOffset = item.desktop.h - VISIBLE;
  const active = spot !== null ? item.hotspots[spot] : null;
  const offset = hover && spot === null ? maxOffset : active ? Math.min(maxOffset, Math.max(0, active.y - VISIBLE * 0.4)) : 0;

  return (
    <div className="above-path">
      <div ref={stageRef} className="ignitable relative mx-auto max-w-[62rem] pb-[8%] pr-[6%] md:pr-[10%]">
        <i data-spark aria-hidden="true" className="absolute left-[3%] top-[30%] h-px w-px" />

        {/* Laptop */}
        <div className={`transition-all duration-500 ${view === "mobile" ? "scale-[0.97] opacity-40" : ""}`}>
          <div className="rounded-t-[1.1rem] border-[10px] border-b-0 border-ink bg-ink p-0 shadow-lift">
            <div
              className="relative aspect-[16/10] overflow-hidden rounded-t-md bg-paper-2 [container-type:inline-size]"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
              onPointerLeave={() => setHover(false)}
            >
              <div
                className="absolute left-0 top-0 w-full will-change-transform"
                style={{
                  transform: `translateY(calc(${-offset} / 1200 * 100cqw))`,
                  transition: hover && spot === null ? "transform 9s linear" : "transform 700ms cubic-bezier(.16,1,.3,1)",
                }}
              >
                {/* Every project's screenshot is stacked here, so switching is instant */}
                {items.map((it, i) => isShown(i) && (
                  <Image
                    key={it.slug}
                    loading={near && i === idx ? "eager" : "lazy"}
                    src={it.desktop.src}
                    alt={i === idx ? `${it.project.clientName} website on a laptop` : ""}
                    aria-hidden={i !== idx}
                    width={it.desktop.w}
                    height={it.desktop.h}
                    sizes="(min-width: 1024px) 880px, 90vw"
                    className={`w-full transition-opacity duration-500 ${i === idx ? "relative block" : "absolute inset-x-0 top-0"} ${
                      i === idx ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                {view === "desktop" &&
                  item.hotspots.map((h, i) => (
                    <button
                      key={h.title}
                      type="button"
                      onClick={() => setSpot(spot === i ? null : i)}
                      aria-expanded={spot === i}
                      aria-label={`${i + 1}. ${h.title}`}
                      className="hit absolute z-[2] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${h.x}%`, top: `calc(${h.y} / 1200 * 100cqw)` }}
                    >
                      <span
                        className={`hotspot-dot grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-bold ${
                          spot === i ? "border-white bg-ember text-white" : "border-ink bg-white text-ink hover:scale-110"
                        }`}
                      >
                        {i + 1}
                      </span>
                    </button>
                  ))}
                {view === "desktop" && active && spot !== null && (
                  <div
                    role="note"
                    className="absolute z-[3] hidden w-[min(16rem,46%)] md:block rounded-xl bg-white p-3.5 text-left shadow-lift ring-1 ring-line"
                    style={{
                      top: `calc(${active.y} / 1200 * 100cqw)`,
                      ...(active.x > 55 ? { right: `calc(${100 - active.x}% + 30px)` } : { left: `calc(${active.x}% + 30px)` }),
                      transform: "translateY(-50%)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 h-[2px] w-[18px] bg-ember ${active.x > 55 ? "-right-[18px]" : "-left-[18px]"}`}
                    />
                    <p className="text-sm font-bold text-ink">{active.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-snug text-muted">{active.text}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="relative mx-[-4%] h-3.5 rounded-b-xl bg-gradient-to-b from-[#C8CDD8] to-[#A9B0C0]">
            <span className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-md bg-[#9AA2B4]" />
          </div>
        </div>

        {/* Phone */}
        <div
          className={`absolute bottom-0 right-0 w-[24%] max-w-[12.5rem] transition-all duration-500 ${
            view === "mobile" ? "z-[4] -translate-x-[60%] -translate-y-[8%] scale-[1.35]" : "z-[1]"
          }`}
        >
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] border-[6px] border-ink bg-ink shadow-lift [container-type:size]">
            {items.map((it, i) => isShown(i) && (
              <Image
                key={it.slug}
                loading={near && i === idx ? "eager" : "lazy"}
                src={it.mobile.src}
                alt={i === idx ? `${it.project.clientName} website on a phone` : ""}
                aria-hidden={i !== idx}
                width={it.mobile.w}
                height={it.mobile.h}
                sizes="200px"
                className={`lb-scroll absolute left-0 top-0 w-full hover:[transform:translateY(calc(-100%_+_100cqh))] ${
                  i === idx ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Phones: the open note sits under the devices */}
      {view === "desktop" && active && (
        <div className="mx-auto mt-6 flex max-w-md items-start gap-3 rounded-card border border-line bg-white p-4 md:hidden" aria-live="polite">
          <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-ember text-xs font-bold text-white">{(spot ?? 0) + 1}</span>
          <span>
            <span className="block text-sm font-bold text-ink">{active.title}</span>
            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{active.text}</span>
          </span>
        </div>
      )}

      {/* View toggle */}
      <div className="relative z-[5] mt-8 flex justify-center">
        <div role="group" aria-label="Device" className="inline-flex rounded-full border border-line-strong bg-white p-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`min-h-12 rounded-full px-5 text-sm font-semibold capitalize transition-colors ${
                view === v ? "bg-ink text-white" : "text-ink hover:bg-paper-2"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Project tabs */}
      <div role="tablist" aria-label="Projects" className="no-scrollbar relative z-[5] mx-auto mt-5 flex max-w-full gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:justify-center">
        {items.map((it, i) => (
          <button key={it.slug} type="button" role="tab" aria-selected={idx === i} onClick={() => pick(i)} className="chip flex-none">
            {it.project.clientName}
          </button>
        ))}
      </div>

      {/* Deliverables */}
      <div className="mt-14 border-t border-line pt-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-ink/70">What a website from us includes</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {DELIVERABLES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex flex-col items-center gap-2.5 text-center text-sm font-semibold text-ink">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
