"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";
import { DocPage, DocTitle, Label, Loading, OrgHeader, PrintBar, Signature } from "@/components/DocLayout";
import { supabase } from "@/lib/supabase";
import { amountInWords, fmtDate, monthLabel, num2 } from "@/lib/format";

function Inner() {
  const id = useSearchParams().get("id");
  const { org } = useAuth();
  const [s, setS] = useState<any>(null);
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("payslips").select("*, person:people(*)").eq("id", id).single();
      setS(data);
      if (data) {
        const end = new Date(+data.month.slice(0, 4), +data.month.slice(5, 7), 0).getDate();
        const { data: att } = await supabase.from("attendance").select("status").eq("person_id", data.person_id).gte("day", data.month).lte("day", data.month.slice(0, 8) + String(end).padStart(2, "0"));
        if (att && att.length) setDays(att.reduce((n: number, a: any) => n + (a.status === "present" || a.status === "wfh" || a.status === "holiday" ? 1 : a.status === "half_day" ? 0.5 : 0), 0));
      }
    })();
  }, [id]);
  if (!s) return <Loading />;
  const p = s.person;
  const intern = p.kind === "intern";
  const earnings: [string, number][] = [[intern ? "Stipend" : "Basic", s.basic], ["House rent allowance", s.hra], ["Other allowances", s.allowances]];
  const deductions: [string, number][] = [["Deductions", s.deductions], ["TDS", s.tds]];
  const gross = earnings.reduce((a, [, v]) => a + Number(v), 0);
  const ded = deductions.reduce((a, [, v]) => a + Number(v), 0);
  return (
    <>
      <PrintBar title={`Payslip ${p.full_name} ${monthLabel(s.month)}`} />
      <DocPage org={org} footerNote="Computer-generated payslip; no signature required.">
        <OrgHeader org={org} right={<DocTitle title={intern ? "Stipend Slip" : "Payslip"} rows={[["Month", monthLabel(s.month)], ["Paid on", fmtDate(s.paid_on)]]} />} />
        <section className="mt-[8mm] grid grid-cols-3 gap-[6mm] rounded-[3mm] bg-[#F7F6F2] px-[6mm] py-[5mm] text-[9pt]">
          <div><Label>{intern ? "Intern" : "Employee"}</Label><p className="text-[11pt] font-semibold text-[#10204A]">{p.full_name}</p><p className="text-[#5E6679]">{p.designation}</p></div>
          <div><Label>Details</Label><p>Joined {fmtDate(p.start_date)}</p>{p.department && <p>{p.department}</p>}{p.pan && <p>PAN {p.pan}</p>}</div>
          <div><Label>Bank</Label><p>{p.bank_account ? `A/c ${p.bank_account}` : "—"}</p>{p.ifsc && <p>IFSC {p.ifsc}</p>}{days !== null && <p>Paid days {days}</p>}</div>
        </section>
        <div className="mt-[7mm] grid grid-cols-2 gap-[8mm] text-[9.5pt]">
          {[["Earnings", earnings, gross], ["Deductions", deductions, ded]].map(([t, list, sum]: any) => (
            <table key={t} className="w-full">
              <thead><tr className="bg-[#10204A] text-left text-[7.5pt] uppercase tracking-[0.08em] text-white"><th className="rounded-l-[1.5mm] px-[3mm] py-[2.5mm]">{t}</th><th className="rounded-r-[1.5mm] px-[3mm] py-[2.5mm] text-right">₹</th></tr></thead>
              <tbody>
                {list.filter(([, v]: any) => Number(v) > 0 || t === "Earnings").map(([k, v]: any) => <tr key={k} className="border-b border-[#E6E8EE]"><td className="px-[3mm] py-[2mm]">{k}</td><td className="px-[3mm] text-right tabular-nums">{num2(v)}</td></tr>)}
                <tr className="font-semibold"><td className="px-[3mm] py-[2mm]">Total {String(t).toLowerCase()}</td><td className="px-[3mm] text-right tabular-nums">{num2(sum)}</td></tr>
              </tbody>
            </table>
          ))}
        </div>
        <section className="mt-[8mm] flex items-center justify-between rounded-[3mm] border-2 border-[#10204A] px-[6mm] py-[4mm]">
          <div><Label>Net pay</Label><p className="text-[9pt] text-[#5E6679]">{amountInWords(Number(s.net_pay))}</p></div>
          <p className="text-[18pt] font-semibold tabular-nums text-[#10204A]">₹{num2(s.net_pay)}</p>
        </section>
        {s.notes && <p className="mt-[5mm] text-[9pt] text-[#5E6679]">{s.notes}</p>}
        <div className="flex-1" />
        <div className="flex justify-end"><Signature org={org} /></div>
      </DocPage>
    </>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
