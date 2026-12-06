"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { projectShots } from "@/data/project-shots";
import { projects } from "@/data/projects";
import { useNear, useShown } from "./useNear";

const items = projectShots.map((s) => ({ ...s, project: projects.find((p) => p.slug === s.slug)! }));

/* One browser, one tab per live client site. Hover the page to scroll it; swipe on phones. */
export function TabSwitcher() {
  const [idx, setIdx] = useState(0);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const near = useNear(tabsRef);
  const isShown = useShown(idx, near, (i) => [items[i].desktop.src], items.length);
  const item = items[idx];
  const go = (i: number) => {
    const next = (i + items.length) % items.length;
    setIdx(next);
    tabsRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(i + d);
    window.requestAnimationFrame(() => tabsRef.current?.querySelector<HTMLElement>("[aria-selected=true]")?.focus());
  };

  return (
    <div className="above-path">
      <div className="ignitable relative mx-auto max-w-[62rem]">
        <i data-spark aria-hidden="true" className="absolute -left-3 top-4 h-px w-px md:-left-8" />
        <div className="overflow-hidden rounded-frame border border-line bg-white shadow-lift">
          {/* Tabs */}
          <div ref={tabsRef} role="tablist" aria-label="Client websites" className="no-scrollbar flex gap-1 overflow-x-auto bg-ink-deep px-2 pt-2">
            {items.map((it, i) => (
              <button
                key={it.slug}
                type="button"
                role="tab"
                id={`site-tab-${i}`}
                aria-selected={idx === i}
                aria-controls="site-panel"
                tabIndex={idx === i ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex min-h-12 max-w-[14rem] flex-none items-center gap-2 rounded-t-lg px-3.5 text-[0.8125rem] font-semibold transition-colors ${
                  idx === i ? "bg-ink text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Image src={it.project.logoPath} alt="" width={16} height={16} className="h-4 w-4 flex-none rounded-sm bg-white object-contain" />
                <span className="truncate">{it.project.clientName}</span>
              </button>
            ))}
          </div>
          {/* Address bar */}
          <div className="flex items-center gap-3 bg-ink px-3 py-2">
            <span className="shot-url">
              <Lock size={12} className="text-[#4ADE80]" aria-hidden="true" />
              <span className="truncate">{item.domain}</span>
            </span>
            <a
              href={item.project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hit inline-flex flex-none items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white hover:bg-white/20"
            >
              <span className="hidden sm:inline">Visit live site</span>
              <span className="sm:hidden">Visit</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          {/* Page */}
          <a
            id="site-panel"
            role="tabpanel"
            aria-labelledby={`site-tab-${idx}`}
            href={item.project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="View"
            className="group relative block aspect-[4/3] overflow-hidden bg-paper-2 [container-type:size] sm:aspect-[16/10]"
            onPointerDown={(e) => (start.current = e.clientX)}
            onPointerUp={(e) => {
              if (start.current === null) return;
              const dx = e.clientX - start.current;
              start.current = null;
              swiped.current = Math.abs(dx) > 50 && e.pointerType !== "mouse";
              if (swiped.current) go(idx + (dx < 0 ? 1 : -1));
            }}
            onClick={(e) => {
              // a swipe should not open the site
              if (swiped.current) {
                e.preventDefault();
                swiped.current = false;
              }
            }}
          >
            {items.map((it, i) => isShown(i) && (
              <Image
                key={it.slug}
                loading={near && i === idx ? "eager" : "lazy"}
                src={it.desktop.src}
                alt={i === idx ? `${it.project.clientName} home page` : ""}
                aria-hidden={i !== idx}
                width={it.desktop.w}
                height={it.desktop.h}
                sizes="(min-width: 1024px) 990px, 100vw"
                className={`lb-scroll absolute left-0 top-0 w-full transition-opacity duration-500 ${
                  i === idx ? "opacity-100 group-hover:[transform:translateY(calc(-100%_+_100cqh))]" : "opacity-0"
                }`}
              />
            ))}
            <span className="sr-only">Opens {item.domain} in a new tab</span>
          </a>
        </div>
      </div>

      {/* Details */}
      <div className="mx-auto mt-8 flex max-w-[62rem] flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{item.project.industry}</p>
          <h3 className="t-h3 mt-2">{item.project.clientName}</h3>
          <p className="t-small mt-2">{item.project.summary}</p>
          <Link href={`/projects/${item.slug}`} className="link-draw mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-bold text-ember-strong">
            Read the case <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(idx - 1)} aria-label="Previous site" className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-white text-ink hover:border-ink">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <p className="min-w-[3.5rem] text-center text-sm font-semibold text-muted" aria-live="polite">
            {idx + 1} of {items.length}
          </p>
          <button type="button" onClick={() => go(idx + 1)} aria-label="Next site" className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-white text-ink hover:border-ink">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
