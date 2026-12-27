"use client";

import { Download } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource, openFile } from "@/components/Resource";
import { Badge } from "@/components/ui";
import { fmtDate } from "@/lib/format";

const CATS = ["id_proof", "agreement", "nda", "offer_letter", "certificate", "bill", "other"];

export default function DocumentsPage() {
  return (
    <AdminOnly>
      <Resource
        table="documents"
        title="Documents"
        singular="Document"
        select="*, person:people(full_name), client:clients(name)"
        searchKeys={["title", "person.full_name", "client.name"]}
        filter={{ key: "category", label: "Categories", options: CATS }}
        intro={<p className="mb-4 max-w-2xl text-sm text-muted">Signed copies and IDs, stored privately. Files attached to a person are visible to that person when they sign in; everything else is admin-only.</p>}
        fields={[
          { name: "title", label: "Title", required: true },
          { name: "category", label: "Category", type: "select", options: CATS, required: true },
          { name: "person_id", label: "Person", type: "ref", ref: { table: "people", label: "full_name" } },
          { name: "client_id", label: "Client", type: "ref", ref: { table: "clients", label: "name" } },
          { name: "project_id", label: "Project", type: "ref", ref: { table: "projects", label: "name" } },
          { name: "file_path", label: "File", type: "file", required: true, folder: (f) => (f.person_id ? `people/${f.person_id}` : f.client_id ? `clients/${f.client_id}` : "company") },
        ]}
        defaults={() => ({ category: "agreement" })}
        columns={[
          { key: "title", label: "Title", render: (r) => <span className="font-medium text-ink">{r.title}</span> },
          { key: "category", label: "Category", render: (r) => <Badge value={r.category} /> },
          { key: "who", label: "Belongs to", render: (r) => r.person?.full_name || r.client?.name || "Company" },
          { key: "created_at", label: "Added", render: (r) => fmtDate(r.created_at) },
        ]}
        rowActions={(r) => <button className="icon-btn" aria-label="Open" title="Open" onClick={() => openFile(r.file_path)}><Download size={16} /></button>}
      />
    </AdminOnly>
  );
}
