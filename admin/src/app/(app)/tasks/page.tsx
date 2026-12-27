"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Star, Trash2, X } from "lucide-react";
import { useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { cls, fmtDate, today } from "@/lib/format";

const COLS = [
  { key: "todo", label: "To do" },
  { key: "doing", label: "In progress" },
  { key: "review", label: "In review" },
  { key: "done", label: "Done" },
];

function Board() {
  const { isAdmin, profile } = useAuth();
  const params = useSearchParams();
  const [tasks, setTasks] = useState<any[] | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [people, setPeople] = useState<any[]>([]);
  const [project, setProject] = useState(params.get("project") ?? "");
  const [who, setWho] = useState("");
  const [editing, setEditing] = useState<any | null>(null);

  async function load() {
    let q = supabase.from("tasks").select("*, project:projects(name), person:profiles(full_name, email)").order("due_date", { nullsFirst: false });
    if (!isAdmin) q = q.eq("assignee", profile.id);
    const { data, error } = await q;
    if (error) toast(error.message, "error");
    setTasks(data ?? []);
  }
  useEffect(() => {
    load();
    supabase.from("projects").select("id, name").order("name").then(({ data }) => setProjects(data ?? []));
    if (isAdmin) supabase.from("profiles").select("id, full_name, email").eq("active", true).order("full_name").then(({ data }) => setPeople(data ?? []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function move(t: any, status: string) {
    setTasks((ts) => ts!.map((x) => (x.id === t.id ? { ...x, status } : x)));
    const { error } = await supabase.from("tasks").update({ status }).eq("id", t.id);
    if (error) { toast(error.message, "error"); load(); }
  }

  const shown = (tasks ?? []).filter((t) => (!project || t.project_id === project) && (!who || t.assignee === who));

  return (
    <Shell
      title={isAdmin ? "Tasks" : "My tasks"}
      actions={isAdmin && <button className="btn btn-primary" onClick={() => setEditing({ status: "todo", priority: "normal", project_id: project || null })}><Plus size={16} /> Add task</button>}
    >
      <div className="mb-4 flex flex-wrap gap-3">
        <select className="input w-auto" value={project} onChange={(e) => setProject(e.target.value)} aria-label="Project">
          <option value="">All projects</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        {isAdmin && (
          <select className="input w-auto" value={who} onChange={(e) => setWho(e.target.value)} aria-label="Person">
            <option value="">Everyone</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.full_name || p.email}</option>)}
          </select>
        )}
      </div>
      {!tasks ? <p className="text-muted">Loading…</p> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {COLS.map((c) => {
            const list = shown.filter((t) => t.status === c.key);
            return (
              <section key={c.key} className="rounded-card bg-paper-3/60 p-3">
                <h2 className="mb-3 flex items-center px-1 text-sm font-semibold text-ink">{c.label}<span className="ml-2 text-muted">{list.length}</span></h2>
                <div className="space-y-2">
                  {list.map((t) => (
                    <article key={t.id} className="rounded-md border border-line bg-white p-3 text-sm shadow-sm">
                      <button className="block w-full text-left" onClick={() => isAdmin && setEditing(t)} disabled={!isAdmin}>
                        <p className="font-medium text-ink">{t.title}</p>
                        {t.description && <p className="mt-1 line-clamp-2 text-xs text-muted">{t.description}</p>}
                      </button>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                        {t.priority !== "normal" && <Badge value={t.priority} />}
                        <span>{t.project?.name ?? "General"}</span>
                        {t.due_date && <span className={cls(t.due_date < today() && t.status !== "done" && "text-danger")}>· {fmtDate(t.due_date)}</span>}
                        {isAdmin && <span>· {t.person?.full_name ?? "Unassigned"}</span>}
                        {t.rating && <span className="flex items-center gap-0.5 text-warn"><Star size={12} fill="currentColor" />{t.rating}</span>}
                      </div>
                      <select className="input mt-2 min-h-9 text-xs" value={t.status} onChange={(e) => move(t, e.target.value)} aria-label="Move task">
                        {COLS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
                      </select>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
      {editing && <TaskForm task={editing} projects={projects} people={people} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </Shell>
  );
}

function TaskForm({ task, projects, people, onClose, onSaved }: any) {
  const [f, setF] = useState({ title: "", description: "", project_id: "", assignee: "", status: "todo", priority: "normal", due_date: "", rating: "", ...task });
  const set = (k: string, v: any) => setF((s: any) => ({ ...s, [k]: v }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: f.title, description: f.description || null, project_id: f.project_id || null, assignee: f.assignee || null,
      status: f.status, priority: f.priority, due_date: f.due_date || null, rating: f.rating ? Number(f.rating) : null,
    };
    const res = task.id ? await supabase.from("tasks").update(payload).eq("id", task.id) : await supabase.from("tasks").insert(payload);
    if (res.error) return toast(res.error.message, "error");
    toast("Task saved");
    onSaved();
  }
  async function remove() {
    if (!confirm("Delete this task?")) return;
    await supabase.from("tasks").delete().eq("id", task.id);
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink-deep/40" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={save} className="flex h-full w-full max-w-lg flex-col bg-white shadow-lift">
        <div className="flex items-center border-b border-line px-6 py-4">
          <h2 className="text-lg font-semibold text-ink">{task.id ? "Edit task" : "New task"}</h2>
          <button type="button" className="icon-btn ml-auto" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="grid flex-1 content-start gap-4 overflow-y-auto px-6 py-5 sm:grid-cols-2">
          <Field label="Title" required className="sm:col-span-2"><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
          <Field label="Details" className="sm:col-span-2"><textarea className="input min-h-24" value={f.description ?? ""} onChange={(e) => set("description", e.target.value)} /></Field>
          <Field label="Project"><select className="input" value={f.project_id ?? ""} onChange={(e) => set("project_id", e.target.value)}><option value="">General</option>{projects.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
          <Field label="Assign to"><select className="input" value={f.assignee ?? ""} onChange={(e) => set("assignee", e.target.value)}><option value="">Unassigned</option>{people.map((p: any) => <option key={p.id} value={p.id}>{p.full_name || p.email}</option>)}</select></Field>
          <Field label="Priority"><select className="input" value={f.priority} onChange={(e) => set("priority", e.target.value)}>{["low", "normal", "high", "urgent"].map((p) => <option key={p}>{p}</option>)}</select></Field>
          <Field label="Due"><input className="input" type="date" value={f.due_date ?? ""} onChange={(e) => set("due_date", e.target.value)} /></Field>
          <Field label="Status"><select className="input" value={f.status} onChange={(e) => set("status", e.target.value)}>{COLS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}</select></Field>
          <Field label="Rating (1–5)" hint="For intern reviews; shown on their record."><select className="input" value={f.rating ?? ""} onChange={(e) => set("rating", e.target.value)}><option value="">—</option>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select></Field>
        </div>
        <div className="flex gap-2 border-t border-line px-6 py-4">
          {task.id && <button type="button" className="btn text-danger" onClick={remove}><Trash2 size={16} /> Delete</button>}
          <button type="button" className="btn ml-auto" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">Save</button>
        </div>
      </form>
    </div>
  );
}

export default function TasksPage() {
  return <Suspense><Board /></Suspense>;
}
