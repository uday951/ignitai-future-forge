"use client";

import { Check, X } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Resource } from "@/components/Resource";
import { Badge, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { daysBetween, fmtDate, today } from "@/lib/format";

async function decide(id: string, status: string) {
  const { error } = await supabase.from("leaves").update({ status }).eq("id", id);
  if (error) toast(error.message, "error");
  else { toast(`Leave ${status}`); location.reload(); }
}

export default function LeavesPage() {
  return (
    <AdminOnly>
      <Resource
        table="leaves"
        title="Leave"
        singular="Leave"
        select="*, person:people(full_name)"
        order={{ column: "from_date" }}
        searchKeys={["person.full_name", "reason"]}
        filter={{ key: "status", label: "Statuses", options: ["pending", "approved", "rejected"] }}
        fields={[
          { name: "person_id", label: "Person", type: "ref", ref: { table: "people", label: "full_name" }, required: true },
          { name: "type", label: "Type", type: "select", options: ["casual", "sick", "unpaid", "other"], required: true },
          { name: "from_date", label: "From", type: "date", required: true },
          { name: "to_date", label: "To", type: "date", required: true },
          { name: "status", label: "Status", type: "select", options: ["pending", "approved", "rejected"], required: true },
          { name: "reason", label: "Reason", type: "textarea" },
        ]}
        defaults={() => ({ type: "casual", status: "approved", from_date: today(), to_date: today() })}
        columns={[
          { key: "person", label: "Person", render: (r) => <span className="font-medium text-ink">{r.person?.full_name}</span> },
          { key: "from_date", label: "Dates", render: (r) => `${fmtDate(r.from_date)} → ${fmtDate(r.to_date)} (${daysBetween(r.from_date, r.to_date) + 1}d)` },
          { key: "type", label: "Type", render: (r) => <span className="capitalize">{r.type}</span> },
          { key: "reason", label: "Reason" },
          { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
        ]}
        rowActions={(r) => r.status === "pending" ? (
          <>
            <button className="icon-btn hover:text-ok" aria-label="Approve" title="Approve" onClick={() => decide(r.id, "approved")}><Check size={16} /></button>
            <button className="icon-btn hover:text-danger" aria-label="Reject" title="Reject" onClick={() => decide(r.id, "rejected")}><X size={16} /></button>
          </>
        ) : null}
      />
    </AdminOnly>
  );
}
