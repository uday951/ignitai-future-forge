"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AppWindow, ArrowRight, FileText, Lock, Megaphone, MessageCircle, Sheet, Smartphone, Workflow } from "lucide-react";
import { getShots } from "@/data/project-shots";
import { sendBrief } from "@/lib/brief";

type Mode = "website" | "app" | "automation" | "marketing";
const MODES: { id: Mode; label: string; icon: typeof AppWindow }[] = [
  { id: "website", label: "Website", icon: AppWindow },
  { id: "app", label: "App", icon: Smartphone },
  { id: "automation", label: "Automation", icon: Workflow },
  { id: "marketing", label: "Marketing", icon: Megaphone },
];

const site = getShots("pooja-sounds")!;
const phone = getShots("best-ambulance-service")!;

/* Wireframe blocks (percent of the browser body). kind: how the block looks once built. */
const BLOCKS: { x: number; y: number; w: number; h: number; kind: "ink" | "muted" | "ember" | "media" | "card" }[] = [
  { x: 4, y: 5, w: 13, h: 4, kind: "ink" },
  { x: 52, y: 6, w: 6, h: 2.5, kind: "muted" },
  { x: 61, y: 6, w: 6, h: 2.5, kind: "muted" },
  { x: 70, y: 6, w: 6, h: 2.5, kind: "muted" },
  { x: 84, y: 4, w: 12, h: 6, kind: "ember" },
  { x: 4, y: 22, w: 42, h: 7, kind: "ink" },
  { x: 4, y: 31, w: 34, h: 7, kind: "ink" },
  { x: 4, y: 43, w: 40, h: 2.5, kind: "muted" },
  { x: 4, y: 48, w: 32, h: 2.5, kind: "muted" },
  { x: 4, y: 57, w: 15, h: 7, kind: "ember" },
  { x: 21, y: 57, w: 15, h: 7, kind: "card" },
  { x: 52, y: 18, w: 44, h: 50, kind: "media" },
  { x: 4, y: 76, w: 29, h: 19, kind: "card" },
  { x: 35.5, y: 76, w: 29, h: 19, kind: "card" },
  { x: 67, y: 76, w: 29, h: 19, kind: "card" },
];
const BUILT: Record<string, string> = {
  ink: "#10204A",
  muted: "#C8CDD8",
  ember: "#F2541B",
  media: "#DDE3EE",
  card: "#F1F2F6",
};

