"use client";

import React, { useEffect, useRef } from "react";

/*
 * Opening frame, as in the reference film:
 * 1. the brand mark (white I, ember dot) appears alone on dark;
 * 2. once the page is ready, the mark fades and there is a beat of empty dark;
 * 3. the dark is wiped away in rounded steps, from the bottom-left corner to the top-right,
 *    and the hero animates in underneath.
 *
 * The wipe is stepped frame by frame: each diagonal only disappears on a frame the browser
 * actually draws, so a busy moment pauses the wipe instead of skipping it.
 * Runs once per visit (sessionStorage; add ?intro to the address to replay) and never with
 * reduced motion. A CSS fallback lifts the veil after a few seconds if scripts never run.
 */
const DECIDE = `try{var d=document.documentElement;if((!sessionStorage.getItem('ig-intro')||/[?&]intro/.test(location.search))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro');sessionStorage.setItem('ig-intro','1')}}catch(e){}`;

const COLS = 6;
const ROWS = 4;
const STEPS = COLS + ROWS - 1;

export function Intro() {
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const veil = veilRef.current;
    if (!veil || !root.classList.contains("intro")) return;
    const logo = veil.querySelector<SVGElement>(".intro-logo")!;
    const tiles = Array.from(veil.querySelectorAll<HTMLElement>("i"));
    const shownAt = performance.now();
    let raf = 0;
    let timer = 0;
    let idle = 0;
    let cancelled = false;

    // Waits at least `ms`, counted only across frames that were actually drawn
    // (a long stall counts as one short frame, so nothing gets skipped).
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        let spent = 0;
        let last = 0;
        const tick = (now: number) => {
          if (last) spent += Math.min(now - last, 50);
          last = now;
          if (spent >= ms) resolve();
          else raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      });

    const run = async () => {
      await wait(Math.max(0, 550 - (performance.now() - shownAt)));
      if (cancelled) return;
      logo.style.transition = "opacity 320ms ease, transform 420ms cubic-bezier(0.65, 0, 0.35, 1)";
      logo.style.opacity = "0";
      logo.style.transform = "translate(-50%, -50%) scale(0.9)";
      await wait(380);
      if (cancelled) return;
      // Stop the CSS safety timer: from here the script lifts the veil itself.
      root.classList.add("intro-go");
      // Each diagonal shrinks away towards the top-right; the steps overlap so the wipe flows.
      for (let step = 0; step < STEPS; step++) {
        tiles.forEach((t) => {
          if (Number(t.dataset.t) === step) t.classList.add("is-off");
        });
        await wait(55);
        if (cancelled) return;
      }
      await wait(480);
      if (cancelled) return;
      veil.style.visibility = "hidden";
      timer = window.setTimeout(() => root.classList.remove("intro", "intro-go"), 1800);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) idle = w.requestIdleCallback(() => void run(), { timeout: 1500 });
    else idle = window.setTimeout(() => void run(), 60);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.clearTimeout(idle);
      w.cancelIdleCallback?.(idle);
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
      <div ref={veilRef} className="intro-veil" aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, k) => {
          const col = k % COLS;
          const row = Math.floor(k / COLS);
          // Diagonal order from the bottom-left corner
          const step = col + (ROWS - 1 - row);
          return <i key={k} data-t={step} style={{ "--c": col, "--r": row } as React.CSSProperties} />;
        })}
        <svg className="intro-logo" viewBox="0 0 40 52" width="40" height="52">
          <rect x="6" y="2" width="7" height="44" rx="2" fill="#fff" />
          <circle cx="29" cy="40" r="7" fill="#F2541B" />
        </svg>
      </div>
    </>
  );
}
