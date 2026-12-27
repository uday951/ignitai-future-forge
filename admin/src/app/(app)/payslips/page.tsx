"use client";

import Link from "next/link";
import { Printer } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { fmtDate, inr, monthLabel, today } from "@/lib/format";

export default function PayslipsPage() {
  return (
    <AdminOnly>
      <Resource
        table="payslips"
        title="Payslips"
        singular="Payslip"
        select="*, person:people(full_name, kind)"
        order={{ column: "month" }}
        searchKeys={["person.full_name"]}
        intro={<p className="mb-4 max-w-2xl text-sm text-muted">Pick the 1st of the month for “Month”. Net pay is worked out automatically. For interns, put the stipend under Basic.</p>}
        fields={[
          { name: "person_id", label: "Person", type: "ref", ref: { table: "people", label: "full_name" }, required: true },
          { name: "month", label: "Month (1st of the month)", type: "date", required: true },
          { name: "basic", label: "Basic / stipend (₹)", type: "money", required: true },
          { name: "hra", label: "HRA (₹)", type: "money" },
          { name: "allowances", label: "Other allowances (₹)", type: "money" },
          { name: "deductions", label: "Deductions (₹)", type: "money", hint: "Leave without pay, advances, PT." },
          { name: "tds", label: "TDS (₹)", type: "money" },
          { name: "paid_on", label: "Paid on", type: "date" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        defaults={() => ({ month: today().slice(0, 8) + "01", hra: 0, allowances: 0, deductions: 0, tds: 0 })}
        columns={[
          { key: "person", label: "Person", render: (r) => <span className="font-medium text-ink">{r.person?.full_name}</span> },
          { key: "month", label: "Month", render: (r) => monthLabel(r.month) },
          { key: "net_pay", label: "Net pay", className: "tabular-nums", render: (r) => inr(r.net_pay) },
          { key: "paid_on", label: "Paid on", render: (r) => fmtDate(r.paid_on) },
        ]}
        rowActions={(r) => <Link className="icon-btn" aria-label="Print payslip" title="Print payslip" href={`/print/payslip/?id=${r.id}`} target="_blank"><Printer size={16} /></Link>}
      />
    </AdminOnly>
  );
}
