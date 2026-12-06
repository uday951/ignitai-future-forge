"use client";

import { useEffect, useState, type RefObject } from "react";

/* True once the element is within `margin` of the viewport (stays true). Used to preload images. */
export function useNear(ref: RefObject<Element>, margin = "800px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}

/*
 * Lazy carousel images: render a slide's image only once it has been shown, instead of stacking
 * every full-page screenshot at once. When the carousel is near the viewport the next slide's
 * image is fetched in the background, so switching still feels instant.
 */
export function useShown(idx: number, near: boolean, nextSrcs: (i: number) => string[], count: number) {
  const [shown, setShown] = useState<number[]>([idx]);
  useEffect(() => {
    setShown((s) => (s.includes(idx) ? s : [...s, idx]));
  }, [idx]);
  useEffect(() => {
    if (!near) return;
    const warm = () => nextSrcs((idx + 1) % count).forEach((src) => (new window.Image().src = src));
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm);
    else window.setTimeout(warm, 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, idx, count]);
  return (i: number) => shown.includes(i);
}
