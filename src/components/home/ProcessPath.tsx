"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code, PenTool, Rocket, Route, Search, TrendingUp } from "lucide-react";
import { buildTrack } from "@/data/process";
import { SplitHeader } from "./SplitHeader";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { discover: Search, plan: Route, design: PenTool, build: Code, launch: Rocket, grow: TrendingUp } as const;

type Pt = { x: number; y: number };

/* Catmull-Rom through the points, written as cubic Béziers: smooth curves, no corners. */
function smooth(pts: Pt[]) {
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/*
 * The process on a dark band. One ember line draws itself as you scroll: it threads between the
 * six steps (down the centre on desktop, down the left on phones), makes two loops on the way,
 * lights each step as it reaches it, then runs out of the band into the next section.
 * The path is rebuilt from the real positions of the step icons, so it fits every screen size.
 * Reduced motion: the line is drawn in full and every step is lit.
 */
export function ProcessPath() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const svg = svgRef.current!;
    const glow = glowRef.current!;
    const core = coreRef.current!;
    const head = headRef.current!;
    const section = wrap.closest("section")!;
    const steps = Array.from(wrap.querySelectorAll<HTMLElement>(".proc-step"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let total = 1;
    let stops: number[] = [];
    let tail = 0;
    let progress = reduced ? 1 : 0;

    const build = () => {
      const box = wrap.getBoundingClientRect();
      const w = box.width;
      const desktop = window.innerWidth >= 768;
      const nodes = steps.map((li) => {
        const r = li.querySelector(".proc-node")!.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      const sectionBottom = section.getBoundingClientRect().bottom - box.top;
      tail = desktop ? 64 : 48;
      const endY = sectionBottom + tail;

      const pts: Pt[] = [];
      const cx = desktop ? w / 2 : nodes[0].x;
      pts.push({ x: cx, y: -70 });
      nodes.forEach((n, i) => {
        pts.push(n);
        const next = nodes[i + 1];
        if (!next) return;
        const my = (n.y + next.y) / 2;
        if (desktop && (i === 0 || i === 3)) {
          // A round loop between the columns: the line runs on, circles back over itself, carries on
          const r = Math.min(34, Math.abs(next.x - n.x) / 5);
          const dir = next.x > n.x ? 1 : -1;
          for (let k = 0; k <= 8; k++) {
            const a = (Math.PI * 2 * k) / 8;
            const t = 0.3 + (0.4 * k) / 8;
            pts.push({
              x: n.x + (next.x - n.x) * t + dir * r * Math.sin(a),
              y: n.y + (next.y - n.y) * t - r * (1 - Math.cos(a)),
            });
          }
        } else if (!desktop) {
          pts.push({ x: n.x + (i % 2 ? -14 : 14), y: my });
        }
      });
      const last = nodes[nodes.length - 1];
      pts.push({ x: desktop ? (last.x + cx) / 2 : last.x + 12, y: (last.y + endY) / 2 });
      pts.push({ x: desktop ? cx : last.x, y: endY });

      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(Math.max(endY, 1)));
      const d = smooth(pts);
      glow.setAttribute("d", d);
      core.setAttribute("d", d);
      total = core.getTotalLength();

      // Where along the line each step sits
      stops = nodes.map((n) => {
        let best = 0;
        let bestD = Infinity;
        for (let s = 0; s <= 600; s++) {
          const L = (s / 600) * total;
          const p = core.getPointAtLength(L);
          const dd = (p.x - n.x) ** 2 + (p.y - n.y) ** 2;
          if (dd < bestD) {
            bestD = dd;
            best = L;
          }
        }
        return best;
      });
      draw();
    };

    const draw = () => {
      const len = progress * total;
      const dash = `${len} ${total + 10}`;
      core.style.strokeDasharray = dash;
      glow.style.strokeDasharray = dash;
      const p = core.getPointAtLength(Math.max(0.01, len));
      head.setAttribute("cx", String(p.x));
      head.setAttribute("cy", String(p.y));
      head.style.opacity = progress > 0.002 ? "1" : "0";
      steps.forEach((li, i) => li.classList.toggle("is-lit", len >= stops[i] - 4));
    };

    build();

    let st: ScrollTrigger | null = null;
    if (!reduced) {
      st = ScrollTrigger.create({
        trigger: wrap,
        start: "top 72%",
        end: () => `bottom+=${section.getBoundingClientRect().bottom - wrap.getBoundingClientRect().bottom + tail} 72%`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress = self.progress;
          draw();
        },
      });
    }

    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        build();
        st?.refresh();
      });
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      st?.kill();
    };
  }, []);

  return (
    <section aria-labelledby="process-heading" className="on-dark section relative z-[1] bg-ink-deep" data-section="Process" id="process">
      <div className="wrap">
        <SplitHeader
          id="process-heading"
          eyebrow="Our process"
          lines={["From Idea to Launch,", "*Step by Step.*"]}
          sub="The same clear road for every project, so you always know what happens next."
          link={{ href: "/process", label: "How we work" }}
        />

        <div ref={wrapRef} className="relative mt-24 md:mt-32">
          <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width="0" height="0">
            <path ref={glowRef} fill="none" stroke="#F2541B" strokeOpacity="0.22" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <path ref={coreRef} fill="none" stroke="#FF7A45" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle ref={headRef} r="7" fill="#fff" stroke="#F2541B" strokeWidth="3" style={{ opacity: 0 }} />
          </svg>

          <ol className="relative grid gap-y-16 md:grid-cols-2 md:gap-x-48 md:gap-y-0">
            {buildTrack.map((s, i) => {
              const Icon = ICONS[s.key];
              const left = i % 2 === 0;
              return (
                <li
                  key={s.key}
                  className={`proc-step flex items-start gap-5 md:min-h-[12.5rem] ${left ? "md:col-start-1 md:flex-row-reverse md:text-right" : "md:col-start-2"}`}
                  style={{ gridRow: `${i + 1}` }}
                >
                  <span className="proc-node relative z-[1] grid h-14 w-14 flex-none place-items-center rounded-full border border-white/20 bg-ink-deep text-white/70">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="proc-copy pt-1">
                    <p className="font-mono text-sm text-ember-soft">0{i + 1}</p>
                    <h3 className="t-h3 mt-1">{s.name}</h3>
                    <p className={`t-small mt-2 max-w-[22rem] ${left ? "md:ml-auto" : ""}`}>{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
