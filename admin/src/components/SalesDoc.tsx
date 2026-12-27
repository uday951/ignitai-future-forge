"use client";

import { DocPage, DocTitle, Label, OrgHeader, Signature, UpiQr } from "./DocLayout";
import { amountInWords, fmtDate, num2 } from "@/lib/format";
import { lineAmount, stateName, type LineItem } from "@/lib/gst";

type Kind = "quote" | "invoice" | "proforma" | "credit_note";

function titleFor(kind: Kind, org: any) {
  if (kind === "quote") return "Quotation";
  if (kind === "proforma") return "Proforma Invoice";
  if (kind === "credit_note") return "Credit Note";
  return org.gst_registered ? "Tax Invoice" : "Invoice";
}

/** Quotation, invoice, proforma invoice or credit note on Ignivance letterhead. */
export function SalesDoc({ kind, doc, client, org, refNumber }: { kind: Kind; doc: any; client: any; org: any; refNumber?: string }) {
  const items: LineItem[] = doc.items ?? [];
  const gross = items.reduce((s, it) => s + lineAmount(it), 0);
  const isQuote = kind === "quote";
  const half = Number(doc.gst_rate) / 2;
  const tax = isQuote ? Number(doc.tax_total) : Number(doc.cgst) + Number(doc.sgst) + Number(doc.igst);
  const cgst = isQuote ? (doc.tax_mode === "intra" ? tax / 2 : 0) : Number(doc.cgst);
  const sgst = isQuote ? (doc.tax_mode === "intra" ? tax - tax / 2 : 0) : Number(doc.sgst);
  const igst = isQuote ? (doc.tax_mode === "inter" ? tax : 0) : Number(doc.igst);
  const balance = Number(doc.total) - Number(doc.amount_paid ?? 0);
  const showPay = (kind === "invoice" || kind === "proforma") && balance > 0 && doc.status !== "cancelled";
  const clientIndia = !client.country || client.country.toLowerCase() === "india";

  const rows: [string, React.ReactNode][] = [
    [isQuote ? "Quotation no." : kind === "credit_note" ? "Credit note no." : "Invoice no.", doc.number],
    ["Date", fmtDate(doc.issue_date)],
  ];
  if (isQuote && doc.valid_until) rows.push(["Valid until", fmtDate(doc.valid_until)]);
  if (!isQuote && kind !== "credit_note" && doc.due_date) rows.push(["Due date", fmtDate(doc.due_date)]);
  if (refNumber) rows.push(["Against invoice", refNumber]);
  if (!isQuote && org.gst_registered) rows.push(["Place of supply", `${stateName(doc.place_of_supply)} (${doc.place_of_supply})`]);

  return (
    <DocPage org={org}>
      <OrgHeader org={org} right={<DocTitle title={titleFor(kind, org)} rows={rows} />} />

      {doc.status === "cancelled" && (
        <p className="mt-4 rounded border border-[#B42318] px-3 py-1 text-center text-[9pt] font-semibold uppercase tracking-widest text-[#B42318]">Cancelled</p>
      )}

      <section className="mt-[8mm] grid grid-cols-2 gap-[8mm] rounded-[3mm] bg-[#F7F6F2] px-[6mm] py-[5mm]">
        <div>
          <Label>{isQuote ? "Prepared for" : "Billed to"}</Label>
          <p className="text-[11pt] font-semibold text-[#10204A]">{client.company || client.name}</p>
          {client.company && <p>Attn: {client.name}</p>}
          {client.address && <p className="whitespace-pre-line text-[8.5pt] text-[#5E6679]">{client.address}</p>}
          <p className="text-[8.5pt] text-[#5E6679]">
            {[client.city, clientIndia ? stateName(client.state_code) : client.country].filter(Boolean).join(", ")}
            {clientIndia && client.state_code ? ` (State code ${client.state_code})` : ""}
          </p>
          {client.gstin && <p className="mt-1 font-mono text-[8.5pt]">GSTIN {client.gstin}</p>}
          {[client.phone, client.email].filter(Boolean).length > 0 && <p className="text-[8.5pt] text-[#5E6679]">{[client.phone, client.email].filter(Boolean).join(" · ")}</p>}
        </div>
        <div>
          {isQuote && doc.subject ? (
            <>
              <Label>Subject</Label>
              <p className="text-[11pt] font-semibold text-[#10204A]">{doc.subject}</p>
            </>
          ) : kind === "proforma" ? (
            <>
              <Label>Note</Label>
              <p className="text-[8.5pt] text-[#5E6679]">This is a proforma invoice requesting payment. It is not a tax invoice; the tax invoice is issued on receipt of payment.</p>
            </>
          ) : kind === "credit_note" ? (
            <>
              <Label>Reason</Label>
              <p className="text-[8.5pt]">{doc.notes || "Adjustment against the original invoice."}</p>
            </>
          ) : (
            <>
              <Label>Payment status</Label>
              <p className="text-[11pt] font-semibold text-[#10204A]">{balance <= 0.5 ? "Paid in full" : `₹${num2(balance)} due`}</p>
              {doc.due_date && balance > 0.5 && <p className="text-[8.5pt] text-[#5E6679]">Please pay by {fmtDate(doc.due_date)}</p>}
            </>
          )}
        </div>
      </section>

      <table className="mt-[7mm] w-full text-[9pt]">
        <thead>
          <tr className="bg-[#10204A] text-left text-[7.5pt] uppercase tracking-[0.08em] text-white">
            <th className="w-[8mm] rounded-l-[1.5mm] py-[2.5mm] pl-[3mm] font-semibold">#</th>
            <th className="py-[2.5mm] font-semibold">Description</th>
            <th className="w-[18mm] py-[2.5mm] font-semibold">SAC</th>
            <th className="w-[12mm] py-[2.5mm] text-right font-semibold">Qty</th>
            <th className="w-[26mm] py-[2.5mm] text-right font-semibold">Rate (₹)</th>
            <th className="w-[28mm] rounded-r-[1.5mm] py-[2.5mm] pr-[3mm] text-right font-semibold">Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={i} className="border-b border-[#E6E8EE] align-top">
              <td className="py-[2.5mm] pl-[3mm] text-[#5E6679]">{i + 1}</td>
              <td className="whitespace-pre-line py-[2.5mm] pr-[3mm]">{it.description}</td>
              <td className="py-[2.5mm] text-[#5E6679]">{it.sac}</td>
              <td className="py-[2.5mm] text-right">{it.qty}</td>
              <td className="py-[2.5mm] text-right tabular-nums">{num2(it.rate)}</td>
              <td className="py-[2.5mm] pr-[3mm] text-right tabular-nums">{num2(lineAmount(it))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="mt-[5mm] flex gap-[8mm]">
        <div className="flex-1 text-[8.5pt]">
          <Label>Amount in words</Label>
          <p className="font-medium">{amountInWords(Number(doc.total))}</p>
          {doc.tax_mode === "export" && (
            <p className="mt-2 text-[8pt] text-[#5E6679]">Supply meant for export under Letter of Undertaking{org.lut_number ? ` (ARN ${org.lut_number})` : ""} without payment of integrated tax.</p>
          )}
          {org.gst_registered && doc.tax_mode !== "none" && !isQuote && <p className="mt-2 text-[8pt] text-[#5E6679]">Tax payable on reverse charge: No</p>}
        </div>
        <table className="w-[72mm] text-[9pt]">
          <tbody>
            <tr><td className="py-[1mm] text-[#5E6679]">Sub-total</td><td className="text-right tabular-nums">{num2(gross)}</td></tr>
            {Number(doc.discount) > 0 && <tr><td className="py-[1mm] text-[#5E6679]">Discount</td><td className="text-right tabular-nums">− {num2(doc.discount)}</td></tr>}
            <tr><td className="py-[1mm] text-[#5E6679]">Taxable value</td><td className="text-right tabular-nums">{num2(doc.subtotal)}</td></tr>
            {cgst > 0 && <tr><td className="py-[1mm] text-[#5E6679]">CGST @ {half}%</td><td className="text-right tabular-nums">{num2(cgst)}</td></tr>}
            {sgst > 0 && <tr><td className="py-[1mm] text-[#5E6679]">SGST @ {half}%</td><td className="text-right tabular-nums">{num2(sgst)}</td></tr>}
            {igst > 0 && <tr><td className="py-[1mm] text-[#5E6679]">IGST @ {doc.gst_rate}%</td><td className="text-right tabular-nums">{num2(igst)}</td></tr>}
            <tr className="border-t-2 border-[#10204A] text-[11pt] font-semibold text-[#10204A]">
              <td className="pt-[2mm]">Total</td><td className="pt-[2mm] text-right tabular-nums">₹{num2(doc.total)}</td>
            </tr>
            {kind === "invoice" && Number(doc.amount_paid) > 0 && (
              <>
                <tr><td className="py-[1mm] text-[#5E6679]">Paid</td><td className="text-right tabular-nums">− {num2(doc.amount_paid)}</td></tr>
                <tr className="font-semibold text-[#D2400E]"><td>Balance due</td><td className="text-right tabular-nums">₹{num2(Math.max(0, balance))}</td></tr>
              </>
            )}
          </tbody>
        </table>
      </section>

      <div className="flex-1" />

      <section className="mt-[8mm] grid grid-cols-[1fr_auto] gap-[8mm] border-t border-[#E6E8EE] pt-[5mm] text-[8.5pt]">
        <div className="space-y-[4mm]">
          {(showPay || isQuote) && (org.account_number || org.upi_id) && (
            <div className="flex gap-[5mm]">
              {org.upi_id && showPay && <UpiQr upi={org.upi_id} name={org.legal_name} amount={balance} note={doc.number} />}
              <div>
                <Label>How to pay</Label>
                {org.account_number && (
                  <p className="leading-snug">
                    {org.account_name || org.legal_name}<br />
                    A/c {org.account_number} · IFSC {org.ifsc}<br />
                    {org.bank_name}
                  </p>
                )}
                {org.upi_id && <p className="mt-1">UPI <span className="font-medium">{org.upi_id}</span>{showPay ? " · scan to pay" : ""}</p>}
              </div>
            </div>
          )}
          {doc.notes && kind !== "credit_note" && (
            <div><Label>Note</Label><p className="whitespace-pre-line">{doc.notes}</p></div>
          )}
          {doc.terms && (
            <div><Label>Terms</Label><p className="whitespace-pre-line text-[8pt] text-[#5E6679]">{doc.terms}</p></div>
          )}
          {isQuote && (
            <div className="pt-[2mm]">
              <Label>Accepted by client</Label>
              <p className="mt-[10mm] w-[60mm] border-t border-[#C8CDD8] pt-1 text-[#5E6679]">Signature, name & date</p>
            </div>
          )}
        </div>
        <div className="self-end"><Signature org={org} /></div>
      </section>
    </DocPage>
  );
}
