"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * The spark: the orange dot of the logo travels down the homepage.
 *
 * - Stations are elements marked [data-spark] (in document order). The path is a chain of
 *   vertical S-curves through their centres, ending at the footer wordmark dot [data-spark-final].
 * - The spark always sits where the path crosses the middle of the viewport, so it moves with
 *   the reader. Over the last screen it eases into the footer dot and "lands".
 * - On phones every station is moved onto a rail 14px from the left edge.
 * - On load the spark pops out of the nav logo dot and drops into the hero.
 * - Reduced motion: nothing is rendered; the footer dot is simply ember.
 */
type Pt = { x: number; y: number };

export function SparkJourney() {
  const layerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const doneSvgRef = useRef<SVGSVGElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const clipInnerRef = useRef<HTMLDivElement>(null);
  const aheadRef = useRef<SVGGElement>(null);
  const doneRef = useRef<SVGGElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = layerRef.current!;
    const svg = svgRef.current!;
    const doneSvg = doneSvgRef.current!;
    const clip = clipRef.current!;
    const clipInner = clipInnerRef.current!;
    let pageH = 0;
    const ahead = aheadRef.current!;
    const done = doneRef.current!;
    const spark = sparkRef.current!;
    const root = document.documentElement;
    root.classList.add("spark-on");

    let ys: number[] = [];
    let xs: number[] = [];
    let ls: number[] = [];
    let first: Pt = { x: 0, y: 0 };
    let last: Pt = { x: 0, y: 0 };
    let raf = 0;
    let intro = 0; // 0..1 while popping out of the logo
    let origin: Pt | null = null;
    let lamps: { y: number; el: HTMLElement }[] = [];
    const lite = (el: HTMLElement) => {
      if (el.classList.contains("is-lit")) return;
      el.classList.add("is-lit");
      el.dispatchEvent(new CustomEvent("ignite"));
    };

    const centre = (el: Element): Pt => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + window.scrollY + r.height / 2 };
    };
    // Layout position, ignoring transforms, so scroll-driven motion (the receipt) does not bend the path.
    const station = (el: HTMLElement): Pt => {
      let x = el.offsetWidth / 2;
      let y = el.offsetHeight / 2;
      let e: HTMLElement | null = el;
      while (e) {
        x += e.offsetLeft;
        y += e.offsetTop;
        e = e.offsetParent as HTMLElement | null;
      }
      return { x, y };
    };

    const build = () => {
      const mobile = window.innerWidth < 768;
      const w = document.documentElement.clientWidth;
      const h = document.documentElement.scrollHeight;
      layer.style.height = `${h}px`;
      clip.style.height = `${h}px`;
      pageH = h;
      for (const s of [svg, doneSvg]) {
        s.setAttribute("viewBox", `0 0 ${w} ${h}`);
        s.setAttribute("width", String(w));
        s.setAttribute("height", String(h));
      }

      const pts: Pt[] = [];
      lamps = [];
      document.querySelectorAll<HTMLElement>("[data-spark]").forEach((el) => {
        if (!el.getClientRects().length) return; // hidden at this size
        if (el.dataset.spark === "desktop" && mobile) return;
        const p = station(el);
        pts.push({ x: mobile ? 14 : p.x, y: p.y });
        const lamp = el.closest<HTMLElement>(".ignitable");
        if (lamp) lamps.push({ y: p.y, el: lamp });
      });
      const fin = document.querySelector<HTMLElement>("[data-spark-final]");
      if (fin) pts.push(station(fin));
      pts.sort((a, b) => a.y - b.y);
      const clean: Pt[] = [];
      for (const p of pts) if (!clean.length || p.y > clean[clean.length - 1].y + 6) clean.push(p);
      if (clean.length < 2) return;

      // One short path per curve instead of one page-tall path: the browser then only redraws
      // the pieces inside each screen tile it paints, which keeps phone scrolling smooth.
      const ns = "http://www.w3.org/2000/svg";
      const aheadPaths: SVGPathElement[] = [];
      const donePaths: SVGPathElement[] = [];
      for (let i = 1; i < clean.length; i++) {
        const a = clean[i - 1];
        const b = clean[i];
        const k = (b.y - a.y) * 0.5;
        const d = `M${a.x},${a.y} C${a.x},${a.y + k} ${b.x},${b.y - k} ${b.x},${b.y}`;
        for (const list of [aheadPaths, donePaths]) {
          const path = document.createElementNS(ns, "path");
          path.setAttribute("d", d);
          list.push(path);
        }
      }
      ahead.replaceChildren(...aheadPaths);
      done.replaceChildren(...donePaths);

      // Sample the curves in plain maths (no SVG measuring), which keeps a rebuild to ~1ms.
      ys = [clean[0].y];
      xs = [clean[0].x];
      ls = [0];
      let len = 0;
      for (let i = 1; i < clean.length; i++) {
        const a = clean[i - 1];
        const b = clean[i];
        const k = (b.y - a.y) * 0.5;
        const n = Math.max(8, Math.ceil((b.y - a.y) / 10));
        let px = a.x;
        let py = a.y;
        for (let j = 1; j <= n; j++) {
          const t = j / n;
          const u = 1 - t;
          // x: a.x, a.x, b.x, b.x  /  y: a.y, a.y + k, b.y - k, b.y
          const x = (u * u * u + 3 * u * u * t) * a.x + (3 * u * t * t + t * t * t) * b.x;
          const y = u * u * u * a.y + 3 * u * u * t * (a.y + k) + 3 * u * t * t * (b.y - k) + t * t * t * b.y;
          len += Math.hypot(x - px, y - py);
          xs.push(x);
          ys.push(Math.max(y, ys[ys.length - 1]));
          ls.push(len);
          px = x;
          py = y;
        }
      }
      first = clean[0];
      last = clean[clean.length - 1];
      update();
    };

    const lookup = (y: number) => {
      let lo = 0;
      let hi = ys.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] < y) lo = mid + 1;
        else hi = mid;
      }
      const i = Math.max(1, lo);
      const span = ys[i] - ys[i - 1] || 1;
      const t = Math.min(1, Math.max(0, (y - ys[i - 1]) / span));
      return { x: xs[i - 1] + (xs[i] - xs[i - 1]) * t, l: ls[i - 1] + (ls[i] - ls[i - 1]) * t };
    };

    const update = () => {
      raf = 0;
      if (!ys.length) return;
      const vh = window.innerHeight;
      const s = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      let target = s + vh * 0.5;
      const rampStart = max - vh * 0.7;
      if (s > rampStart) {
        const t = Math.min(1, (s - rampStart) / (vh * 0.7));
        const e = t * t * (3 - 2 * t);
        target = target + (last.y - target) * e;
      }
      target = Math.min(last.y, Math.max(first.y, target));
      const { x } = lookup(target);
      if (intro >= 1) for (const lamp of lamps) if (lamp.y <= target + 2) lite(lamp.el);
      // Reveal the travelled part of the path down to the spark. Two opposite translations on
      // GPU layers clip it without repainting the page-tall SVG on every scroll frame.
      clip.style.transform = `translate3d(0, ${target - pageH}px, 0)`;
      clipInner.style.transform = `translate3d(0, ${pageH - target}px, 0)`;

      let px = x;
      let py = target;
      if (intro < 1 && origin) {
        const e = gsap.parseEase("power2.inOut")(intro);
        px = origin.x + (x - origin.x) * e;
        py = origin.y + (target - origin.y) * e - Math.sin(Math.PI * intro) * 60;
      }
      spark.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      const landed = target >= last.y - 2;
      root.classList.toggle("spark-landed", landed);
      spark.style.opacity = landed ? "0" : "1";
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Pop out of the nav logo, then fall into the hero.
    const originEl = document.querySelector("[data-spark-origin]");
    if (originEl && window.scrollY < 50) {
      origin = centre(originEl);
      const o = { t: 0 };
      gsap.fromTo(originEl, { scale: 1 }, { scale: 1.6, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.out", delay: 0.35 });
      gsap.to(o, {
        t: 1,
        duration: 1.1,
        delay: 0.45,
        ease: "none",
        onUpdate: () => {
          intro = o.t;
          queue();
        },
      });
    } else {
      intro = 1;
    }

    // Rebuild at most every 200ms while the layout settles (fonts, images), and only if it changed.
    let timer = 0;
    let lastSize = "";
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const size = `${document.documentElement.clientWidth}x${document.documentElement.scrollHeight}`;
        if (size === lastSize) return;
        lastSize = size;
        build();
      }, 200);
    };

    build();
    lastSize = `${document.documentElement.clientWidth}x${document.documentElement.scrollHeight}`;
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", schedule);
    ScrollTrigger.addEventListener("refresh", schedule);
    const late = window.setTimeout(() => {
      lastSize = "";
      schedule();
    }, 1500);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
      window.clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", schedule);
      ScrollTrigger.removeEventListener("refresh", schedule);
      root.classList.remove("spark-on", "spark-landed");
    };
  }, []);

  return (
    <>
      <div ref={layerRef} className="spark-layer" aria-hidden="true">
        <svg ref={svgRef} className="absolute left-0 top-0 overflow-visible" fill="none">
          <g ref={aheadRef} stroke="rgb(16 32 74 / 0.2)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="0.1 9" />
        </svg>
        <div ref={clipRef} className="absolute left-0 top-0 w-full overflow-hidden will-change-transform">
          <div ref={clipInnerRef} className="will-change-transform">
            <svg ref={doneSvgRef} className="block overflow-visible" fill="none">
              <g ref={doneRef} stroke="#F2541B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
      <div ref={sparkRef} className="spark" style={{ opacity: 0 }} aria-hidden="true">
        <span className="spark-ring" />
        <span className="spark-core" />
      </div>
    </>
  );
}
