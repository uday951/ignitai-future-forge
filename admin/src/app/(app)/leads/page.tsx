"use client";

import { MessageCircle } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { Badge } from "@/components/ui";
import { fmtDate, inr, today } from "@/lib/format";

const STATUSES = ["new", "talking", "quoted", "won", "lost"];

export default function LeadsPage() {
  return (
    <AdminOnly>
      <Resource
        table="leads"
        title="Leads"
        singular="Lead"
        order={{ column: "created_at" }}
        searchKeys={["name", "company", "phone", "email", "service", "source"]}
        filter={{ key: "status", label: "Statuses", options: STATUSES }}
        fields={[
          { name: "name", label: "Name", required: true },
          { name: "company", label: "Company" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "email", label: "Email", type: "email" },
          { name: "source", label: "Source", type: "select", options: ["Website", "WhatsApp", "Google", "Instagram", "LinkedIn", "Referral", "Cold outreach", "Other"] },
          { name: "service", label: "Service wanted", type: "select", options: ["Website", "E-commerce", "Web app", "Mobile app", "Software / ERP / CRM", "AI / automation", "SEO", "Maintenance", "Other"] },
          { name: "budget", label: "Budget (₹)", type: "money" },
          { name: "status", label: "Status", type: "select", options: STATUSES, required: true },
          { name: "next_follow_up", label: "Next follow-up", type: "date" },
          { name: "client_id", label: "Linked client (once won)", type: "ref", ref: { table: "clients", label: "name" } },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        defaults={() => ({ status: "new", source: "Website", next_follow_up: today() })}
        columns={[
          { key: "name", label: "Lead", render: (r) => <><p className="font-medium text-ink">{r.name}</p><p className="text-xs text-muted">{r.company || r.phone}</p></> },
          { key: "service", label: "Wants" },
          { key: "budget", label: "Budget", render: (r) => (r.budget ? inr(r.budget) : "—") },
          { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
          { key: "next_follow_up", label: "Follow up", render: (r) => <span className={r.next_follow_up && r.next_follow_up < today() && !["won", "lost"].includes(r.status) ? "text-danger" : ""}>{fmtDate(r.next_follow_up)}</span> },
          { key: "source", label: "Source" },
        ]}
        rowActions={(r) => r.phone ? (
          <a className="icon-btn" aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener" href={`https://wa.me/${r.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`}><MessageCircle size={16} /></a>
        ) : null}
      />
    </AdminOnly>
  );
}
