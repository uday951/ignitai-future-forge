"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Printer, X, Mail, Phone } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Empty, Field, Stat, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { cls, fmtDate, inr, today } from "@/lib/format";
import { displayStatus } from "@/lib/docs";
import { stateName } from "@/lib/gst";

const pending = (i: any) => Math.max(0, Number(i.total) - Number(i.amount_paid));

function Payments() {
  const params = useSearchParams();
  const [tab, setTab] = useState<"payments" | "balances">("payments");
  const [pays, setPays] = useState<any[] | null>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<{ client?: string; invoice?: string } | null>(null);

  async function load() {
    const [p, i, c] = await Promise.all([
      supabase.from("payments").select("*, invoice:invoices(id, number, client_id, client:clients(name, company))").order("paid_on", { ascending: false }).order("created_at", { ascending: false }),
      supabase.from("invoices").select("id, number, client_id, issue_date, due_date, total, amount_paid, status, kind").eq("kind", "invoice").neq("status", "cancelled"),
      supabase.from("clients").select("*").order("name"),
    ]);
    setPays(p.data ?? []);
    setInvoices(i.data ?? []);
    setClients(c.data ?? []);
  }
  useEffect(() => {
    load();
    if (params.get("client") || params.get("invoice")) setOpen({ client: params.get("client") ?? undefined, invoice: params.get("invoice") ?? undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const balances = useMemo(() => {
    return clients
      .map((c) => {
        // Drafts count once money has been received against them.
        const mine = invoices.filter((i) => i.client_id === c.id && (i.status !== "draft" || Number(i.amount_paid) > 0));
        const billed = mine.reduce((s, i) => s + Number(i.total), 0);
        const paid = mine.reduce((s, i) => s + Number(i.amount_paid), 0);
        const overdue = mine.filter((i) => displayStatus(i) === "overdue").reduce((s, i) => s + pending(i), 0);
        return { c, billed, paid, pending: Math.max(0, billed - paid), overdue, count: mine.filter((i) => pending(i) > 0.5).length };
      })
      .filter((b) => b.billed > 0)
      .sort((a, b) => b.pending - a.pending);
  }, [clients, invoices]);

  const month = today().slice(0, 8) + "01";
  const receivedMonth = (pays ?? []).filter((p) => p.paid_on >= month).reduce((s, p) => s + Number(p.amount) + Number(p.tds), 0);
  const totalPaid = balances.reduce((s, b) => s + b.paid, 0);
  const totalPending = balances.reduce((s, b) => s + b.pending, 0);
  const totalOverdue = balances.reduce((s, b) => s + b.overdue, 0);

  const term = q.trim().toLowerCase();
  const shownPays = (pays ?? []).filter((p) => !term || `${p.receipt_number} ${p.reference} ${p.invoice?.number} ${p.invoice?.client?.name} ${p.invoice?.client?.company}`.toLowerCase().includes(term));
  const shownBal = balances.filter((b) => !term || `${b.c.name} ${b.c.company} ${b.c.phone}`.toLowerCase().includes(term));

  return (
    <Shell title="Payments" actions={<button className="btn btn-primary" onClick={() => setOpen({})}><Plus size={16} /> Record payment</button>}>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Received this month" value={inr(receivedMonth)} hint="Including TDS" />
        <Stat label="Paid so far (all invoices)" value={inr(totalPaid)} tone="ok" />
        <Stat label="Pending" value={inr(totalPending)} hint={`${balances.filter((b) => b.pending > 0.5).length} client(s) owe money`} />
        <Stat label="Overdue" value={inr(totalOverdue)} tone={totalOverdue > 0 ? "bad" : undefined} />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="grid grid-cols-2 rounded-md bg-paper-3 p-1 text-sm">
          {(["payments", "balances"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={cls("min-h-9 rounded px-4 font-medium", tab === t ? "bg-white text-ink shadow-sm" : "text-muted")}>
              {t === "payments" ? "Payments received" : "Paid & pending by client"}
            </button>
          ))}
        </div>
        <input className="input max-w-xs" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      </div>

      <div className="overflow-x-auto rounded-card border border-line bg-white">
        {pays === null ? <p className="p-6 text-muted">Loading…</p> : tab === "payments" ? (
          shownPays.length === 0 ? <Empty text="No payments recorded yet." /> : (
            <table className="table">
              <thead><tr><th>Date</th><th>Receipt</th><th>Client</th><th>Invoice</th><th>Method</th><th className="text-right">TDS</th><th className="text-right">Received</th><th /></tr></thead>
              <tbody>
                {shownPays.map((p) => (
                  <tr key={p.id}>
                    <td className="whitespace-nowrap">{fmtDate(p.paid_on)}</td>
                    <td className="font-mono text-xs">{p.receipt_number}</td>
                    <td className="font-medium text-ink">{p.invoice?.client?.company || p.invoice?.client?.name}</td>
                    <td><Link className="link" href={`/invoices/view/?id=${p.invoice?.id}`}>{p.invoice?.number}</Link></td>
                    <td>{p.method}<p className="text-xs text-muted">{p.reference}</p></td>
                    <td className="text-right tabular-nums">{Number(p.tds) ? inr(p.tds) : "—"}</td>
                    <td className="text-right tabular-nums">{inr(p.amount)}</td>
                    <td><Link className="icon-btn ml-auto" href={`/print/receipt/?id=${p.id}`} target="_blank" aria-label="Print receipt" title="Print receipt"><Printer size={16} /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        ) : shownBal.length === 0 ? <Empty text="No invoiced clients yet." /> : (
          <table className="table">
            <thead><tr><th>Client</th><th className="text-right">Billed</th><th className="text-right">Paid</th><th className="text-right">Pending</th><th className="text-right">Overdue</th><th /></tr></thead>
            <tbody>
              {shownBal.map((b) => (
                <tr key={b.c.id}>
                  <td><p className="font-medium text-ink">{b.c.company || b.c.name}</p><p className="text-xs text-muted">{b.c.phone || b.c.email}</p></td>
                  <td className="text-right tabular-nums">{inr(b.billed)}</td>
                  <td className="text-right tabular-nums text-ok">{inr(b.paid)}</td>
                  <td className="text-right tabular-nums font-semibold text-ink">{inr(b.pending)}</td>
                  <td className={cls("text-right tabular-nums", b.overdue > 0 ? "text-danger" : "text-muted")}>{b.overdue > 0 ? inr(b.overdue) : "—"}</td>
                  <td className="text-right">{b.pending > 0.5 && <button className="btn btn-sm" onClick={() => setOpen({ client: b.c.id })}>Record payment</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {open && (
        <RecordPayment
          clients={clients}
          invoices={invoices}
          initialClient={open.client}
          initialInvoice={open.invoice}
          onClose={() => setOpen(null)}
          onSaved={() => { setOpen(null); load(); }}
        />
      )}
    </Shell>
  );
}

function RecordPayment({ clients, invoices, initialClient, initialInvoice, onClose, onSaved }: any) {
  const startClient = initialClient ?? invoices.find((i: any) => i.id === initialInvoice)?.client_id ?? "";
  const [clientId, setClientId] = useState<string>(startClient);
  const [invoiceId, setInvoiceId] = useState<string>(initialInvoice ?? "");
  const [f, setF] = useState({ paid_on: today(), amount: "", tds: "0", method: "UPI", reference: "", notes: "" });
  const [saving, setSaving] = useState(false);

  const client = clients.find((c: any) => c.id === clientId);
  const openInv = invoices.filter((i: any) => i.client_id === clientId && pending(i) > 0.5).sort((a: any, b: any) => a.issue_date.localeCompare(b.issue_date));
  const inv = openInv.find((i: any) => i.id === invoiceId);
  const billed = invoices.filter((i: any) => i.client_id === clientId).reduce((s: number, i: any) => s + Number(i.total), 0);
  const paid = invoices.filter((i: any) => i.client_id === clientId).reduce((s: number, i: any) => s + Number(i.amount_paid), 0);
  const settling = (Number(f.amount) || 0) + (Number(f.tds) || 0);
  const after = inv ? pending(inv) - settling : 0;

  // Pick the oldest unpaid invoice and fill in its pending amount when the client changes.
  useEffect(() => {
    if (!clientId) return;
    const keep = openInv.find((i: any) => i.id === invoiceId);
    const pick = keep ?? openInv[0];
    setInvoiceId(pick?.id ?? "");
    setF((x) => ({ ...x, amount: pick ? String(pending(pick)) : "" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId]);

  function pickInvoice(id: string) {
    setInvoiceId(id);
    const i = openInv.find((x: any) => x.id === id);
    if (i) setF((x) => ({ ...x, amount: String(pending(i)), tds: "0" }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!inv) return toast("Choose the invoice this payment is for", "error");
    if (settling <= 0) return toast("Enter the amount received", "error");
    if (after < -0.5 && !confirm(`This is ${inr(-after)} more than the pending amount on ${inv.number}. Record it anyway?`)) return;
    setSaving(true);
    const { data: no, error: nErr } = await supabase.rpc("next_doc_number", { p_kind: "receipt", p_date: f.paid_on });
    if (nErr) { setSaving(false); return toast(nErr.message, "error"); }
    const { error } = await supabase.from("payments").insert({
      invoice_id: inv.id, receipt_number: no, paid_on: f.paid_on, amount: Number(f.amount) || 0, tds: Number(f.tds) || 0,
      method: f.method, reference: f.reference || null, notes: f.notes || null,
    });
    setSaving(false);
    if (error) return toast(error.message, "error");
    toast(`Payment recorded · receipt ${no}`);
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink-deep/40" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={save} className="flex h-full w-full max-w-xl flex-col bg-white shadow-lift">
        <div className="flex items-center border-b border-line px-6 py-4">
          <h2 className="text-lg font-semibold text-ink">Record payment</h2>
          <button type="button" className="icon-btn ml-auto" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <Field label="Client" required>
            <select className="input" required value={clientId} onChange={(e) => setClientId(e.target.value)}>
              <option value="">Choose a client…</option>
              {clients.map((c: any) => <option key={c.id} value={c.id}>{c.company ? `${c.company} (${c.name})` : c.name}</option>)}
            </select>
          </Field>

          {client && (
            <>
              <div className="rounded-md bg-paper-2 p-4 text-sm">
                <p className="font-semibold text-ink">{client.company || client.name}</p>
                {client.company && <p>{client.name}</p>}
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-muted">
                  {client.phone && <span className="flex items-center gap-1"><Phone size={13} /> {client.phone}</span>}
                  {client.email && <span className="flex items-center gap-1"><Mail size={13} /> {client.email}</span>}
                </div>
                {(client.city || client.state_code) && <p className="text-muted">{[client.city, stateName(client.state_code)].filter(Boolean).join(", ")}</p>}
                {client.gstin && <p className="font-mono text-xs text-muted">GSTIN {client.gstin}</p>}
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3">
                  <div><p className="text-xs text-muted">Billed</p><p className="font-semibold tabular-nums">{inr(billed)}</p></div>
                  <div><p className="text-xs text-muted">Paid</p><p className="font-semibold tabular-nums text-ok">{inr(paid)}</p></div>
                  <div><p className="text-xs text-muted">Pending</p><p className="font-semibold tabular-nums text-ink">{inr(Math.max(0, billed - paid))}</p></div>
                </div>
              </div>

              {openInv.length === 0 ? (
                <div className="rounded-md border border-line p-4 text-sm">
                  <p className="text-muted">This client has no unpaid invoices. Raise an invoice first, then record the payment against it.</p>
                  <Link className="btn btn-sm mt-3" href={`/invoices/edit/?client=${client.id}`}>New invoice</Link>
                </div>
              ) : (
                <Field label="Invoice" required>
                  <div className="space-y-2">
                    {openInv.map((i: any) => (
                      <label key={i.id} className={cls("flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm", i.id === invoiceId ? "border-ember-strong bg-ember/5" : "border-line hover:bg-paper-2")}>
                        <input type="radio" name="inv" className="h-4 w-4 accent-ember-strong" checked={i.id === invoiceId} onChange={() => pickInvoice(i.id)} />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-xs font-medium text-ink">{i.number}</p>
                          <p className="text-xs text-muted">{fmtDate(i.issue_date)} · total {inr(i.total)} · paid {inr(i.amount_paid)}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold tabular-nums">{inr(pending(i))}</p>
                          <Badge value={displayStatus(i)} />
                        </div>
                      </label>
                    ))}
                  </div>
                </Field>
              )}
            </>
          )}

          {inv && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Amount received (₹)" required><input className="input" type="number" step="0.01" min="0" required value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
              <Field label="TDS deducted (₹)" hint="If the client cut TDS (often 10%)."><input className="input" type="number" step="0.01" min="0" value={f.tds} onChange={(e) => setF({ ...f, tds: e.target.value })} /></Field>
              <Field label="Date"><input className="input" type="date" value={f.paid_on} max={today()} onChange={(e) => setF({ ...f, paid_on: e.target.value })} /></Field>
              <Field label="Method"><select className="input" value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>{["UPI", "Bank transfer", "Cash", "Cheque", "Card", "Other"].map((m) => <option key={m}>{m}</option>)}</select></Field>
              <Field label="Reference / UTR" className="sm:col-span-2"><input className="input" value={f.reference} onChange={(e) => setF({ ...f, reference: e.target.value })} /></Field>
              <Field label="Note" className="sm:col-span-2"><input className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>

              <div className="grid grid-cols-3 gap-2 rounded-md border border-line p-3 text-sm sm:col-span-2">
                <div><p className="text-xs text-muted">Pending now</p><p className="font-semibold tabular-nums">{inr(pending(inv))}</p></div>
                <div><p className="text-xs text-muted">This payment</p><p className="font-semibold tabular-nums text-ok">{inr(settling)}</p></div>
                <div><p className="text-xs text-muted">Pending after</p><p className={cls("font-semibold tabular-nums", after > 0.5 ? "text-warn" : after < -0.5 ? "text-danger" : "text-ok")}>{after < -0.5 ? `${inr(-after)} extra` : after > 0.5 ? inr(after) : "Fully paid"}</p></div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={saving || !inv}>{saving ? "Saving…" : "Save payment"}</button>
        </div>
      </form>
    </div>
  );
}

export default function PaymentsPage() {
  return <AdminOnly><Suspense><Payments /></Suspense></AdminOnly>;
}
