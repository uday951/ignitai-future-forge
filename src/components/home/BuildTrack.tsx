import React from "react";
import { buildTrack } from "@/data/process";
import { SectionHeader } from "@/components/layout/Accent";

type Key = (typeof buildTrack)[number]["key"];

/*
 * The build track. The spark's own path runs down the centre (left rail on phones) through six
 * stations. As it reaches each one, that step lights up and its small scene plays.
 */
export function BuildTrack() {
  return (
    <section aria-labelledby="process-heading" className="section relative bg-paper-2" data-section="Process" id="process">
      {/* The path swings round the heading, down the left side */}
      <i data-spark="desktop" aria-hidden="true" className="absolute left-[5%] top-[9rem] h-0 w-0" />
      <SectionHeader
        id="process-heading"
        eyebrow="Our process"
        title="From Idea to *Launch* in Six Steps"
        sub="The same clear road for every project, so you always know what happens next."
      />

      <ol className="wrap relative mt-14 md:mt-20">
        {/* On inner pages (no spark) a line joins the steps and fills as each one lights */}
        <span aria-hidden="true" className="track-line absolute bottom-10 left-[14px] top-10 w-[2px] bg-line-strong md:left-1/2 md:-ml-px">
          <span className="track-line-fill absolute inset-x-0 top-0 bg-ember" />
        </span>
        {buildTrack.map((step, i) => {
          const textLeft = i % 2 === 0;
          return (
            <li key={step.key} className="ignitable relative grid items-center gap-5 py-7 pl-9 md:grid-cols-[1fr_6rem_1fr] md:gap-0 md:py-9 md:pl-0">
              <span
                aria-hidden="true"
                className="track-node absolute left-[calc(14px_-_var(--gutter))] top-1/2 z-[3] -ml-2 -mt-2 h-4 w-4 rounded-full border-2 border-ink bg-white md:left-1/2"
              />
              <i data-spark aria-hidden="true" className="absolute left-[calc(14px_-_var(--gutter))] top-1/2 h-0 w-0 md:left-1/2" />
              <div className={`above-path ${textLeft ? "md:col-start-1 md:text-right" : "md:col-start-3"} md:row-start-1`}>
                <p className="font-mono text-sm text-ember-strong">0{i + 1}</p>
                <h3 className="t-h3 mt-1">{step.name}</h3>
                <p className={`t-small mt-2 max-w-[22rem] ${textLeft ? "md:ml-auto" : ""}`}>{step.text}</p>
              </div>
              <div className={`above-path ${textLeft ? "md:col-start-3" : "md:col-start-1"} md:row-start-1`}>
                <div className={`relative h-44 overflow-hidden rounded-card border border-line bg-white ${textLeft ? "" : "md:ml-auto"} md:max-w-[26rem]`}>
                  <Scene k={step.key} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const d = (ms: number) => ({ transitionDelay: `${ms}ms` });

function Scene({ k }: { k: Key }) {
  switch (k) {
    case "discover":
      return (
        <div className="absolute inset-0" aria-hidden="true">
          {[
            { t: "Goals", x: "10%", y: "18%", r: -6, bg: "#FFE7DC" },
            { t: "Customers", x: "37%", y: "30%", r: 4, bg: "#E9EDF5" },
            { t: "Budget", x: "64%", y: "16%", r: -3, bg: "#F7F1DD" },
          ].map((n, i) => (
            <span
              key={n.t}
              className="scene-box lit-hide absolute w-[28%] rounded-md p-3 shadow-[0_8px_20px_-12px_rgb(16_32_74/0.4)]"
              style={{ left: n.x, top: n.y, rotate: `${n.r}deg`, background: n.bg, ...d(i * 140) }}
            >
              <span className="block text-xs font-bold text-ink">{n.t}</span>
              <span className="mt-2 block h-1.5 w-4/5 rounded bg-ink/15" />
              <span className="mt-1.5 block h-1.5 w-3/5 rounded bg-ink/15" />
            </span>
          ))}
        </div>
      );
    case "plan":
      return (
        <svg viewBox="0 0 400 176" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g className="scene-box lit-hide">
            <rect x="160" y="22" width="80" height="30" rx="8" fill="#10204A" />
            <text x="200" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="var(--font-sans)">
              Home
            </text>
          </g>
          {["Services", "Work", "Contact"].map((t, i) => {
            const x = 40 + i * 120;
            return (
              <g key={t} className="scene-box lit-hide" style={d(200 + i * 140)}>
                <path d={`M200 52 V82 H${x + 40} V110`} stroke="#C8CDD8" strokeWidth="1.5" fill="none" />
                <rect x={x} y="110" width="80" height="30" rx="8" fill="#fff" stroke="#10204A" strokeWidth="1.5" />
                <text x={x + 40} y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10204A" fontFamily="var(--font-sans)">
                  {t}
                </text>
              </g>
            );
          })}
        </svg>
      );
    case "design":
      return (
        <div className="absolute inset-[10%] flex gap-[5%]" aria-hidden="true">
          <div className="flex flex-1 flex-col gap-2.5 pt-2">
            <span className="scene-box lit-grey h-4 w-full rounded" style={{ background: "#10204A", ...d(0) }} />
            <span className="scene-box lit-grey h-4 w-3/4 rounded" style={{ background: "#10204A", ...d(80) }} />
            <span className="scene-box lit-grey h-2 w-full rounded" style={{ background: "#C8CDD8", ...d(160) }} />
            <span className="scene-box lit-grey mt-2 h-7 w-1/2 rounded-full" style={{ background: "#F2541B", ...d(240) }} />
          </div>
          <span className="scene-box lit-grey flex-1 rounded-lg" style={{ background: "linear-gradient(135deg,#FFB08A,#F2541B 60%,#10204A)", ...d(320) }} />
        </div>
      );
    case "build":
      return (
        <div className="absolute inset-0 bg-ink p-5 font-mono text-[0.8125rem] leading-7 text-white/85" aria-hidden="true">
          {[
            ["<section", " class=", '"hero"', ">"],
            ["  <h1>", "Your business", "</h1>", ""],
            ['  <a href="tel:', "...", '">', "Call now</a>"],
            ["</section>", "", "", ""],
          ].map((l, i) => (
            <span key={i} className="code-line block whitespace-pre" style={d(i * 260)}>
              <span className="text-[#7FB4FF]">{l[0]}</span>
              <span className="text-white/60">{l[1]}</span>
              <span className="text-ember-soft">{l[2]}</span>
              <span className="text-[#7FB4FF]">{l[3]}</span>
            </span>
          ))}
        </div>
      );
    case "launch":
      return (
        <div className="absolute inset-0 grid place-items-center px-6" aria-hidden="true">
          <div className="flex w-full max-w-[19rem] items-center gap-2 rounded-full border border-line bg-paper-2 px-3 py-2.5">
            <span className="relative grid h-6 w-6 place-items-center rounded-full">
              <span className="scene-box lit-fade absolute inset-0 rounded-full bg-ok/15" />
              <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="11" width="14" height="10" rx="2" className="text-ok" stroke="#1F9D61" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#1F9D61" />
              </svg>
            </span>
            <span className="flex-1 truncate text-sm font-semibold text-ink">yourbusiness.in</span>
            <span className="scene-box lit-hide rounded-full bg-ok px-2.5 py-0.5 text-xs font-bold text-white" style={d(300)}>
              Live
            </span>
          </div>
        </div>
      );
    case "grow":
      return (
        <svg viewBox="0 0 400 176" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[44, 88, 132].map((y) => (
            <line key={y} x1="24" x2="376" y1={y} y2={y} stroke="#E6E8EE" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              className="scene-box lit-scale"
              x={44 + i * 70}
              y={150 - (30 + i * 22)}
              width="34"
              height={30 + i * 22}
              rx="6"
              fill={i === 4 ? "#F2541B" : "#E9EDF5"}
              style={{ transformBox: "fill-box", ...d(i * 120) }}
            />
          ))}
        </svg>
      );
  }
}
