"use client";

import React, { useEffect } from "react";

/*
 * Opening frame, as in the reference film:
 * 1. the brand mark (white I, ember dot) appears alone on dark, holds, then fades;
 * 2. a beat of empty dark;
 * 3. the dark is wiped away in rounded steps, from the bottom-left corner to the top-right.
 * Runs once per visit (sessionStorage) and never with reduced motion. An inline script decides
 * before first paint, so returning visitors never see a flash. The page underneath is fully
 * loaded and usable the whole time (the veil ignores the pointer).
 */
// Add ?intro to the address to see it again in the same tab.
const DECIDE = `try{var d=document.documentElement;if((!sessionStorage.getItem('ig-intro')||/[?&]intro/.test(location.search))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro');sessionStorage.setItem('ig-intro','1')}}catch(e){}`;

const COLS = 6;
const ROWS = 4;

export function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    const t = window.setTimeout(() => root.classList.remove("intro"), 2600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
      <div className="intro-veil" aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, k) => {
          const col = k % COLS;
          const row = Math.floor(k / COLS);
          // Diagonal order from the bottom-left corner
          const step = col + (ROWS - 1 - row);
          return (
            <i
              key={k}
              style={
                {
                  "--c": col,
                  "--r": row,
                  "--t": step,
                } as React.CSSProperties
              }
            />
          );
        })}
        <svg className="intro-logo" viewBox="0 0 40 52" width="40" height="52">
          <rect x="6" y="2" width="7" height="44" rx="2" fill="#fff" />
          <circle cx="29" cy="40" r="7" fill="#F2541B" />
        </svg>
      </div>
    </>
  );
}
