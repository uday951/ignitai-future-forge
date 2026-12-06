"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/* Small copy-to-clipboard button that says "Copied" for a moment. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {
          /* clipboard blocked: the visible text can still be selected */
        }
      }}
      className="hit inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold opacity-70 transition-opacity hover:opacity-100"
      aria-label={done ? `${label} copied` : `Copy ${label}`}
    >
      {done ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{done ? "Copied" : "Copy"}</span>
    </button>
  );
}
