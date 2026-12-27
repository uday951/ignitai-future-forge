"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Ban, Copy, FileMinus, Mail, MessageCircle, Pencil, Printer, Send, Trash2, BellRing } from "lucide-react";
import { AdminOnly, useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Card, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { daysBetween, fmtDate, inr, today } from "@/lib/format";
import { displayStatus, waNumber } from "@/lib/docs";

const KIND: Record<string, string> = { invoice: "Invoice", proforma: "Proforma invoice", credit_note: "Credit note" };

function View() {
  const id = useSearchParams().get("id")!;
  const { org } = useAuth();
  const [inv, setInv] = useState<any>(null);
  const [pays, setPays] = useState<any[]>([]);
  const [credits, setCredits] = useState<any[]>([]);
  const [f, setF] = useState({ paid_on: today(), amount: "", tds: "0", method: "UPI", reference: "", notes: "" });

  async function load() {
    const [{ data }, p, c] = await Promise.all([
      supabase.from("invoices").select("*, client:clients(*), project:projects(name), quote:quotations(id, number)").eq("id", id).single(),
      supabase.from("payments").select("*").eq("invoice_id", id).order("paid_on"),
      supabase.from("invoices").select("id, number, total").eq("ref_invoice_id", id),
    ]);
    setInv(data);
    setPays(p.data ?? []);
    setCredits(c.data ?? []);
    if (data) setF((x) => ({ ...x, amount: String(Math.max(0, Number(data.total) - Number(data.amount_paid))) }));
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [id]);

  if (!inv) return <Shell title="Invoice"><p className="text-muted">Loading…</p></Shell>;

  const balance = Number(inv.total) - Number(inv.amount_paid);
  const status = displayStatus(inv);
  const who = inv.client?.company || inv.client?.name;
  const message =
    `Hello ${inv.client?.name?.split(" ")[0] ?? ""},\n\n` +
    (inv.kind === "invoice" && balance > 0 && inv.due_date && inv.due_date < today()
      ? `A gentle reminder that invoice ${inv.number} for ${inr(balance)} was due on ${fmtDate(inv.due_date)}.`
      : `Please find ${KIND[inv.kind].toLowerCase()} ${inv.number} for ${inr(inv.kind === "invoice" ? balance : inv.total)}${inv.due_date ? `, due on ${fmtDate(inv.due_date)}` : ""}.`) +
    (org.upi_id ? `\n\nUPI: ${org.upi_id}` : "") +
    (org.account_number ? `\nBank: ${org.account_name ?? org.legal_name}, A/c ${org.account_number}, IFSC ${org.ifsc ?? ""}` : "") +
    `\n\nThank you,\n${org.brand_name}`;

  async function setStatus(s: string) {
    const { error } = await supabase.from("invoices").update({ status: s }).eq("id", id);
    if (error) return toast(error.message, "error");
    toast(s === "cancelled" ? "Invoice cancelled" : "Marked as sent");
    load();
  }

  async function addPayment(e: React.FormEvent) {
    e.preventDefault();
    const { data: no, error: nErr } = await supabase.rpc("next_doc_number", { p_kind: "receipt", p_date: f.paid_on });
    if (nErr) return toast(nErr.message, "error");
    const { error } = await supabase.from("payments").insert({
      invoice_id: id, receipt_number: no, paid_on: f.paid_on, amount: Number(f.amount), tds: Number(f.tds) || 0,
      method: f.method, reference: f.reference || null, notes: f.notes || null,
    });
    if (error) return toast(error.message, "error");
    toast(`Payment recorded · receipt ${no}`);
    setF({ ...f, reference: "", notes: "", tds: "0" });
    load();
  }

  async function removePayment(p: any) {
    if (!confirm(`Delete payment ${p.receipt_number}? The invoice balance will go back up.`)) return;
    await supabase.from("payments").delete().eq("id", p.id);
    load();
  }

  async function removeDraft() {
    if (!confirm(`Delete draft ${inv.number}? Prefer “Cancel” for invoices you've already sent, so numbering stays complete.`)) return;
    const { error } = await supabase.from("invoices").delete().eq("id", id);
    if (error) return toast(error.message, "error");
    location.href = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/invoices/`;
  }

  return (
    <Shell
      title={`${KIND[inv.kind]} ${inv.number}`}
      actions={
        <>
          <Link className="btn" href={`/invoices/edit/?id=${inv.id}`}><Pencil size={16} /> Edit</Link>
          <Link className="btn btn-dark" href={`/print/invoice/?id=${inv.id}`} target="_blank"><Printer size={16} /> Print / PDF</Link>
        </>
      }
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <div className="flex flex-wrap items-start gap-6">
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">Billed to</p>
                <p className="text-lg font-semibold text-ink">{who}</p>
                {inv.client?.gstin && <p className="font-mono text-xs text-muted">GSTIN {inv.client.gstin}</p>}
                {inv.project && <p className="mt-1 text-sm text-muted">Project: {inv.project.name}</p>}
                {inv.quote && <p className="text-sm text-muted">From quotation <Link className="link" href={`/print/quote/?id=${inv.quote.id}`} target="_blank">{inv.quote.number}</Link></p>}
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                <span className="text-muted">Status</span><Badge value={status} />
                <span className="text-muted">Date</span><span>{fmtDate(inv.issue_date)}</span>
                {inv.due_date && <><span className="text-muted">Due</span><span className={status === "overdue" ? "text-danger" : ""}>{fmtDate(inv.due_date)}{status === "overdue" && ` (${daysBetween(inv.due_date, today())}d late)`}</span></>}
                <span className="text-muted">Total</span><span className="font-semibold tabular-nums">{inr(inv.total)}</span>
                {inv.kind === "invoice" && <><span className="text-muted">Balance</span><span className="font-semibold tabular-nums text-ink">{inr(balance)}</span></>}
              </div>
            </div>
            <table className="table mt-6">
              <thead><tr><th>Description</th><th>SAC</th><th className="text-right">Qty</th><th className="text-right">Rate</th><th className="text-right">Amount</th></tr></thead>
              <tbody>
                {inv.items.map((it: any, i: number) => (
                  <tr key={i}><td className="whitespace-pre-line">{it.description}</td><td>{it.sac}</td><td className="text-right">{it.qty}</td><td className="text-right tabular-nums">{inr(it.rate)}</td><td className="text-right tabular-nums">{inr(it.qty * it.rate)}</td></tr>
                ))}
              </tbody>
            </table>
          </Card>

          {inv.kind === "invoice" && (
            <Card title="Payments">
              {pays.length === 0 ? <p className="text-sm text-muted">No payments yet.</p> : (
                <table className="table">
                  <thead><tr><th>Date</th><th>Receipt</th><th>Method</th><th className="text-right">TDS</th><th className="text-right">Received</th><th /></tr></thead>
                  <tbody>
                    {pays.map((p) => (
                      <tr key={p.id}>
                        <td>{fmtDate(p.paid_on)}</td>
                        <td className="font-mono text-xs">{p.receipt_number}</td>
                        <td>{p.method}<p className="text-xs text-muted">{p.reference}</p></td>
                        <td className="text-right tabular-nums">{Number(p.tds) ? inr(p.tds) : "—"}</td>
                        <td className="text-right tabular-nums">{inr(p.amount)}</td>
                        <td>
                          <div className="flex justify-end gap-1">
                            <Link className="icon-btn" href={`/print/receipt/?id=${p.id}`} target="_blank" aria-label="Receipt"><Printer size={16} /></Link>
                            <button className="icon-btn hover:text-danger" onClick={() => removePayment(p)} aria-label="Delete payment"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {balance > 0 && inv.status !== "cancelled" && (
                <form onSubmit={addPayment} className="mt-5 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
                  <Field label="Date"><input className="input" type="date" value={f.paid_on} onChange={(e) => setF({ ...f, paid_on: e.target.value })} /></Field>
                  <Field label="Amount received (₹)" required><input className="input" type="number" step="0.01" min="0" required value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
                  <Field label="TDS deducted (₹)" hint="Usually 10% of the taxable value (194J)."><input className="input" type="number" step="0.01" min="0" value={f.tds} onChange={(e) => setF({ ...f, tds: e.target.value })} /></Field>
                  <Field label="Method"><select className="input" value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>{["UPI", "Bank transfer", "Cash", "Cheque", "Card", "Other"].map((m) => <option key={m}>{m}</option>)}</select></Field>
                  <Field label="Reference / UTR"><input className="input" value={f.reference} onChange={(e) => setF({ ...f, reference: e.target.value })} /></Field>
                  <div className="flex items-end"><button className="btn btn-primary w-full">Record payment</button></div>
                </form>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card title="Send">
            <div className="flex flex-col gap-2">
              {inv.client?.phone && (
                <a className="btn" target="_blank" rel="noopener" href={`https://wa.me/${waNumber(inv.client.phone)}?text=${encodeURIComponent(message)}`}><MessageCircle size={16} /> WhatsApp the client</a>
              )}
              {inv.client?.email && (
                <a className="btn" href={`mailto:${inv.client.email}?subject=${encodeURIComponent(`${KIND[inv.kind]} ${inv.number} from ${org.brand_name}`)}&body=${encodeURIComponent(message)}`}><Mail size={16} /> Email the client</a>
              )}
              <button className="btn" onClick={() => navigator.clipboard.writeText(message).then(() => toast("Message copied"))}><Copy size={16} /> Copy message</button>
              {inv.status === "draft" && <button className="btn btn-dark" onClick={() => setStatus("sent")}><Send size={16} /> Mark as sent</button>}
              <p className="text-xs text-muted">Attach the PDF: open Print / PDF and choose “Save as PDF”. Don't send the page link; it needs an Ignivance sign-in.</p>
            </div>
          </Card>
          {inv.kind === "invoice" && (
            <Card title="More">
              <div className="flex flex-col gap-2">
                {balance > 0 && <Link className="btn" href={`/print/reminder/?id=${inv.id}`} target="_blank"><BellRing size={16} /> Payment reminder letter</Link>}
                <Link className="btn" href={`/invoices/edit/?kind=credit_note&ref=${inv.id}`}><FileMinus size={16} /> Issue credit note</Link>
                {inv.status !== "cancelled" && inv.status !== "draft" && pays.length === 0 && (
                  <button className="btn text-danger" onClick={() => confirm(`Cancel ${inv.number}? It stays in the records as cancelled.`) && setStatus("cancelled")}><Ban size={16} /> Cancel invoice</button>
                )}
                {inv.status === "draft" && <button className="btn text-danger" onClick={removeDraft}><Trash2 size={16} /> Delete draft</button>}
              </div>
              {credits.length > 0 && (
                <ul className="mt-4 space-y-1 text-sm">
                  {credits.map((c) => <li key={c.id}>Credit note <Link className="link" href={`/invoices/view/?id=${c.id}`}>{c.number}</Link> · {inr(c.total)}</li>)}
                </ul>
              )}
            </Card>
          )}
          {inv.kind === "proforma" && (
            <Card title="Next step">
              <p className="text-sm text-muted">Once the client pays, raise the tax invoice for the same items.</p>
              <Link className="btn btn-primary mt-3" href={`/invoices/edit/?client=${inv.client_id}`}>New tax invoice</Link>
            </Card>
          )}
        </div>
      </div>
    </Shell>
  );
}

export default function InvoiceViewPage() {
  return <AdminOnly><Suspense><View /></Suspense></AdminOnly>;
}
