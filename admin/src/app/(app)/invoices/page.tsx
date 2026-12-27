"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus, Printer, Wallet } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Empty, Stat } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDate, inr } from "@/lib/format";
import { displayStatus } from "@/lib/docs";

const KIND: Record<string, string> = { invoice: "Invoice", proforma: "Proforma", credit_note: "Credit note" };

export default function InvoicesPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    supabase.from("invoices").select("*, client:clients(name, company)").order("issue_date", { ascending: false }).order("number", { ascending: false })
      .then(({ data }) => setRows(data ?? []));
  }, []);

  const shown = (rows ?? []).filter((r) =>
    (!status || displayStatus(r) === status) && (!kind || r.kind === kind) &&
    (!q || `${r.number} ${r.client?.name} ${r.client?.company}`.toLowerCase().includes(q.toLowerCase())));
  const real = (rows ?? []).filter((r) => r.kind === "invoice" && r.status !== "cancelled" && r.status !== "draft");
  const due = real.reduce((s, r) => s + Number(r.total) - Number(r.amount_paid), 0);
  const overdue = real.filter((r) => displayStatus(r) === "overdue");

  return (
    <AdminOnly>
      <Shell title="Invoices" actions={<Link className="btn btn-primary" href="/invoices/edit/"><Plus size={16} /> New invoice</Link>}>
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Outstanding" value={inr(due)} />
          <Stat label="Overdue" value={inr(overdue.reduce((s, r) => s + Number(r.total) - Number(r.amount_paid), 0))} hint={`${overdue.length} invoice(s)`} tone={overdue.length ? "bad" : undefined} />
          <Stat label="Invoiced (all time)" value={inr(real.reduce((s, r) => s + Number(r.total), 0))} />
        </div>
        <div className="mb-4 flex flex-wrap gap-3">
          <input className="input max-w-xs" placeholder="Search number or client" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
          <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
            <option value="">All statuses</option>
            {["draft", "sent", "partial", "overdue", "paid", "cancelled"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className="input w-auto" value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Type">
            <option value="">All types</option>
            {Object.entries(KIND).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          {!rows ? <p className="p-6 text-muted">Loading…</p> : shown.length === 0 ? <Empty text="No invoices yet." /> : (
            <table className="table">
              <thead><tr><th>Number</th><th>Client</th><th>Date</th><th>Due</th><th>Status</th><th className="text-right">Total</th><th className="text-right">Paid</th><th className="text-right">Due</th><th /></tr></thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id}>
                    <td><Link className="link font-mono text-xs" href={`/invoices/view/?id=${r.id}`}>{r.number}</Link>{r.kind !== "invoice" && <p className="text-xs text-muted">{KIND[r.kind]}</p>}</td>
                    <td className="font-medium text-ink">{r.client?.company || r.client?.name}</td>
                    <td>{fmtDate(r.issue_date)}</td>
                    <td>{fmtDate(r.due_date)}</td>
                    <td><Badge value={displayStatus(r)} /></td>
                    <td className="text-right tabular-nums">{inr(r.total)}</td>
                    <td className="text-right tabular-nums text-ok">{r.kind === "invoice" && Number(r.amount_paid) > 0 ? inr(r.amount_paid) : "—"}</td>
                    <td className={`text-right tabular-nums ${r.kind === "invoice" && Number(r.total) - Number(r.amount_paid) > 0.5 ? "font-semibold text-ink" : "text-muted"}`}>
                      {r.kind !== "invoice" ? "—" : Number(r.total) - Number(r.amount_paid) > 0.5 ? inr(Number(r.total) - Number(r.amount_paid)) : "Paid"}
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        {r.kind === "invoice" && r.status !== "cancelled" && Number(r.total) - Number(r.amount_paid) > 0.5 && (
                          <Link className="btn btn-sm" href={`/payments/?invoice=${r.id}`} title="Record payment"><Wallet size={14} /> Pay</Link>
                        )}
                        <Link className="icon-btn" href={`/print/invoice/?id=${r.id}`} target="_blank" aria-label="Print"><Printer size={16} /></Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Shell>
    </AdminOnly>
  );
}