export function LiveBuild() {
  const [stage, setStage] = useState(0); // 0 empty, 1 wireframe, 2 layout, 3 real site, 4 live
  const [mode, setMode] = useState<Mode>("website");
  // The phone screenshot loads only once the "App" view is opened.
  const [appSeen, setAppSeen] = useState(false);
  useEffect(() => {
    if (mode === "app") setAppSeen(true);
  }, [mode]);
  const [idea, setIdea] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(4);
      return;
    }
    const timers = [1450, 2150, 2950, 3650].map((t, i) => window.setTimeout(() => setStage(i + 1), t));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + MODES.length) % MODES.length;
    setMode(MODES[next].id);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  return (
    <div className="above-path">
      {/* Browser window */}
      <div className="shot relative mx-auto max-w-[68.75rem] bg-white">
        <div className="shot-bar">
          <span className="shot-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="shot-url">
            <span className="relative grid h-4 w-4 place-items-center">
              <i data-spark aria-hidden="true" className="absolute inset-0" />
              <Lock size={12} className={`transition-colors duration-500 ${stage >= 4 ? "text-[#4ADE80]" : "text-white/50"}`} aria-hidden="true" />
            </span>
            <span className="truncate">yourbusiness.in</span>
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[0.6875rem] font-bold transition-all duration-500 ${
              stage >= 4 ? "bg-ok text-white opacity-100" : "bg-white/10 text-white/60 opacity-70"
            }`}
          >
            {stage >= 4 ? "Live" : stage >= 1 ? "Building" : "Ready"}
          </span>
        </div>

        <div
          id="live-build-panel"
          role="tabpanel"
          aria-label={`${MODES.find((m) => m.id === mode)!.label} preview`}
          className="group relative aspect-[4/3] overflow-hidden bg-white [container-type:size] sm:aspect-[16/9]"
        >
          {/* 1 and 2: the wireframe fills in */}
          <div className="lb-stage absolute inset-0" style={{ opacity: stage >= 3 ? 0 : 1 }} aria-hidden="true">
            {BLOCKS.map((b, i) => (
              <span
                key={i}
                className="lb-block absolute"
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: `${b.w}%`,
                  height: `${b.h}%`,
                  opacity: stage >= 1 ? 1 : 0,
                  transform: stage >= 1 ? "none" : "translateY(8px)",
                  transitionDelay: stage === 1 ? `${i * 30}ms` : stage === 2 ? `${i * 25}ms` : "0ms",
                  background: stage >= 2 ? BUILT[b.kind] : undefined,
                  borderRadius: b.kind === "ember" ? 999 : undefined,
                }}
              />
            ))}
          </div>

          {/* 3: the real site (a client site we built), scrolls on hover */}
          <div className="lb-stage absolute inset-0" style={{ opacity: stage >= 3 ? 1 : 0 }}>
            <Image
              src={site.desktop.src}
              alt="Pooja Sounds and Events website, built by Ignivance"
              width={site.desktop.w}
              height={site.desktop.h}
              sizes="(min-width: 1100px) 1100px, 100vw"
              priority
              className="lb-scroll absolute left-0 top-0 w-full group-hover:[transform:translateY(calc(-100%_+_100cqh))]"
            />
          </div>

          {/* App: a phone slides in front */}
          <div
            className="absolute bottom-[-4%] right-[5%] w-[27%] max-w-[15rem] transition-all duration-500 ease-out"
            style={{ transform: mode === "app" ? "none" : "translateY(110%)", opacity: mode === "app" ? 1 : 0 }}
            aria-hidden={mode !== "app"}
          >
            <div className="relative aspect-[9/19] overflow-hidden rounded-[1.6rem] border-[6px] border-ink bg-ink shadow-lift [container-type:size]">
              {appSeen && (
              <Image
                src={phone.mobile.src}
                alt="Best Ambulance Service on a phone, built by Ignivance"
                width={phone.mobile.w}
                height={phone.mobile.h}
                sizes="240px"
                className="lb-scroll absolute left-0 top-0 w-full hover:[transform:translateY(calc(-100%_+_100cqh))]"
              />
              )}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-ink/40 transition-opacity duration-500" style={{ opacity: mode === "app" ? 1 : 0 }} />

          {/* Automation: a small flow */}
          {mode === "automation" && <AutomationFlow />}
          {/* Marketing: a line that rises */}
          {mode === "marketing" && <GrowthChart />}
        </div>
      </div>

      {/* Mode chips */}
      <div ref={tabsRef} role="tablist" aria-label="What we build" className="mt-8 flex flex-wrap justify-center gap-2.5">
        {MODES.map((m, i) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            aria-controls="live-build-panel"
            tabIndex={mode === m.id ? 0 : -1}
            onClick={() => setMode(m.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            className="chip"
          >
            <m.icon size={16} strokeWidth={1.75} aria-hidden="true" />
            {m.label}
          </button>
        ))}
      </div>

      {/* Quick brief */}
      <form
        action="/contact"
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          sendBrief(idea.trim() ? `I'm building: ${idea.trim()}` : "");
        }}
        className="mx-auto mt-6 flex max-w-[34rem] items-center gap-2 rounded-full border border-line-strong bg-white p-1.5 pl-5 focus-within:border-ink"
      >
        <label htmlFor="hero-idea" className="sr-only">
          What are you building?
        </label>
        <input
          id="hero-idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="What are you building?"
          autoComplete="off"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-[0.9375rem] text-text outline-none placeholder:text-[#7a8194]"
        />
        <button type="submit" className="btn btn-primary px-5">
          Get a plan <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function AutomationFlow() {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setLit((v) => (v + 1) % 4), 900);
    return () => window.clearInterval(id);
  }, []);
  const nodes = [
    { icon: FileText, title: "Form filled", text: "A customer asks for a quote" },
    { icon: Sheet, title: "Sheet updated", text: "The lead is saved with details" },
    { icon: MessageCircle, title: "WhatsApp sent", text: "Your team gets the message" },
  ];
  return (
    <div className="absolute inset-0 grid place-items-center bg-paper-2 px-[5%]">
      <div className="flex w-full max-w-3xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-0">
        {nodes.map((n, i) => (
          <React.Fragment key={n.title}>
            {i > 0 && (
              <span aria-hidden="true" className="relative mx-auto h-6 w-[2px] bg-line-strong sm:mx-0 sm:h-[2px] sm:w-auto sm:flex-1">
                <span
                  className="absolute inset-0 origin-top bg-ember transition-transform duration-500 sm:origin-left"
                  style={{ transform: lit > i - 1 && lit >= i ? "scale(1)" : "scale(0)" }}
                />
              </span>
            )}
            <div
              className={`flex items-center gap-3 rounded-card border bg-white p-3 transition-all duration-300 sm:w-[11.5rem] sm:flex-col sm:p-4 sm:text-center ${
                lit >= i + 1 || (lit === 0 && i === 0) ? "border-ember shadow-lift" : "border-line"
              }`}
            >
              <span
                className={`grid h-10 w-10 flex-none place-items-center rounded-full transition-colors duration-300 ${
                  lit >= i + 1 ? "bg-ember text-white" : "bg-mist text-ink"
                }`}
              >
                <n.icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{n.title}</span>
                <span className="block text-xs text-muted">{n.text}</span>
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function GrowthChart() {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const pts = [
    { x: 60, y: 300, label: "" },
    { x: 250, y: 250, label: "Search" },
    { x: 470, y: 175, label: "Ads" },
    { x: 700, y: 95, label: "Social" },
    { x: 900, y: 50, label: "" },
  ];
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");
  return (
    <div className="absolute inset-0 bg-white p-[4%]">
      <svg viewBox="0 0 960 360" className="h-full w-full" aria-label="Visibility grows across search, ads and social" role="img">
        {[80, 160, 240, 320].map((y) => (
          <line key={y} x1="40" x2="930" y1={y} y2={y} stroke="#E6E8EE" strokeWidth="1" />
        ))}
        <path
          d={d}
          fill="none"
          stroke="#F2541B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1, transition: "stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)" }}
        />
        {pts
          .filter((p) => p.label)
          .map((p, i) => (
            <g key={p.label} style={{ opacity: drawn ? 1 : 0, transition: `opacity 400ms ${500 + i * 300}ms` }}>
              <circle cx={p.x} cy={p.y} r="8" fill="#fff" stroke="#10204A" strokeWidth="2.5" />
              <rect x={p.x - 42} y={p.y - 52} width="84" height="30" rx="15" fill="#10204A" />
              <text x={p.x} y={p.y - 32} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff" fontFamily="var(--font-sans)">
                {p.label}
              </text>
            </g>
          ))}
      </svg>
    </div>
  );
}
