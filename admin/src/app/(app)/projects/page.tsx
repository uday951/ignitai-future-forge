"use client";

import Link from "next/link";
import { ListChecks, ScrollText } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { Badge } from "@/components/ui";
import { fmtDate, inr } from "@/lib/format";

const STATUSES = ["planning", "active", "on_hold", "completed", "cancelled"];

export default function ProjectsPage() {
  return (
    <AdminOnly>
      <Resource
        table="projects"
        title="Projects"
        singular="Project"
        select="*, client:clients(name, company)"
        searchKeys={["name", "client.name", "client.company"]}
        filter={{ key: "status", label: "Statuses", options: STATUSES }}
        fields={[
          { name: "name", label: "Project name", required: true },
          { name: "client_id", label: "Client", type: "ref", ref: { table: "clients", label: "name" } },
          { name: "status", label: "Status", type: "select", options: STATUSES, required: true },
          { name: "budget", label: "Budget (₹)", type: "money" },
          { name: "start_date", label: "Start date", type: "date" },
          { name: "due_date", label: "Due date", type: "date" },
          { name: "description", label: "Scope / description", type: "textarea", hint: "Used in the service agreement and work order." },
        ]}
        defaults={() => ({ status: "planning" })}
        columns={[
          { key: "name", label: "Project", render: (r) => <><p className="font-medium text-ink">{r.name}</p><p className="text-xs text-muted">{r.client?.company || r.client?.name || "Internal"}</p></> },
          { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
          { key: "budget", label: "Budget", render: (r) => (r.budget ? inr(r.budget) : "—") },
          { key: "due_date", label: "Due", render: (r) => fmtDate(r.due_date) },
        ]}
        rowActions={(r) => (
          <>
            <Link className="icon-btn" title="Tasks" aria-label="Tasks" href={`/tasks/?project=${r.id}`}><ListChecks size={16} /></Link>
            <Link className="icon-btn" title="Agreement & work order" aria-label="Agreement" href={`/letters/?project=${r.id}`}><ScrollText size={16} /></Link>
          </>
        )}
      />
    </AdminOnly>
  );
}
