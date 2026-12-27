"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "./Auth";
import { Shell } from "./Shell";
import { Card, Field, toast } from "./ui";
import { supabase } from "@/lib/supabase";
import { addDays, inr, today } from "@/lib/format";
import { computeTotals, lineAmount, STATES, suggestMode, TAX_MODES, type LineItem, type TaxMode } from "@/lib/gst";

export type DocKind = "quote" | "invoice" | "proforma" | "credit_note";
const LABEL: Record<DocKind, string> = { quote: "Quotation", invoice: "Invoice", proforma: "Proforma invoice", credit_note: "Credit note" };

type Props = { kind: DocKind; id?: string | null; clientId?: string | null; fromQuote?: string | null; refInvoice?: string | null };

/** Shared editor for quotations, invoices, proforma invoices and credit notes. */
export function DocEditor({ kind: initialKind, id, clientId, fromQuote, refInvoice }: Props) {
  const router = useRouter();
  const { org } = useAuth();
  const isQuote = initialKind === "quote";
  const table = isQuote ? "quotations" : "invoices";
  const [kind, setKind] = useState<DocKind>(initialKind);
  const [clients, setClients] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(!id && !fromQuote && !refInvoice);
  const [saving, setSaving] = useState(false);
  // Payment received, entered right on the invoice. Saved as a payment (with receipt) when the invoice is saved.
  const [pay, setPay] = useState({ amount: "", tds: "0", method: "UPI", reference: "", paid_on: today() });
  const blank = (): LineItem => ({ description: "", sac: org.default_sac ?? "998314", qty: 1, rate: 0 });
  const [doc, setDoc] = useState<any>({
    number: "",
    client_id: clientId ?? "",
    project_id: "",
    issue_date: today(),
    due_date: addDays(today(), org.payment_terms_days ?? 7),
    valid_until: addDays(today(), 15),
    subject: "",
    items: [blank()],
    discount: 0,
    tax_mode: org.gst_registered ? "intra" : "none",
    gst_rate: Number(org.gst_rate ?? 18),
    place_of_supply: org.state_code ?? "36",
    notes: "",
    terms: isQuote ? org.quote_terms ?? "" : org.invoice_terms ?? "",
    status: "draft",
    ref_invoice_id: refInvoice ?? null,
    quotation_id: fromQuote ?? null,
  });

  useEffect(() => {
    supabase.from("clients").select("*").order("name").then(({ data }) => setClients(data ?? []));
    supabase.from("projects").select("id, name, client_id").order("name").then(({ data }) => setProjects(data ?? []));
    (async () => {
      if (id) {
        const { data } = await supabase.from(table).select("*").eq("id", id).single();
        if (data) { setDoc({ ...data, project_id: data.project_id ?? "" }); if (!isQuote) setKind(data.kind); }
      } else if (fromQuote) {
        const { data: q } = await supabase.from("quotations").select("*").eq("id", fromQuote).single();
        if (q) setDoc((d: any) => ({ ...d, client_id: q.client_id, project_id: q.project_id ?? "", items: q.items, discount: q.discount, tax_mode: q.tax_mode, gst_rate: q.gst_rate, subject: q.subject, notes: q.notes, quotation_id: q.id }));
      } else if (refInvoice) {
        const { data: inv } = await supabase.from("invoices").select("*").eq("id", refInvoice).single();
        if (inv) setDoc((d: any) => ({ ...d, client_id: inv.client_id, project_id: inv.project_id ?? "", items: inv.items, discount: inv.discount, tax_mode: inv.tax_mode, gst_rate: inv.gst_rate, place_of_supply: inv.place_of_supply, subject: `Against invoice ${inv.number}`, ref_invoice_id: inv.id, terms: "" }));
      }
      setLoaded(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const client = clients.find((c) => c.id === doc.client_id);
  const totals = useMemo(() => computeTotals(doc.items, doc.discount, doc.tax_mode, Number(doc.gst_rate)), [doc.items, doc.discount, doc.tax_mode, doc.gst_rate]);
  const set = (k: string, v: any) => setDoc((d: any) => ({ ...d, [k]: v }));
  const setItem = (i: number, k: keyof LineItem, v: any) => setDoc((d: any) => ({ ...d, items: d.items.map((it: LineItem, j: number) => (j === i ? { ...it, [k]: v } : it)) }));

  function pickClient(cid: string) {
    const c = clients.find((x) => x.id === cid);
    setDoc((d: any) => ({
      ...d,
      client_id: cid,
      tax_mode: c ? suggestMode(!!org.gst_registered, org.state_code, c) : d.tax_mode,
      place_of_supply: c?.country && c.country.toLowerCase() !== "india" ? "96" : c?.state_code || d.place_of_supply,
    }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    // Which button was pressed: "draft" keeps it as a draft, "final" marks it ready (sent).
    const asDraft = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "draft";
    if (!doc.client_id) return toast("Choose a client", "error");
    const validDate = (d: string | null) => !d || (/^\d{4}-\d{2}-\d{2}$/.test(d) && d >= "2000-01-01" && d <= "2099-12-31");
    if (!validDate(doc.issue_date) || !doc.issue_date) return toast("Enter a valid date", "error");
    if (!isQuote && kind !== "credit_note" && (!validDate(doc.due_date) || (doc.due_date && doc.due_date < doc.issue_date)))
      return toast("Due date must be on or after the invoice date", "error");
    if (isQuote && (!validDate(doc.valid_until) || (doc.valid_until && doc.valid_until < doc.issue_date)))
      return toast("“Valid until” must be on or after the quotation date", "error");
    const status = asDraft ? "draft" : doc.status === "draft" ? "sent" : doc.status;
    if (!doc.items.some((it: LineItem) => it.description.trim())) return toast("Add at least one line item", "error");
    setSaving(true);
    let number = doc.number;
    if (!id) {
      const { data, error } = await supabase.rpc("next_doc_number", { p_kind: kind, p_date: doc.issue_date });
      if (error) { setSaving(false); return toast(error.message, "error"); }
      number = data;
    }
    const items = doc.items.filter((it: LineItem) => it.description.trim()).map((it: LineItem) => ({ ...it, qty: Number(it.qty), rate: Number(it.rate) }));
    const common = {
      number, client_id: doc.client_id, project_id: doc.project_id || null, issue_date: doc.issue_date, items,
      discount: Number(doc.discount) || 0, tax_mode: doc.tax_mode, gst_rate: Number(doc.gst_rate), subtotal: totals.subtotal,
      total: totals.total, notes: doc.notes || null, terms: doc.terms || null, status,
    };
    const payload: Record<string, any> = isQuote
      ? { ...common, valid_until: doc.valid_until || null, subject: doc.subject || null, tax_total: totals.tax }
      : { ...common, kind, due_date: kind === "credit_note" ? null : doc.due_date || null, place_of_supply: doc.place_of_supply, cgst: totals.cgst, sgst: totals.sgst, igst: totals.igst, quotation_id: doc.quotation_id, ref_invoice_id: doc.ref_invoice_id };
    const res = id
      ? await supabase.from(table).update(payload).eq("id", id).select("id").single()
      : await supabase.from(table).insert(payload).select("id").single();
    setSaving(false);
    if (res.error) return toast(res.error.message, "error");
    const payNow = (Number(pay.amount) || 0) + (Number(pay.tds) || 0);
    if (kind === "invoice" && payNow > 0) {
      const { data: rno, error: rErr } = await supabase.rpc("next_doc_number", { p_kind: "receipt", p_date: pay.paid_on });
      const pErr = rErr ?? (await supabase.from("payments").insert({
        invoice_id: res.data.id, receipt_number: rno, paid_on: pay.paid_on, amount: Number(pay.amount) || 0,
        tds: Number(pay.tds) || 0, method: pay.method, reference: pay.reference || null,
      })).error;
      if (pErr) toast(`Invoice saved, but the payment wasn't: ${pErr.message}`, "error");
    }
    if (fromQuote && !id) await supabase.from("quotations").update({ status: "accepted" }).eq("id", fromQuote);
    toast(`${LABEL[kind]} ${number} ${status === "draft" ? "saved as draft" : "saved"}`);
    router.push(isQuote ? `/quotes/` : `/invoices/view/?id=${res.data.id}`);
  }

  if (!loaded) return <Shell title={LABEL[kind]}><p className="text-muted">Loading…</p></Shell>;

  return (
    <Shell
      title={id ? `Edit ${LABEL[kind].toLowerCase()} ${doc.number}` : `New ${LABEL[kind].toLowerCase()}`}
      actions={
        <>
          {(!id || doc.status === "draft") && (
            <button form="doc" name="mode" value="draft" className="btn" disabled={saving}>Save as draft</button>
          )}
          <button form="doc" name="mode" value="final" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving…" : doc.status === "draft" ? (isQuote ? "Save & mark sent" : "Save & finalise") : "Save changes"}
          </button>
        </>
      }
    >
      <form id="doc" onSubmit={save} className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title="Details">
            <div className="grid gap-4 sm:grid-cols-2">
              {!isQuote && !id && !refInvoice && (
                <Field label="Type">
                  <select className="input" value={kind} onChange={(e) => setKind(e.target.value as DocKind)}>
                    <option value="invoice">{org.gst_registered ? "Tax invoice" : "Invoice"}</option>
                    <option value="proforma">Proforma invoice (advance request, not a tax invoice)</option>
                  </select>
                </Field>
              )}
              <Field label="Client" required>
                <select className="input" required value={doc.client_id} onChange={(e) => pickClient(e.target.value)}>
                  <option value="">Choose a client…</option>
                  {clients.map((c) => <option key={c.id} value={c.id}>{c.company ? `${c.company} (${c.name})` : c.name}</option>)}
                </select>
              </Field>
              <Field label="Project">
                <select className="input" value={doc.project_id} onChange={(e) => set("project_id", e.target.value)}>
                  <option value="">—</option>
                  {projects.filter((p) => !doc.client_id || !p.client_id || p.client_id === doc.client_id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <Field label="Date" required><input className="input" type="date" required min="2000-01-01" max="2099-12-31" value={doc.issue_date} onChange={(e) => set("issue_date", e.target.value)} /></Field>
              {isQuote ? (
                <Field label="Valid until"><input className="input" type="date" min={doc.issue_date} max="2099-12-31" value={doc.valid_until ?? ""} onChange={(e) => set("valid_until", e.target.value)} /></Field>
              ) : kind !== "credit_note" ? (
                <Field label="Due date"><input className="input" type="date" min={doc.issue_date} max="2099-12-31" value={doc.due_date ?? ""} onChange={(e) => set("due_date", e.target.value)} /></Field>
              ) : null}
              {isQuote && <Field label="Subject" className="sm:col-span-2"><input className="input" placeholder="e.g. Website redesign for Pooja Sounds" value={doc.subject ?? ""} onChange={(e) => set("subject", e.target.value)} /></Field>}
              {client && !client.gstin && !isQuote && totals.total >= 50000 && client.country === "India" && !client.address && (
                <p className="rounded-md bg-warn/10 px-3 py-2 text-xs text-warn sm:col-span-2">For unregistered clients billed ₹50,000 or more, the invoice must show the client's address and state. Add their address under Clients.</p>
              )}
            </div>
          </Card>

          <Card title="Line items">
            <div className="space-y-3">
              <div className="hidden grid-cols-[1fr_90px_70px_110px_110px_36px] gap-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted md:grid">
                <span>Description</span><span>SAC</span><span>Qty</span><span>Rate (₹)</span><span className="text-right">Amount</span><span />
              </div>
              {doc.items.map((it: LineItem, i: number) => (
                <div key={i} className="grid grid-cols-2 gap-2 rounded-md border border-line p-2 md:grid-cols-[1fr_90px_70px_110px_110px_36px] md:border-0 md:p-0">
                  <textarea className="input col-span-2 min-h-11 md:col-span-1" rows={1} placeholder="e.g. 5-page business website with CMS" value={it.description} onChange={(e) => setItem(i, "description", e.target.value)} aria-label="Description" />
                  <input className="input" value={it.sac} onChange={(e) => setItem(i, "sac", e.target.value)} aria-label="SAC code" />
                  <input className="input" type="number" step="any" min="0" value={it.qty} onChange={(e) => setItem(i, "qty", e.target.value)} aria-label="Quantity" />
                  <input className="input" type="number" step="0.01" min="0" value={it.rate} onChange={(e) => setItem(i, "rate", e.target.value)} aria-label="Rate" />
                  <p className="flex items-center justify-end text-sm tabular-nums">{inr(lineAmount(it))}</p>
                  <button type="button" className="icon-btn hover:text-danger" onClick={() => set("items", doc.items.filter((_: any, j: number) => j !== i))} aria-label="Remove line" disabled={doc.items.length === 1}><Trash2 size={16} /></button>
                </div>
              ))}
              <button type="button" className="btn" onClick={() => set("items", [...doc.items, blank()])}><Plus size={16} /> Add line</button>
            </div>
          </Card>

          <Card title="Notes & terms">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Note to client" hint="Shown above the terms."><textarea className="input min-h-28" value={doc.notes ?? ""} onChange={(e) => set("notes", e.target.value)} /></Field>
              <Field label="Terms"><textarea className="input min-h-28" value={doc.terms ?? ""} onChange={(e) => set("terms", e.target.value)} /></Field>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Tax">
            <div className="space-y-4">
              <Field label="GST treatment" hint={!org.gst_registered ? "Turn on “GST registered” in Company settings to charge GST." : undefined}>
                <select className="input" value={doc.tax_mode} onChange={(e) => set("tax_mode", e.target.value as TaxMode)}>
                  {TAX_MODES.filter((m) => org.gst_registered || m.value === "none").map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                </select>
              </Field>
              {(doc.tax_mode === "intra" || doc.tax_mode === "inter") && (
                <Field label="GST rate (%)"><input className="input" type="number" step="0.01" value={doc.gst_rate} onChange={(e) => set("gst_rate", e.target.value)} /></Field>
              )}
              {!isQuote && (
                <Field label="Place of supply">
                  <select className="input" value={doc.place_of_supply ?? ""} onChange={(e) => set("place_of_supply", e.target.value)}>
                    {STATES.map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}
                  </select>
                </Field>
              )}
            </div>
          </Card>
          <Card title="Total">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt>Items</dt><dd className="tabular-nums">{inr(totals.gross)}</dd></div>
              <div className="flex items-center justify-between gap-3">
                <dt>Discount</dt>
                <dd><input className="input min-h-9 w-32 text-right" type="number" step="0.01" min="0" value={doc.discount} onChange={(e) => set("discount", e.target.value)} aria-label="Discount" /></dd>
              </div>
              <div className="flex justify-between"><dt>Taxable value</dt><dd className="tabular-nums">{inr(totals.subtotal)}</dd></div>
              {totals.cgst > 0 && <div className="flex justify-between text-muted"><dt>CGST {Number(doc.gst_rate) / 2}%</dt><dd className="tabular-nums">{inr(totals.cgst)}</dd></div>}
              {totals.sgst > 0 && <div className="flex justify-between text-muted"><dt>SGST {Number(doc.gst_rate) / 2}%</dt><dd className="tabular-nums">{inr(totals.sgst)}</dd></div>}
              {totals.igst > 0 && <div className="flex justify-between text-muted"><dt>IGST {doc.gst_rate}%</dt><dd className="tabular-nums">{inr(totals.igst)}</dd></div>}
              <div className="flex justify-between border-t border-line pt-3 text-lg font-semibold text-ink"><dt>Total</dt><dd className="tabular-nums">{inr(totals.total)}</dd></div>
            </dl>
            {!id && <p className="mt-4 text-xs text-muted">The {LABEL[kind].toLowerCase()} number is given when you save.</p>}
          </Card>
          {kind === "invoice" && (() => {
            const already = Number(doc.amount_paid ?? 0);
            const now = (Number(pay.amount) || 0) + (Number(pay.tds) || 0);
            const due = Math.round((totals.total - already - now) * 100) / 100;
            const setP = (k: string, v: string) => setPay((p) => ({ ...p, [k]: v }));
            return (
              <Card title="Payment received" action={<button type="button" className="btn btn-sm" onClick={() => setP("amount", String(Math.max(0, Math.round((totals.total - already - (Number(pay.tds) || 0)) * 100) / 100)))}>Paid in full</button>}>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Amount paid (₹)"><input className="input" type="number" step="0.01" min="0" placeholder="0" value={pay.amount} onChange={(e) => setP("amount", e.target.value)} /></Field>
                    <Field label="TDS cut (₹)"><input className="input" type="number" step="0.01" min="0" value={pay.tds} onChange={(e) => setP("tds", e.target.value)} /></Field>
                  </div>
                  {now > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Paid on"><input className="input" type="date" max={today()} value={pay.paid_on} onChange={(e) => setP("paid_on", e.target.value)} /></Field>
                      <Field label="Method"><select className="input" value={pay.method} onChange={(e) => setP("method", e.target.value)}>{["UPI", "Bank transfer", "Cash", "Cheque", "Card", "Other"].map((m) => <option key={m}>{m}</option>)}</select></Field>
                      <Field label="Reference / UTR" className="col-span-2"><input className="input" value={pay.reference} onChange={(e) => setP("reference", e.target.value)} /></Field>
                    </div>
                  )}
                  <dl className="space-y-1.5 border-t border-line pt-3 text-sm">
                    <div className="flex justify-between"><dt>Invoice total</dt><dd className="tabular-nums">{inr(totals.total)}</dd></div>
                    {already > 0 && <div className="flex justify-between text-muted"><dt>Paid earlier</dt><dd className="tabular-nums">− {inr(already)}</dd></div>}
                    {now > 0 && <div className="flex justify-between text-ok"><dt>Paid now</dt><dd className="tabular-nums">− {inr(now)}</dd></div>}
                    <div className={`flex justify-between text-base font-semibold ${due > 0.5 ? "text-ember-strong" : due < -0.5 ? "text-danger" : "text-ok"}`}>
                      <dt>{due < -0.5 ? "Overpaid" : "Due"}</dt><dd className="tabular-nums">{due > 0.5 ? inr(due) : due < -0.5 ? inr(-due) : "Fully paid"}</dd>
                    </div>
                  </dl>
                  <p className="text-xs text-muted">Saved as a payment with its own receipt when you save the invoice. Leave it empty if nothing is paid yet.</p>
                </div>
              </Card>
            );
          })()}
        </div>
      </form>
    </Shell>
  );
}
