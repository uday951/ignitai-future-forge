"use client";

import Link from "next/link";
import { ScrollText } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { Badge } from "@/components/ui";
import { fmtDate, inr } from "@/lib/format";

export default function PeoplePage() {
  return (
    <AdminOnly>
      <Resource
        table="people"
        title="Employees & interns"
        singular="Person"
        order={{ column: "full_name", ascending: true }}
        searchKeys={["full_name", "email", "phone", "designation", "college"]}
        filter={{ key: "kind", label: "Types", options: ["employee", "intern"] }}
        intro={<p className="mb-4 max-w-2xl text-sm text-muted">Add someone here to track their details, pay and letters. To give them a login, also invite their email under Team & access; the two link up by email automatically.</p>}
        fields={[
          { name: "full_name", label: "Full name", required: true },
          { name: "kind", label: "Type", type: "select", options: ["employee", "intern"], required: true },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "designation", label: "Role / designation", hint: "e.g. Frontend Developer Intern" },
          { name: "department", label: "Department / team" },
          { name: "start_date", label: "Start date", type: "date" },
          { name: "end_date", label: "End date", type: "date", hint: "Internship end, or last working day." },
          { name: "monthly_pay", label: "Monthly salary / stipend (₹)", type: "money" },
          { name: "status", label: "Status", type: "select", options: ["active", "completed", "left"], required: true },
          { name: "mentor", label: "Reporting to / mentor" },
          { name: "college", label: "College (interns)" },
          { name: "pan", label: "PAN" },
          { name: "bank_account", label: "Bank account number" },
          { name: "ifsc", label: "IFSC" },
          { name: "emergency_contact", label: "Emergency contact" },
          { name: "address", label: "Address", type: "textarea" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        defaults={() => ({ kind: "intern", status: "active", monthly_pay: 0 })}
        columns={[
          { key: "full_name", label: "Name", render: (r) => <><p className="font-medium text-ink">{r.full_name}</p><p className="text-xs text-muted">{r.designation || r.email}</p></> },
          { key: "kind", label: "Type", render: (r) => <span className="capitalize">{r.kind}</span> },
          { key: "start_date", label: "Period", render: (r) => `${fmtDate(r.start_date)} → ${r.end_date ? fmtDate(r.end_date) : "now"}` },
          { key: "monthly_pay", label: "Monthly", render: (r) => (Number(r.monthly_pay) ? inr(r.monthly_pay) : "Unpaid") },
          { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
          { key: "profile_id", label: "Login", render: (r) => (r.profile_id ? <span className="text-ok">Linked</span> : <span className="text-muted">None</span>) },
        ]}
        rowActions={(r) => <Link className="icon-btn" title="Letters" aria-label="Letters" href={`/letters/?person=${r.id}`}><ScrollText size={16} /></Link>}
      />
    </AdminOnly>
  );
}
