"use client";

import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { daysBetween, fmtDate, inr, today } from "@/lib/format";

export default function RenewalsPage() {
  return (
    <AdminOnly>
      <Resource
        table="renewals"
        title="Renewals"
        singular="Renewal"
        select="*, client:clients(name, company)"
        order={{ column: "expires_on", ascending: true }}
        searchKeys={["name", "provider", "client.name", "client.company"]}
        filter={{ key: "item", label: "Types", options: ["domain", "hosting", "ssl", "amc", "email", "other"] }}
        intro={<p className="mb-4 max-w-2xl text-sm text-muted">Domains, hosting and maintenance contracts you manage for clients. Anything expiring within 30 days shows on the dashboard.</p>}
        fields={[
          { name: "name", label: "What", required: true, hint: "e.g. clientsite.in or Hostinger Business plan" },
          { name: "item", label: "Type", type: "select", options: ["domain", "hosting", "ssl", "amc", "email", "other"], required: true },
          { name: "client_id", label: "Client", type: "ref", ref: { table: "clients", label: "name" } },
          { name: "provider", label: "Provider", hint: "GoDaddy, Hostinger, Render…" },
          { name: "expires_on", label: "Expires on", type: "date", required: true },
          { name: "amount", label: "Renewal charge to client (₹)", type: "money" },
          { name: "auto_renew", label: "Auto-renews", type: "bool" },
          { name: "notes", label: "Notes", type: "textarea" },
        ]}
        defaults={() => ({ item: "domain", auto_renew: false })}
        columns={[
          { key: "name", label: "Item", render: (r) => <><p className="font-medium text-ink">{r.name}</p><p className="text-xs capitalize text-muted">{r.item} · {r.provider || "—"}</p></> },
          { key: "client", label: "Client", render: (r) => r.client?.company || r.client?.name || "Internal" },
          { key: "expires_on", label: "Expires", render: (r) => {
            const left = daysBetween(today(), r.expires_on);
            return <span className={left < 0 ? "text-danger" : left <= 30 ? "text-warn" : ""}>{fmtDate(r.expires_on)} · {left < 0 ? `${-left}d ago` : `${left}d`}</span>;
          } },
          { key: "amount", label: "Charge", render: (r) => (r.amount ? inr(r.amount) : "—") },
          { key: "auto_renew", label: "Auto", render: (r) => (r.auto_renew ? "Yes" : "No") },
        ]}
      />
    </AdminOnly>
  );
}
