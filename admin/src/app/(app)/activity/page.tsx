"use client";

import { useEffect, useState } from "react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Empty } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDateTime } from "@/lib/format";

export default function ActivityPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [table, setTable] = useState("");
  const [page, setPage] = useState(0);

  useEffect(() => {
    let q = supabase.from("activity_log").select("*").order("at", { ascending: false }).range(page * 100, page * 100 + 99);
    if (table) q = q.eq("table_name", table);
    q.then(({ data }) => setRows(data ?? []));
  }, [table, page]);

  const tables = ["clients", "leads", "projects", "quotations", "invoices", "payments", "expenses", "people", "attendance", "leaves", "payslips", "tasks", "work_logs", "renewals", "documents", "team_invites", "profiles", "org_settings"];

  return (
    <AdminOnly>
      <Shell title="Activity log">
        <p className="mb-4 max-w-2xl text-sm text-muted">Every add, edit and delete across the dashboard, with who did it. This log can't be edited or deleted from the app.</p>
        <select className="input mb-4 w-auto" value={table} onChange={(e) => { setTable(e.target.value); setPage(0); }} aria-label="Area">
          <option value="">Everything</option>
          {tables.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          {!rows ? <p className="p-6 text-muted">Loading…</p> : rows.length === 0 ? <Empty text="No activity." /> : (
            <table className="table">
              <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Area</th><th>Item</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="whitespace-nowrap">{fmtDateTime(r.at)}</td>
                    <td>{r.actor_email ?? "system"}</td>
                    <td><Badge value={r.action === "insert" ? "added" : r.action === "update" ? "edited" : "deleted"} /></td>
                    <td className="capitalize">{r.table_name.replace(/_/g, " ")}</td>
                    <td className="max-w-xs truncate">{r.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn" disabled={page === 0} onClick={() => setPage(page - 1)}>Newer</button>
          <button className="btn" disabled={(rows?.length ?? 0) < 100} onClick={() => setPage(page + 1)}>Older</button>
        </div>
      </Shell>
    </AdminOnly>
  );
}
