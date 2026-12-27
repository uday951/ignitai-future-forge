"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Pencil, Plus, Printer, Receipt, Trash2 } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Empty, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDate, inr, today } from "@/lib/format";

const STATUSES = ["draft", "sent", "accepted", "rejected", "expired"];

export default function QuotesPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [status, setStatus] = useState("");

  async function load() {
    const { data } = await supabase.from("quotations").select("*, client:clients(name, company)").order("created_at", { ascending: false });
    setRows((data ?? []).map((q: any) => (q.status === "sent" && q.valid_until && q.valid_until < today() ? { ...q, status: "expired" } : q)));
  }
  useEffect(() => { load(); }, []);

  async function setQ(id: string, s: string) {
    const { error } = await supabase.from("quotations").update({ status: s }).eq("id", id);
    if (error) return toast(error.message, "error");
    load();
  }
  async function remove(q: any) {
    if (!confirm(`Delete quotation ${q.number}?`)) return;
    const { error } = await supabase.from("quotations").delete().eq("id", q.id);
    if (error) return toast(error.message, "error");
    load();
  }

  const shown = (rows ?? []).filter((r) => !status || r.status === status);

  return (
    <AdminOnly>
      <Shell title="Quotations" actions={<Link className="btn btn-primary" href="/quotes/edit/"><Plus size={16} /> New quotation</Link>}>
        <select className="input mb-4 w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          {!rows ? <p className="p-6 text-muted">Loading…</p> : shown.length === 0 ? <Empty text="No quotations yet." /> : (
            <table className="table">
              <thead><tr><th>Number</th><th>Client</th><th>Date</th><th>Valid until</th><th>Status</th><th className="text-right">Total</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {shown.map((q) => (
                  <tr key={q.id}>
                    <td className="font-mono text-xs">{q.number}</td>
                    <td><p className="font-medium text-ink">{q.client?.company || q.client?.name}</p><p className="text-xs text-muted">{q.subject}</p></td>
                    <td>{fmtDate(q.issue_date)}</td>
                    <td>{fmtDate(q.valid_until)}</td>
                    <td>
                      <select className="input min-h-8 w-auto py-0 text-xs" value={q.status} onChange={(e) => setQ(q.id, e.target.value)} aria-label="Status">
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="text-right tabular-nums">{inr(q.total)}</td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <Link className="icon-btn" href={`/print/quote/?id=${q.id}`} target="_blank" aria-label="Print" title="Print / PDF"><Printer size={16} /></Link>
                        <Link className="icon-btn" href={`/invoices/edit/?from_quote=${q.id}`} aria-label="Convert to invoice" title="Convert to invoice"><Receipt size={16} /></Link>
                        <Link className="icon-btn" href={`/quotes/edit/?id=${q.id}`} aria-label="Edit"><Pencil size={16} /></Link>
                        <button className="icon-btn hover:text-danger" onClick={() => remove(q)} aria-label="Delete"><Trash2 size={16} /></button>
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
