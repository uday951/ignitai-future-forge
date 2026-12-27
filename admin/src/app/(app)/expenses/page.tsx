"use client";

import { Paperclip } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource, openFile } from "@/components/Resource";
import { Badge } from "@/components/ui";
import { fmtDate, inr, today } from "@/lib/format";

const CATS = ["Hosting", "Domains", "Tools", "Salaries", "Stipends", "Marketing", "Travel", "Office", "Taxes", "Other"];

export default function ExpensesPage() {
  return (
    <AdminOnly>
      <Resource
        table="expenses"
        title="Expenses"
        singular="Expense"
        select="*, project:projects(name)"
        order={{ column: "spent_on" }}
        searchKeys={["vendor", "description", "category"]}
        filter={{ key: "category", label: "Categories", options: CATS }}
        fields={[
          { name: "spent_on", label: "Date", type: "date", required: true },
          { name: "category", label: "Category", type: "select", options: CATS, required: true },
          { name: "amount", label: "Amount paid (₹)", type: "money", required: true, hint: "Total including GST." },
          { name: "gst_amount", label: "GST in that amount (₹)", type: "money", hint: "For input tax credit, if the bill shows GST." },
          { name: "vendor", label: "Paid to" },
          { name: "paid_via", label: "Paid via", type: "select", options: ["UPI", "Card", "Bank transfer", "Cash", "Other"] },
          { name: "project_id", label: "Project (if billable)", type: "ref", ref: { table: "projects", label: "name" } },
          { name: "description", label: "What for", type: "textarea" },
          { name: "receipt_path", label: "Bill / receipt", type: "file", folder: "expenses" },
        ]}
        defaults={() => ({ spent_on: today(), category: "Tools", gst_amount: 0 })}
        columns={[
          { key: "spent_on", label: "Date", render: (r) => fmtDate(r.spent_on) },
          { key: "vendor", label: "Paid to", render: (r) => <><p className="font-medium text-ink">{r.vendor || "—"}</p><p className="text-xs text-muted">{r.description}</p></> },
          { key: "category", label: "Category", render: (r) => <Badge value={r.category} /> },
          { key: "project", label: "Project", render: (r) => r.project?.name ?? "—" },
          { key: "amount", label: "Amount", className: "text-right tabular-nums", render: (r) => inr(r.amount) },
        ]}
        rowActions={(r) => r.receipt_path ? <button className="icon-btn" aria-label="Open bill" title="Open bill" onClick={() => openFile(r.receipt_path)}><Paperclip size={16} /></button> : null}
      />
    </AdminOnly>
  );
}
