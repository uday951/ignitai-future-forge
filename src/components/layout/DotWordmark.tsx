"use client";

import React, { useRef } from "react";

/*
 * The footer outro: a giant dotted IGNIVANCE. Under the cursor the dots light up ember.
 * Touch screens and reduced motion simply see the quiet dotted word.
 */
export function DotWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  };
  const leave = () => {
    ref.current?.style.setProperty("--mx", "-999px");
  };

  const word = "IGNIVANCE";
  const cls = "block whitespace-nowrap text-center font-sans text-[clamp(3.4rem,15.5vw,15rem)] font-bold leading-[0.9] tracking-[0.01em]";
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="relative select-none" aria-hidden="true">
      <span className={`dot-word ${cls}`}>{word}</span>
      <span className={`dot-word-hot dot-word ${cls}`}>{word}</span>
    </div>
  );
}
