"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Moves its children sideways a little as the page scrolls (transform only).
 * `distance` is in percent of the content's own width; negative moves left.
 */
export function HeroStripDrift({ children, distance = -6, className = "" }: { children: React.ReactNode; distance?: number; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      inner.current,
      { xPercent: 0 },
      {
        xPercent: distance,
        ease: "none",
        scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: 0.4 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [distance]);

  return (
    <div ref={outer} className={`overflow-hidden ${className}`}>
      <div ref={inner} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
