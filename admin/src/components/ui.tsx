"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cls } from "@/lib/format";

export function Field({ label, hint, required, className, children }: { label: string; hint?: string; required?: boolean; className?: string; children: ReactNode }) {
  return (
    <label className={cls("block", className)}>
      <span className="mb-1.5 block text-sm font-medium text-text">
        {label} {required && <span className="text-ember-strong">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

const TONE: Record<string, string> = {
  paid: "ok", won: "ok", accepted: "ok", done: "ok", completed: "ok", approved: "ok", present: "ok", active: "ok", wfh: "ok",
  sent: "info", talking: "info", doing: "info", review: "info", quoted: "info", planning: "info",
  partial: "warn", pending: "warn", new: "warn", on_hold: "warn", half_day: "warn", high: "warn", leave: "warn", draft: "muted",
  overdue: "bad", lost: "bad", rejected: "bad", cancelled: "bad", expired: "bad", absent: "bad", urgent: "bad", left: "bad",
};
const TONE_CLS: Record<string, string> = {
  ok: "bg-ok/10 text-ok",
  info: "bg-ink/10 text-ink",
  warn: "bg-warn/10 text-warn",
  bad: "bg-danger/10 text-danger",
  muted: "bg-paper-3 text-muted",
};

export function Badge({ value }: { value: string }) {
  const tone = TONE[value] ?? "muted";
  return <span className={cls("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", TONE_CLS[tone])}>{value.replace(/_/g, " ")}</span>;
}

export function Empty({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="p-10 text-center text-muted">
      <p>{text}</p>
      {children}
    </div>
  );
}

export function Card({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cls("rounded-card border border-line bg-white", className)}>
      {title && (
        <div className="flex items-center gap-3 border-b border-line px-5 py-3">
          <h2 className="font-semibold text-ink">{title}</h2>
          <div className="ml-auto">{action}</div>
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "bad" | "ok" }) {
  return (
    <div className="rounded-card border border-line bg-white p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className={cls("mt-1 text-2xl font-semibold tabular-nums", tone === "bad" ? "text-danger" : tone === "ok" ? "text-ok" : "text-ink")}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

/* Tiny toast system with no dependency. */
type T = { id: number; text: string; kind: "ok" | "error" };
let push: ((t: T) => void) | null = null;
export function toast(text: string, kind: "ok" | "error" = "ok") {
  push?.({ id: Date.now() + Math.random(), text, kind });
}
export function Toaster() {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    push = (t) => {
      setItems((s) => [...s, t]);
      setTimeout(() => setItems((s) => s.filter((x) => x.id !== t.id)), t.kind === "error" ? 6000 : 2800);
    };
    return () => { push = null; };
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col gap-2" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={cls("max-w-sm rounded-md px-4 py-3 text-sm text-white shadow-lift", t.kind === "error" ? "bg-danger" : "bg-ink")}>
          {t.text}
        </div>
      ))}
    </div>
  );
}
