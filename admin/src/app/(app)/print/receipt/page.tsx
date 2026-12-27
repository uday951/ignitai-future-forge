"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";
import { DocPage, DocTitle, Label, Loading, OrgHeader, PrintBar, Signature } from "@/components/DocLayout";
import { supabase } from "@/lib/supabase";
import { amountInWords, fmtDate, num2 } from "@/lib/format";

function Inner() {
  const id = useSearchParams().get("id");
  const { org } = useAuth();
  const [p, setP] = useState<any>(null);
  useEffect(() => {
    supabase.from("payments").select("*, invoice:invoices(number, issue_date, total, amount_paid, client:clients(*))").eq("id", id).single().then(({ data }) => setP(data));
  }, [id]);
  if (!p) return <Loading />;
  const c = p.invoice.client;
  const settled = Number(p.amount) + Number(p.tds);
  const balance = Number(p.invoice.total) - Number(p.invoice.amount_paid);
  return (
    <>
      <PrintBar title={`Receipt ${p.receipt_number}`} />
      <DocPage org={org}>
        <OrgHeader org={org} right={<DocTitle title="Payment Receipt" rows={[["Receipt no.", p.receipt_number], ["Date", fmtDate(p.paid_on)]]} />} />
        <section className="mt-[10mm] rounded-[3mm] bg-[#F7F6F2] px-[8mm] py-[7mm]">
          <p className="text-[11pt] leading-relaxed">
            Received with thanks from <b className="text-[#10204A]">{c.company || c.name}</b> the sum of{" "}
            <b className="text-[#10204A]">₹{num2(p.amount)}</b> ({amountInWords(Number(p.amount))}) by <b>{p.method}</b>
            {p.reference ? <> (ref. {p.reference})</> : null} against invoice <b>{p.invoice.number}</b> dated {fmtDate(p.invoice.issue_date)}.
          </p>
        </section>
        <table className="mt-[8mm] w-[110mm] text-[10pt]">
          <tbody>
            <tr className="border-b border-[#E6E8EE]"><td className="py-[2mm] text-[#5E6679]">Amount received</td><td className="text-right tabular-nums">₹{num2(p.amount)}</td></tr>
            {Number(p.tds) > 0 && <tr className="border-b border-[#E6E8EE]"><td className="py-[2mm] text-[#5E6679]">TDS deducted by client</td><td className="text-right tabular-nums">₹{num2(p.tds)}</td></tr>}
            <tr className="border-b border-[#E6E8EE] font-semibold text-[#10204A]"><td className="py-[2mm]">Settled against invoice</td><td className="text-right tabular-nums">₹{num2(settled)}</td></tr>
            <tr><td className="py-[2mm] text-[#5E6679]">Invoice balance after this payment</td><td className="text-right tabular-nums">₹{num2(Math.max(0, balance))}</td></tr>
          </tbody>
        </table>
        {Number(p.tds) > 0 && <p className="mt-[4mm] text-[8.5pt] text-[#5E6679]">Please share Form 16A for the TDS deducted once it is filed.</p>}
        {p.notes && <div className="mt-[6mm]"><Label>Note</Label><p>{p.notes}</p></div>}
        <div className="flex-1" />
        <div className="flex justify-end"><Signature org={org} /></div>
      </DocPage>
    </>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
