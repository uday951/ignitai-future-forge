import { today } from "./format";

/** Invoice status for display: sent or partly paid invoices past their due date show as overdue. */
export function displayStatus(i: { kind: string; status: string; due_date: string | null }) {
  if (i.kind === "invoice" && ["sent", "partial"].includes(i.status) && i.due_date && i.due_date < today()) return "overdue";
  return i.status;
}

/** Normalises an Indian phone number for wa.me links. */
export function waNumber(phone?: string | null) {
  const d = (phone ?? "").replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
}
