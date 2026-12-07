"use client";

import React, { useEffect, useState } from "react";

/*
 * A word that types itself, deletes and types the next one.
 * The first word is in the HTML (search engines and no-JS visitors read it).
 * Every word sits invisibly in the same grid cell, so the box is as wide as the longest word
 * and the text around it never moves. Reduced motion: the first word stays.
 */
export function Typer({ words, className = "", startAfter = 2400 }: { words: string[]; className?: string; startAfter?: number }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let i = 0;
    let pos = words[0].length;
    let deleting = true;
    let t = 0;
    const tick = () => {
      const w = words[i];
      if (deleting) {
        if (pos > 0) {
          pos--;
          setText(w.slice(0, pos));
          t = window.setTimeout(tick, 38);
        } else {
          deleting = false;
          i = (i + 1) % words.length;
          t = window.setTimeout(tick, 260);
        }
      } else if (pos < words[i].length) {
        pos++;
        setText(words[i].slice(0, pos));
        t = window.setTimeout(tick, 75);
      } else {
        deleting = true;
        t = window.setTimeout(tick, 2000);
      }
    };
    // Let the opening intro finish before the first word starts changing.
    const introExtra = document.documentElement.classList.contains("intro") ? 2600 : 0;
    t = window.setTimeout(tick, startAfter + introExtra);
    return () => window.clearTimeout(t);
  }, [words, startAfter]);

  return (
    <span className={`typer ${className}`}>
      {words.map((w) => (
        <span key={w} className="typer-ghost" aria-hidden="true">
          {w}
          <span className="typer-caret" />
        </span>
      ))}
      <span>
        {text}
        <span className="typer-caret" aria-hidden="true" />
      </span>
    </span>
  );
}
