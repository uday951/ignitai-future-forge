"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Site-wide motion setup:
 * - Native browser scrolling. (Lenis smooth scrolling was removed: it made scrolling trail
 *   behind the wheel and ran work on every frame, which felt laggy, especially on phones.)
 * - [data-reveal] elements fade up as they enter the viewport.
 * - .ignitable elements light up (class is-lit + an "ignite" event) when they reach the middle
 *   of the screen. On the homepage the spark lights its own stations instead.
 *
 * Both are wired with IntersectionObservers plus a MutationObserver, so content that arrives
 * after a client-side navigation (or after the loading screen) is always picked up.
 */
/* Kept so older callers compile; there is no smooth-scroll instance any more. */
export const getLenis = (): { scrollTo: (y: number | HTMLElement, o?: unknown) => void; stop: () => void; start: () => void } | null => null;

const lite = (el: HTMLElement) => {
  if (el.classList.contains("is-lit")) return;
  el.classList.add("is-lit");
  el.dispatchEvent(new CustomEvent("ignite"));
};

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    (window as unknown as { __motionReady?: boolean }).__motionReady = true;
    gsap.ticker.lagSmoothing(500, 33);
  }, []);

  // Reveals and ignitables, for whatever content is on the page now or arrives later.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealIO = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = el.dataset.delay ? `${el.dataset.delay}ms` : `${Math.min(n++, 6) * 60}ms`;
          el.classList.add("is-in");
          revealIO.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Ignitables waiting to light. Checked on scroll: one lights once its top passes 54% of the
    // screen, even if a fast scroll jumps right past it.
    let pending: HTMLElement[] = [];
    let checkQueued = 0;
    const check = () => {
      checkQueued = 0;
      const line = window.innerHeight * 0.54;
      pending = pending.filter((el) => {
        if (!el.isConnected) return false;
        if (el.getBoundingClientRect().top < line) {
          lite(el);
          return false;
        }
        return true;
      });
    };
    const onScroll = () => {
      if (pending.length && !checkQueued) checkQueued = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const wire = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-wired])").forEach((el) => {
        el.dataset.wired = "";
        if (reduced) el.classList.add("is-in");
        else revealIO.observe(el);
      });
      // The spark lights its own stations on the homepage.
      const sparkOn = document.documentElement.classList.contains("spark-on");
      document.querySelectorAll<HTMLElement>(".ignitable:not([data-wired])").forEach((el) => {
        if (sparkOn && el.querySelector("[data-spark]")) return;
        el.dataset.wired = "";
        if (reduced) lite(el);
        else pending.push(el);
      });
      check();
    };

    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => {
        queued = 0;
        wire();
      });
    });

    wire();
    mo.observe(document.body, { childList: true, subtree: true });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(refresh);
      cancelAnimationFrame(queued);
      mo.disconnect();
      revealIO.disconnect();
      cancelAnimationFrame(checkQueued);
      window.removeEventListener("scroll", onScroll);
      // Let the next page wire its own elements (old ones are gone or re-wired).
      document.querySelectorAll<HTMLElement>("[data-wired]").forEach((el) => delete el.dataset.wired);
    };
  }, [pathname]);

  return null;
}
