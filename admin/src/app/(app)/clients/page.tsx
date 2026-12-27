"use client";

import Link from "next/link";
import { FileText, Receipt, Wallet } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { STATES } from "@/lib/gst";

export default function ClientsPage() {
  return (
    <AdminOnly>
      <Resource
        table="clients"
        title="Clients"
        singular="Client"
        order={{ column: "name", ascending: true }}
        searchKeys={["name", "company", "email", "phone", "city", "gstin"]}
        fields={[
          { name: "name", label: "Contact name", required: true },
          { name: "company", label: "Company / business name" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "gstin", label: "GSTIN", hint: "Leave empty if the client is not GST-registered." },
          { name: "country", label: "Country", required: true },
          { name: "address", label: "Billing address", type: "textarea" },
          { name: "city", label: "City" },
          { name: "state_code", label: "State (place of supply)", type: "select", options: STATES.map(([v, l]) => ({ value: v, label: `${v} · ${l}` })) },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        defaults={() => ({ country: "India", state_code: "36" })}
        columns={[
          { key: "name", label: "Name", render: (r) => <><p className="font-medium text-ink">{r.company || r.name}</p>{r.company && <p className="text-xs text-muted">{r.name}</p>}</> },
          { key: "phone", label: "Contact", render: (r) => <><p>{r.phone || "—"}</p><p className="text-xs text-muted">{r.email}</p></> },
          { key: "city", label: "City" },
          { key: "gstin", label: "GSTIN", className: "font-mono text-xs" },
        ]}
        rowActions={(r) => (
          <>
            <Link className="icon-btn" title="New quotation" aria-label="New quotation" href={`/quotes/edit/?client=${r.id}`}><FileText size={16} /></Link>
            <Link className="icon-btn" title="New invoice" aria-label="New invoice" href={`/invoices/edit/?client=${r.id}`}><Receipt size={16} /></Link>
            <Link className="icon-btn" title="Record payment" aria-label="Record payment" href={`/payments/?client=${r.id}`}><Wallet size={16} /></Link>
          </>
        )}
      />
    </AdminOnly>
  );
}
