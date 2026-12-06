"use client";

import { ArrowUp } from "lucide-react";
import { getLenis } from "./SmoothScroll";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white/85 hover:bg-white hover:text-ink"
    >
      Back to top <ArrowUp size={15} aria-hidden="true" />
    </button>
  );
}
