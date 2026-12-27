"use client";

import { useEffect, useState } from "react";
import { KeyRound, UserPlus, Wand2 } from "lucide-react";
import { AdminOnly, useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDate } from "@/lib/format";

const ROLES = ["admin", "employee", "intern"];

function makePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$%";
  const buf = new Uint32Array(14);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => chars[n % chars.length]).join("");
}

export default function TeamPage() {
  const { profile: me } = useAuth();
  const [profiles, setProfiles] = useState<any[]>([]);
  const [form, setForm] = useState({ email: "", full_name: "", role: "intern", password: "" });
  const [busy, setBusy] = useState(false);

  async function load() {
    const { data } = await supabase.from("profiles").select("*").order("created_at");
    setProfiles(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function call(body: Record<string, string>) {
    const { data, error } = await supabase.functions.invoke("admin-users", { body });
    if (error) {
      let msg = error.message;
      try { msg = (await (error as any).context?.json())?.error ?? msg; } catch {}
      throw new Error(msg);
    }
    return data;
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await call({ action: "create", ...form });
      toast(`Login created for ${form.email}. Share the password with them privately.`);
      setForm({ email: "", full_name: "", role: "intern", password: "" });
      load();
    } catch (err: any) {
      toast(err.message, "error");
    }
    setBusy(false);
  }

  async function resetPassword(p: any) {
    const pw = prompt(`New password for ${p.email} (at least 10 characters):`, makePassword());
    if (!pw) return;
    try {
      await call({ action: "reset", user_id: p.id, password: pw });
      toast("Password changed. Share it with them privately.");
    } catch (err: any) {
      toast(err.message, "error");
    }
  }

  async function update(id: string, patch: any) {
    const { error } = await supabase.from("profiles").update(patch).eq("id", id);
    if (error) return toast(error.message, "error");
    toast("Access updated");
    load();
  }


  return (
    <AdminOnly>
      <Shell title="Team & access">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card title="Add a login">
            <form onSubmit={create} className="space-y-4">
              <Field label="Email" required><input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
              <Field label="Name"><input className="input" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></Field>
              <Field label="Role" hint="Admins see everything. Employees and interns see only their own tasks, logs, leave, pay and documents.">
                <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </Field>
              <Field label="Temporary password" required hint="At least 10 characters. Share it privately; they can change it under “Leave, pay & documents”.">
                <div className="flex gap-2">
                  <input className="input font-mono" required minLength={10} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="off" />
                  <button type="button" className="btn shrink-0" onClick={() => setForm({ ...form, password: makePassword() })} aria-label="Generate password"><Wand2 size={16} /></button>
                </div>
              </Field>
              <button className="btn btn-primary w-full" disabled={busy}><UserPlus size={16} /> {busy ? "Creating…" : "Create login"}</button>
            </form>
          </Card>

          <div className="space-y-6 xl:col-span-2">
            <Card title="People with access">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead><tr><th>Person</th><th>Role</th><th>Access</th><th>Joined</th><th /></tr></thead>
                  <tbody>
                    {profiles.map((p) => (
                      <tr key={p.id}>
                        <td><p className="font-medium text-ink">{p.full_name}</p><p className="text-xs text-muted">{p.email}</p></td>
                        <td>
                          <select className="input min-h-9 w-auto" value={p.role} disabled={p.id === me.id} onChange={(e) => update(p.id, { role: e.target.value })} aria-label="Role">
                            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                          </select>
                        </td>
                        <td>
                          <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="h-5 w-5 accent-ember-strong" checked={p.active} disabled={p.id === me.id} onChange={(e) => update(p.id, { active: e.target.checked })} />
                            {p.active ? "On" : "Off"}
                          </label>
                        </td>
                        <td>{fmtDate(p.created_at)}</td>
                        <td>{p.id !== me.id && <button className="icon-btn" title="Reset password" aria-label="Reset password" onClick={() => resetPassword(p)}><KeyRound size={16} /></button>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </Shell>
    </AdminOnly>
  );
}
