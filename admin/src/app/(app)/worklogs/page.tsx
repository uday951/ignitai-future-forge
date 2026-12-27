"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Empty, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDate, today } from "@/lib/format";

export default function WorkLogsPage() {
  const { isAdmin, profile } = useAuth();
  const [logs, setLogs] = useState<any[] | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [people, setPeople] = useState<any[]>([]);
  const [who, setWho] = useState("");
  const [f, setF] = useState({ log_date: today(), hours: "8", project_id: "", summary: "" });

  async function load() {
    let q = supabase.from("work_logs").select("*, project:projects(name), person:profiles(full_name, email)").order("log_date", { ascending: false }).order("created_at", { ascending: false }).limit(300);
    if (!isAdmin) q = q.eq("user_id", profile.id);
    const { data } = await q;
    setLogs(data ?? []);
  }
  useEffect(() => {
    load();
    supabase.from("projects").select("id, name").order("name").then(({ data }) => setProjects(data ?? []));
    if (isAdmin) supabase.from("profiles").select("id, full_name, email").order("full_name").then(({ data }) => setPeople(data ?? []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("work_logs").insert({ log_date: f.log_date, hours: Number(f.hours), project_id: f.project_id || null, summary: f.summary });
    if (error) return toast(error.message, "error");
    toast("Logged");
    setF({ ...f, summary: "" });
    load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this log entry?")) return;
    await supabase.from("work_logs").delete().eq("id", id);
    load();
  }

  const shown = (logs ?? []).filter((l) => !who || l.user_id === who);
  const hours = shown.reduce((s, l) => s + Number(l.hours), 0);

  return (
    <Shell title="Work logs">
      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Log your work">
          <form onSubmit={add} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Date"><input className="input" type="date" value={f.log_date} max={today()} onChange={(e) => setF({ ...f, log_date: e.target.value })} /></Field>
              <Field label="Hours"><input className="input" type="number" step="0.5" min="0" max="24" value={f.hours} onChange={(e) => setF({ ...f, hours: e.target.value })} /></Field>
            </div>
            <Field label="Project">
              <select className="input" value={f.project_id} onChange={(e) => setF({ ...f, project_id: e.target.value })}>
                <option value="">General / learning</option>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </Field>
            <Field label="What did you do?" required hint="Short points: what you finished, what's blocked, what's next.">
              <textarea className="input min-h-32" required value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} />
            </Field>
            <button className="btn btn-primary w-full">Save log</button>
          </form>
        </Card>
        <Card
          title={`${isAdmin ? "Team logs" : "Your logs"} · ${hours} h`}
          className="xl:col-span-2"
          action={isAdmin && (
            <select className="input min-h-9 w-auto" value={who} onChange={(e) => setWho(e.target.value)} aria-label="Person">
              <option value="">Everyone</option>
              {people.map((p) => <option key={p.id} value={p.id}>{p.full_name || p.email}</option>)}
            </select>
          )}
        >
          {!logs ? <p className="text-muted">Loading…</p> : shown.length === 0 ? <Empty text="No logs yet." /> : (
            <ul className="divide-y divide-line">
              {shown.map((l) => (
                <li key={l.id} className="flex gap-4 py-3 text-sm">
                  <div className="w-28 shrink-0">
                    <p className="font-medium text-ink">{fmtDate(l.log_date)}</p>
                    <p className="text-xs text-muted">{l.hours} h</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    {isAdmin && <p className="text-xs font-semibold text-ink">{l.person?.full_name || l.person?.email}</p>}
                    <p className="text-xs text-muted">{l.project?.name ?? "General"}</p>
                    <p className="mt-1 whitespace-pre-line">{l.summary}</p>
                  </div>
                  {(isAdmin || l.user_id === profile.id) && (
                    <button className="icon-btn hover:text-danger" aria-label="Delete" onClick={() => remove(l.id)}><Trash2 size={16} /></button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </Shell>
  );
}
