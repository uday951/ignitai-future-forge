"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Plus, Pencil, Trash2, Search, X, Paperclip } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { cls, fmtDate, inr } from "@/lib/format";
import { Shell } from "./Shell";
import { Badge, Empty, Field, toast } from "./ui";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "money" | "date" | "select" | "textarea" | "bool" | "ref" | "file";
  options?: string[] | { value: string; label: string }[];
  ref?: { table: string; label: string; filter?: Record<string, string> };
  required?: boolean;
  hint?: string;
  full?: boolean;
  /** Storage folder for file fields, e.g. "expenses". */
  folder?: string | ((row: any) => string);
};

export type Column = { key: string; label: string; render?: (row: any) => ReactNode; className?: string };

export type ResourceConfig = {
  table: string;
  title: string;
  singular: string;
  select?: string;
  order?: { column: string; ascending?: boolean };
  fields: FieldDef[];
  columns: Column[];
  searchKeys?: string[];
  filter?: { key: string; label: string; options: string[] };
  defaults?: () => Record<string, any>;
  rowActions?: (row: any) => ReactNode;
  headerActions?: ReactNode;
  readOnly?: boolean;
  intro?: ReactNode;
};

const optList = (o: FieldDef["options"]) => (o ?? []).map((x) => (typeof x === "string" ? { value: x, label: x.replace(/_/g, " ") } : x));

