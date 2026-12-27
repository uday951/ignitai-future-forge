"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Field } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { LETTERS } from "@/lib/letters";

function Inner() {
  const params = useSearchParams();
  const [people, setPeople] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [person, setPerson] = useState(params.get("person") ?? "");
  const [project, setProject] = useState(params.get("project") ?? "");

  useEffect(() => {
    supabase.from("people").select("id, full_name, kind").order("full_name").then(({ data }) => setPeople(data ?? []));
    supabase.from("projects").select("id, name, client:clients(name, company)").order("name").then(({ data }) => setProjects(data ?? []));
  }, []);

  const entries = Object.entries(LETTERS) as [string, { title: string; for: string }][];
  const kindOf = people.find((p) => p.id === person)?.kind;

  return (
    <Shell title="Letters & agreements">
      <p className="mb-6 max-w-2xl text-sm text-muted">Pick a person or a project, then open a template. Details fill in from their record; you can edit any wording on the page before saving it as PDF. These are sensible starting templates, not legal advice. Have a lawyer review the agreements once.</p>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="For a team member">
          <Field label="Person">
            <select className="input" value={person} onChange={(e) => setPerson(e.target.value)}>
              <option value="">Choose…</option>
              {people.map((p) => <option key={p.id} value={p.id}>{p.full_name} ({p.kind})</option>)}
            </select>
          </Field>
          <ul className="mt-4 divide-y divide-line">
            {entries.filter(([, v]) => v.for === "person").map(([k, v]) => {
              const off = !person || (k.startsWith("internship") && kindOf === "employee") || (k === "offer" && kindOf === "intern");
              return (
                <li key={k} className="flex min-h-12 items-center gap-3">
                  <span className={off ? "text-muted" : "text-ink"}>{v.title}</span>
                  <Link className={`btn btn-sm ml-auto ${off ? "pointer-events-none opacity-40" : ""}`} href={`/print/letter/?kind=${k}&person=${person}`} target="_blank" aria-disabled={off}>Open <ExternalLink size={14} /></Link>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card title="For a client project">
          <Field label="Project">
            <select className="input" value={project} onChange={(e) => setProject(e.target.value)}>
              <option value="">Choose…</option>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.name}{p.client ? ` · ${p.client.company || p.client.name}` : ""}</option>)}
            </select>
          </Field>
          <ul className="mt-4 divide-y divide-line">
            {entries.filter(([, v]) => v.for === "project").map(([k, v]) => (
              <li key={k} className="flex min-h-12 items-center gap-3">
                <span className={!project ? "text-muted" : "text-ink"}>{v.title}</span>
                <Link className={`btn btn-sm ml-auto ${!project ? "pointer-events-none opacity-40" : ""}`} href={`/print/letter/?kind=${k}&project=${project}`} target="_blank" aria-disabled={!project}>Open <ExternalLink size={14} /></Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Quotations, invoices, receipts, credit notes, payslips and payment reminders are made from their own pages.</p>
        </Card>
      </div>
    </Shell>
  );
}

export default function LettersPage() {
  return <AdminOnly><Suspense><Inner /></Suspense></AdminOnly>;
}
