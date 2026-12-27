"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, Printer } from "lucide-react";
import { useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { openFile } from "@/components/Resource";
import { Badge, Card, Empty, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { fmtDate, inr, monthLabel, today } from "@/lib/format";

export default function MePage() {
  const { profile } = useAuth();
  const [person, setPerson] = useState<any | null | undefined>(undefined);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [slips, setSlips] = useState<any[]>([]);
  const [docs, setDocs] = useState<any[]>([]);
  const [f, setF] = useState({ from_date: today(), to_date: today(), type: "casual", reason: "" });
  const [pw, setPw] = useState("");

  async function load() {
    const { data: p } = await supabase.from("people").select("*").eq("profile_id", profile.id).maybeSingle();
    setPerson(p);
    if (!p) return;
    const [l, s, d] = await Promise.all([
      supabase.from("leaves").select("*").eq("person_id", p.id).order("from_date", { ascending: false }),
      supabase.from("payslips").select("*").eq("person_id", p.id).order("month", { ascending: false }),
      supabase.from("documents").select("*").eq("person_id", p.id).order("created_at", { ascending: false }),
    ]);
    setLeaves(l.data ?? []);
    setSlips(s.data ?? []);
    setDocs(d.data ?? []);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, []);

  async function request(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("leaves").insert({ ...f, person_id: person.id, status: "pending" });
    if (error) return toast(error.message, "error");
    toast("Leave requested");
    load();
  }
  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) return toast(error.message, "error");
    setPw("");
    toast("Password changed");
  }

  return (
    <Shell title="Leave, pay & documents">
      {person === undefined ? <p className="text-muted">Loading…</p> : (
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6">
            <Card title="Your details">
              {person ? (
                <dl className="space-y-2 text-sm">
                  <div><dt className="text-muted">Name</dt><dd className="font-medium text-ink">{person.full_name}</dd></div>
                  <div><dt className="text-muted">Role</dt><dd>{person.designation || "—"}</dd></div>
                  <div><dt className="text-muted">Since</dt><dd>{fmtDate(person.start_date)}</dd></div>
                  {person.end_date && <div><dt className="text-muted">Until</dt><dd>{fmtDate(person.end_date)}</dd></div>}
                </dl>
              ) : <p className="text-sm text-muted">Your HR record isn't linked yet. Ask an admin to add you under Employees & interns with this email: {profile.email}</p>}
            </Card>
            <Card title="Change password">
              <form onSubmit={changePassword} className="space-y-3">
                <Field label="New password" hint="At least 10 characters."><input className="input" type="password" minLength={10} required value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /></Field>
                <button className="btn w-full">Update password</button>
              </form>
            </Card>
          </div>

          {person && (
            <div className="space-y-6 xl:col-span-2">
              <Card title="Request leave">
                <form onSubmit={request} className="grid gap-3 sm:grid-cols-4">
                  <Field label="From"><input className="input" type="date" value={f.from_date} onChange={(e) => setF({ ...f, from_date: e.target.value })} /></Field>
                  <Field label="To"><input className="input" type="date" value={f.to_date} min={f.from_date} onChange={(e) => setF({ ...f, to_date: e.target.value })} /></Field>
                  <Field label="Type"><select className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{["casual", "sick", "unpaid", "other"].map((t) => <option key={t}>{t}</option>)}</select></Field>
                  <Field label="Reason"><input className="input" value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} /></Field>
                  <button className="btn btn-primary sm:col-span-4 sm:justify-self-start">Send request</button>
                </form>
                {leaves.length > 0 && (
                  <ul className="mt-4 divide-y divide-line text-sm">
                    {leaves.map((l) => <li key={l.id} className="flex items-center gap-3 py-2"><span className="flex-1">{fmtDate(l.from_date)} → {fmtDate(l.to_date)} · <span className="capitalize">{l.type}</span></span><Badge value={l.status} /></li>)}
                  </ul>
                )}
              </Card>
              <Card title="Payslips">
                {slips.length === 0 ? <Empty text="No payslips yet." /> : (
                  <ul className="divide-y divide-line text-sm">
                    {slips.map((s) => (
                      <li key={s.id} className="flex items-center gap-3 py-2">
                        <span className="flex-1">{monthLabel(s.month)}</span>
                        <span className="tabular-nums">{inr(s.net_pay)}</span>
                        <Link className="icon-btn" href={`/print/payslip/?id=${s.id}`} target="_blank" aria-label="Open payslip"><Printer size={16} /></Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card title="Your documents">
                {docs.length === 0 ? <Empty text="No documents yet." /> : (
                  <ul className="divide-y divide-line text-sm">
                    {docs.map((d) => (
                      <li key={d.id} className="flex items-center gap-3 py-2">
                        <span className="flex-1">{d.title}</span>
                        <button className="icon-btn" onClick={() => openFile(d.file_path)} aria-label="Open"><Download size={16} /></button>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}
