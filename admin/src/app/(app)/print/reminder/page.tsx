"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";
import { DocPage, Label, Loading, OrgHeader, PrintBar, Signature, UpiQr } from "@/components/DocLayout";
import { supabase } from "@/lib/supabase";
import { daysBetween, fmtDate, num2, today } from "@/lib/format";

function Inner() {
  const id = useSearchParams().get("id");
  const { org } = useAuth();
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    supabase.from("invoices").select("*, client:clients(*)").eq("id", id).single().then(({ data }) => setD(data));
  }, [id]);
  if (!d) return <Loading />;
  const c = d.client;
  const bal = Number(d.total) - Number(d.amount_paid);
  const late = d.due_date ? daysBetween(d.due_date, today()) : 0;
  return (
    <>
      <PrintBar title={`Reminder ${d.number}`} />
      <DocPage org={org}>
        <OrgHeader org={org} />
        <div className="mt-[12mm] flex justify-between text-[10pt]">
          <div><p className="font-semibold">{c.company || c.name}</p>{c.company && <p>Attn: {c.name}</p>}{c.address && <p className="whitespace-pre-line text-[#5E6679]">{c.address}</p>}</div>
          <p>{fmtDate(today())}</p>
        </div>
        <p className="mt-[10mm] text-[12pt] font-semibold text-[#10204A]">Payment reminder: invoice {d.number}</p>
        <div className="mt-[6mm] space-y-[4mm] text-[10.5pt] leading-relaxed">
          <p>Dear {c.name?.split(" ")[0] || "Sir/Madam"},</p>
          <p>
            This is a friendly reminder that invoice <b>{d.number}</b> dated {fmtDate(d.issue_date)} has a balance of <b>₹{num2(bal)}</b>
            {d.due_date ? <>, which {late > 0 ? <>was due on {fmtDate(d.due_date)} ({late} days ago)</> : <>is due on {fmtDate(d.due_date)}</>}</> : null}.
          </p>
          <p>If you have already made the payment, thank you, and please share the transaction reference so we can match it. If anything on the invoice needs clarifying, just reply and we'll sort it out.</p>
        </div>
        <section className="mt-[8mm] flex gap-[6mm] rounded-[3mm] bg-[#F7F6F2] px-[6mm] py-[5mm] text-[9.5pt]">
          {org.upi_id && <UpiQr upi={org.upi_id} name={org.legal_name} amount={bal} note={d.number} />}
          <div>
            <Label>Payment details</Label>
            {org.account_number && <p>{org.account_name || org.legal_name} · A/c {org.account_number} · IFSC {org.ifsc}</p>}
            {org.upi_id && <p>UPI {org.upi_id}</p>}
            <p className="mt-1 text-[#5E6679]">Please mention {d.number} with the payment.</p>
          </div>
        </section>
        <p className="mt-[8mm] text-[10.5pt]">Warm regards,</p>
        <div className="flex-1" />
        <Signature org={org} />
      </DocPage>
    </>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
