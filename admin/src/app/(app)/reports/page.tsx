"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Stat } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fyStart, inr } from "@/lib/format";

function fyOptions() {
  const start = Number(fyStart().slice(0, 4));
  return [start, start - 1, start - 2].map((y) => ({ value: `${y}-04-01`, label: `FY ${y}-${String((y + 1) % 100).padStart(2, "0")}` }));
}

function csv(name: string, rows: any[]) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const body = [keys.join(","), ...rows.map((r) => keys.map((k) => esc(r[k])).join(","))].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/csv" }));
  a.download = name;
  a.click();
}

export default function ReportsPage() {
  const [fy, setFy] = useState(fyStart());
  const [d, setD] = useState<any>(null);

  useEffect(() => {
    const end = `${Number(fy.slice(0, 4)) + 1}-03-31`;
    (async () => {
      const [inv, pay, exp] = await Promise.all([
        supabase.from("invoices").select("number, kind, issue_date, status, tax_mode, subtotal, cgst, sgst, igst, total, amount_paid, client:clients(name, company, gstin, state_code)").gte("issue_date", fy).lte("issue_date", end).neq("status", "cancelled").neq("status", "draft").order("issue_date"),
        supabase.from("payments").select("receipt_number, paid_on, amount, tds, method, reference, invoice:invoices(number)").gte("paid_on", fy).lte("paid_on", end).order("paid_on"),
        supabase.from("expenses").select("spent_on, category, vendor, description, amount, gst_amount").gte("spent_on", fy).lte("spent_on", end).order("spent_on"),
      ]);
      const invoices = (inv.data ?? []).filter((i: any) => i.kind !== "proforma");
      const sign = (i: any) => (i.kind === "credit_note" ? -1 : 1);
      const months: Record<string, { sales: number; received: number; spent: number }> = {};
      const key = (s: string) => s.slice(0, 7);
      for (const i of invoices) (months[key(i.issue_date)] ??= { sales: 0, received: 0, spent: 0 }).sales += sign(i) * Number(i.subtotal);
      for (const p of pay.data ?? []) (months[key(p.paid_on)] ??= { sales: 0, received: 0, spent: 0 }).received += Number(p.amount) + Number(p.tds);
      for (const e of exp.data ?? []) (months[key(e.spent_on)] ??= { sales: 0, received: 0, spent: 0 }).spent += Number(e.amount);
      const byClient: Record<string, number> = {};
      for (const i of invoices) { const n = (i.client as any)?.company || (i.client as any)?.name || "—"; byClient[n] = (byClient[n] ?? 0) + sign(i) * Number(i.total); }
      const byCat: Record<string, number> = {};
      for (const e of exp.data ?? []) byCat[e.category] = (byCat[e.category] ?? 0) + Number(e.amount);
      setD({
        invoices, payments: pay.data ?? [], expenses: exp.data ?? [], months, byClient, byCat,
        sales: invoices.reduce((s: number, i: any) => s + sign(i) * Number(i.subtotal), 0),
        gst: invoices.reduce((s: any, i: any) => ({ cgst: s.cgst + sign(i) * Number(i.cgst), sgst: s.sgst + sign(i) * Number(i.sgst), igst: s.igst + sign(i) * Number(i.igst) }), { cgst: 0, sgst: 0, igst: 0 } as any),
        received: (pay.data ?? []).reduce((s: number, p: any) => s + Number(p.amount) + Number(p.tds), 0),
        tds: (pay.data ?? []).reduce((s: number, p: any) => s + Number(p.tds), 0),
        spent: (exp.data ?? []).reduce((s: number, e: any) => s + Number(e.amount), 0),
        itc: (exp.data ?? []).reduce((s: number, e: any) => s + Number(e.gst_amount), 0),
      });
    })();
  }, [fy]);

  return (
    <AdminOnly>
      <Shell
        title="Reports"
        actions={<select className="input w-auto" value={fy} onChange={(e) => setFy(e.target.value)} aria-label="Financial year">{fyOptions().map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>}
      >
        {!d ? <p className="text-muted">Loading…</p> : (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Stat label="Sales (before GST)" value={inr(d.sales)} hint="Invoices minus credit notes" />
              <Stat label="Received" value={inr(d.received)} hint={`TDS deducted by clients: ${inr(d.tds)}`} />
              <Stat label="Expenses" value={inr(d.spent)} hint={`GST paid on bills: ${inr(d.itc)}`} />
              <Stat label="Profit (received − spent)" value={inr(d.received - d.spent)} tone={d.received - d.spent < 0 ? "bad" : "ok"} />
            </div>
            <div className="grid gap-6 xl:grid-cols-3">
              <Card title="Month by month" className="xl:col-span-2">
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead><tr><th>Month</th><th className="text-right">Sales</th><th className="text-right">Received</th><th className="text-right">Spent</th><th className="text-right">Net</th></tr></thead>
                    <tbody>
                      {Object.keys(d.months).sort().map((m) => {
                        const r = d.months[m];
                        return (
                          <tr key={m}>
                            <td>{new Date(m + "-01T00:00:00").toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</td>
                            <td className="text-right tabular-nums">{inr(r.sales)}</td>
                            <td className="text-right tabular-nums">{inr(r.received)}</td>
                            <td className="text-right tabular-nums">{inr(r.spent)}</td>
                            <td className={`text-right tabular-nums ${r.received - r.spent < 0 ? "text-danger" : "text-ok"}`}>{inr(r.received - r.spent)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
              <Card title="GST collected (output tax)">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between"><dt>CGST</dt><dd className="tabular-nums">{inr(d.gst.cgst)}</dd></div>
                  <div className="flex justify-between"><dt>SGST</dt><dd className="tabular-nums">{inr(d.gst.sgst)}</dd></div>
                  <div className="flex justify-between"><dt>IGST</dt><dd className="tabular-nums">{inr(d.gst.igst)}</dd></div>
                  <div className="flex justify-between border-t border-line pt-2 font-semibold"><dt>Total</dt><dd className="tabular-nums">{inr(d.gst.cgst + d.gst.sgst + d.gst.igst)}</dd></div>
                </dl>
                <p className="mt-3 text-xs text-muted">A summary to share with your CA, not a GSTR filing.</p>
              </Card>
              <Card title="Top clients">
                <ul className="space-y-2 text-sm">
                  {Object.entries(d.byClient).sort((a: any, b: any) => b[1] - a[1]).slice(0, 8).map(([n, v]: any) => <li key={n} className="flex justify-between gap-3"><span className="truncate">{n}</span><span className="tabular-nums">{inr(v)}</span></li>)}
                </ul>
              </Card>
              <Card title="Spending by category">
                <ul className="space-y-2 text-sm">
                  {Object.entries(d.byCat).sort((a: any, b: any) => b[1] - a[1]).map(([n, v]: any) => <li key={n} className="flex justify-between"><span>{n}</span><span className="tabular-nums">{inr(v)}</span></li>)}
                </ul>
              </Card>
              <Card title="Export for your accountant">
                <div className="flex flex-col gap-2">
                  <button className="btn" onClick={() => csv(`sales-${fy}.csv`, d.invoices.map((i: any) => ({ number: i.number, kind: i.kind, date: i.issue_date, client: i.client?.company || i.client?.name, client_gstin: i.client?.gstin, state_code: i.client?.state_code, taxable: i.subtotal, cgst: i.cgst, sgst: i.sgst, igst: i.igst, total: i.total, paid: i.amount_paid, status: i.status })))}><Download size={16} /> Sales register (CSV)</button>
                  <button className="btn" onClick={() => csv(`receipts-${fy}.csv`, d.payments.map((p: any) => ({ receipt: p.receipt_number, date: p.paid_on, invoice: p.invoice?.number, amount: p.amount, tds: p.tds, method: p.method, reference: p.reference })))}><Download size={16} /> Payments received (CSV)</button>
                  <button className="btn" onClick={() => csv(`expenses-${fy}.csv`, d.expenses)}><Download size={16} /> Expenses (CSV)</button>
                </div>
              </Card>
            </div>
          </div>
        )}
      </Shell>
    </AdminOnly>
  );
}