/** One page that lists, searches, adds, edits and deletes rows of a table. */
export function Resource(cfg: ResourceConfig) {
  const [rows, setRows] = useState<any[] | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<any | null>(null);

  async function load() {
    const o = cfg.order ?? { column: "created_at", ascending: false };
    const { data, error } = await supabase.from(cfg.table).select(cfg.select ?? "*").order(o.column, { ascending: !!o.ascending });
    if (error) toast(error.message, "error");
    setRows(data ?? []);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [cfg.table]);

  const shown = useMemo(() => {
    if (!rows) return [];
    const term = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter && cfg.filter && r[cfg.filter.key] !== filter) return false;
      if (!term) return true;
      return (cfg.searchKeys ?? ["name"]).some((k) => String(k.split(".").reduce((v: any, p) => v?.[p], r) ?? "").toLowerCase().includes(term));
    });
  }, [rows, q, filter, cfg.filter, cfg.searchKeys]);

  async function remove(row: any) {
    if (!confirm(`Delete this ${cfg.singular.toLowerCase()}? This cannot be undone.`)) return;
    const { error } = await supabase.from(cfg.table).delete().eq("id", row.id);
    if (error) return toast(error.message, "error");
    toast(`${cfg.singular} deleted`);
    load();
  }

  return (
    <Shell
      title={cfg.title}
      actions={
        <>
          {cfg.headerActions}
          {!cfg.readOnly && (
            <button className="btn btn-primary" onClick={() => setEditing({ ...(cfg.defaults?.() ?? {}) })}>
              <Plus size={16} /> Add {cfg.singular.toLowerCase()}
            </button>
          )}
        </>
      }
    >
      {cfg.intro}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="relative w-full max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-9" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </label>
        {cfg.filter && (
          <select className="input w-auto" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label={cfg.filter.label}>
            <option value="">All {cfg.filter.label.toLowerCase()}</option>
            {cfg.filter.options.map((o) => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}
          </select>
        )}
        <span className="text-sm text-muted">{rows ? `${shown.length} of ${rows.length}` : ""}</span>
      </div>

      <div className="overflow-x-auto rounded-card border border-line bg-white">
        {rows === null ? (
          <p className="p-6 text-muted">Loading…</p>
        ) : shown.length === 0 ? (
          <Empty text={rows.length ? "Nothing matches your search." : `No ${cfg.title.toLowerCase()} yet.`} />
        ) : (
          <table className="table">
            <thead>
              <tr>
                {cfg.columns.map((c) => <th key={c.key} className={c.className}>{c.label}</th>)}
                <th className="w-px text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  {cfg.columns.map((c) => (
                    <td key={c.key} className={c.className}>{c.render ? c.render(r) : autoCell(r[c.key], cfg.fields.find((f) => f.name === c.key))}</td>
                  ))}
                  <td>
                    <div className="flex justify-end gap-1">
                      {cfg.rowActions?.(r)}
                      {!cfg.readOnly && (
                        <>
                          <button className="icon-btn" onClick={() => setEditing(r)} aria-label="Edit"><Pencil size={16} /></button>
                          <button className="icon-btn hover:text-danger" onClick={() => remove(r)} aria-label="Delete"><Trash2 size={16} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing && <Editor cfg={cfg} row={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </Shell>
  );
}

function autoCell(v: any, f?: FieldDef) {
  if (v === null || v === undefined || v === "") return <span className="text-muted">—</span>;
  if (f?.type === "money") return inr(v);
  if (f?.type === "date") return fmtDate(v);
  if (f?.type === "bool") return v ? "Yes" : "No";
  if (f?.type === "select") return <Badge value={String(v)} />;
  return String(v);
}

function Editor({ cfg, row, onClose, onSaved }: { cfg: ResourceConfig; row: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<any>(() => {
    const f: any = {};
    for (const fd of cfg.fields) f[fd.name] = row[fd.name] ?? (fd.type === "bool" ? false : "");
    return f;
  });
  const [refs, setRefs] = useState<Record<string, any[]>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    cfg.fields.filter((f) => f.type === "ref").forEach(async (f) => {
      let qb = supabase.from(f.ref!.table).select(`id, ${f.ref!.label}`).order(f.ref!.label);
      for (const [k, v] of Object.entries(f.ref!.filter ?? {})) qb = qb.eq(k, v);
      const { data } = await qb;
      setRefs((r) => ({ ...r, [f.name]: data ?? [] }));
    });
  }, [cfg.fields]);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  async function upload(fd: FieldDef, file: File) {
    const folder = typeof fd.folder === "function" ? fd.folder(form) : fd.folder ?? cfg.table;
    const path = `${folder}/${Date.now()}-${file.name.replace(/[^\w.-]+/g, "_")}`;
    const { error } = await supabase.storage.from("files").upload(path, file);
    if (error) return toast(error.message, "error");
    set(fd.name, path);
    toast("File uploaded");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload: any = {};
    for (const fd of cfg.fields) {
      let v = form[fd.name];
      if (v === "" && fd.type !== "bool") v = null;
      if ((fd.type === "number" || fd.type === "money") && v !== null) v = Number(v);
      if (fd.type === "email" && v) v = String(v).trim().toLowerCase();
      payload[fd.name] = v;
    }
    const res = row.id
      ? await supabase.from(cfg.table).update(payload).eq("id", row.id)
      : await supabase.from(cfg.table).insert(payload);
    setSaving(false);
    if (res.error) return toast(res.error.message, "error");
    toast(`${cfg.singular} saved`);
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink-deep/40" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={save} className="flex h-full w-full max-w-xl flex-col bg-white shadow-lift">
        <div className="flex items-center border-b border-line px-6 py-4">
          <h2 className="text-lg font-semibold text-ink">{row.id ? "Edit" : "New"} {cfg.singular.toLowerCase()}</h2>
          <button type="button" className="icon-btn ml-auto" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="grid flex-1 grid-cols-1 content-start gap-4 overflow-y-auto px-6 py-5 sm:grid-cols-2">
          {cfg.fields.map((fd) => (
            <Field key={fd.name} label={fd.label} hint={fd.hint} required={fd.required} className={cls((fd.full || fd.type === "textarea" || fd.type === "file") && "sm:col-span-2")}>
              {fd.type === "textarea" ? (
                <textarea className="input min-h-24" value={form[fd.name] ?? ""} onChange={(e) => set(fd.name, e.target.value)} required={fd.required} />
              ) : fd.type === "select" ? (
                <select className="input" value={form[fd.name] ?? ""} onChange={(e) => set(fd.name, e.target.value)} required={fd.required}>
                  {!fd.required && <option value="">—</option>}
                  {optList(fd.options).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : fd.type === "ref" ? (
                <select className="input" value={form[fd.name] ?? ""} onChange={(e) => set(fd.name, e.target.value)} required={fd.required}>
                  <option value="">{refs[fd.name] ? "—" : "Loading…"}</option>
                  {(refs[fd.name] ?? []).map((o) => <option key={o.id} value={o.id}>{o[fd.ref!.label]}</option>)}
                </select>
              ) : fd.type === "bool" ? (
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input type="checkbox" className="h-5 w-5 accent-ember-strong" checked={!!form[fd.name]} onChange={(e) => set(fd.name, e.target.checked)} />
                  Yes
                </label>
              ) : fd.type === "file" ? (
                <div className="flex flex-wrap items-center gap-3">
                  <input type="file" className="text-sm" onChange={(e) => e.target.files?.[0] && upload(fd, e.target.files[0])} />
                  {form[fd.name] && <span className="flex items-center gap-1 text-xs text-muted"><Paperclip size={14} /> {String(form[fd.name]).split("/").pop()}</span>}
                </div>
              ) : (
                <input
                  className="input"
                  type={fd.type === "money" ? "number" : fd.type ?? "text"}
                  step={fd.type === "money" ? "0.01" : fd.type === "number" ? "any" : undefined}
                  value={form[fd.name] ?? ""}
                  onChange={(e) => set(fd.name, e.target.value)}
                  required={fd.required}
                />
              )}
            </Field>
          ))}
        </div>
        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save"}</button>
        </div>
      </form>
    </div>
  );
}

/** Opens a private stored file in a new tab using a short-lived signed link. */
export async function openFile(path: string) {
  const { data, error } = await supabase.storage.from("files").createSignedUrl(path, 120);
  if (error) return toast(error.message, "error");
  window.open(data.signedUrl, "_blank", "noopener");
}
