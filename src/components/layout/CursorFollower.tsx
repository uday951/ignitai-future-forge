"use client";

import { useEffect, useRef } from "react";

/*
 * A ring that follows the native cursor (which stays visible). Over links and buttons it shrinks
 * into an ember dot; over [data-cursor="View"] or "Drag" it grows and shows the word.
 * Only for fine pointers, never with reduced motion.
 */
export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const label = ring.querySelector("span")!;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;

    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      ring.classList.add("is-visible");
      if (!raf) raf = requestAnimationFrame(loop);

      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const link = target?.closest("a, button, [role='tab'], label, select, summary");
      const dark = target?.closest(".on-dark");
      if (labelled) {
        label.textContent = labelled.dataset.cursor || "";
        ring.className = "cursor-ring is-visible is-label";
      } else if (link) {
        ring.className = "cursor-ring is-visible is-link";
      } else {
        ring.className = `cursor-ring is-visible${dark ? " on-dark-area" : ""}`;
      }
    };
    const onLeave = () => ring.classList.remove("is-visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-ring" aria-hidden="true">
      <span />
    </div>
  );
}
