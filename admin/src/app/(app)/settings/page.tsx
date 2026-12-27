"use client";

import { useState } from "react";
import { AdminOnly, useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Field, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { STATES } from "@/lib/gst";

type F = { name: string; label: string; hint?: string; type?: "textarea" | "bool" | "number" | "state" };
const GROUPS: { title: string; fields: F[] }[] = [
  {
    title: "Company",
    fields: [
      { name: "brand_name", label: "Brand name" },
      { name: "legal_name", label: "Legal name", hint: "Exactly as on the certificate of incorporation." },
      { name: "address", label: "Registered office address", type: "textarea", hint: "A legal invoice needs the full registered address, even if the website says remote." },
      { name: "state_code", label: "State", type: "state" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Phone" },
      { name: "website", label: "Website" },
    ],
  },
  {
    title: "Tax & registration",
    fields: [
      { name: "gst_registered", label: "GST registered", type: "bool", hint: "If off, documents say “Invoice” and charge no GST." },
      { name: "gstin", label: "GSTIN" },
      { name: "pan", label: "PAN" },
      { name: "cin", label: "CIN" },
      { name: "lut_number", label: "LUT ARN (export of services)", hint: "Printed on zero-rated export invoices." },
      { name: "default_sac", label: "Default SAC code", hint: "998314 is commonly used for IT design and development services. Confirm with your CA." },
      { name: "gst_rate", label: "GST rate (%)", type: "number" },
    ],
  },
  {
    title: "Bank & payment",
    fields: [
      { name: "account_name", label: "Account name" },
      { name: "bank_name", label: "Bank & branch" },
      { name: "account_number", label: "Account number" },
      { name: "ifsc", label: "IFSC" },
      { name: "upi_id", label: "UPI ID", hint: "Shown with a scan-to-pay QR on invoices." },
      { name: "payment_terms_days", label: "Default days to pay", type: "number" },
    ],
  },
  {
    title: "Documents",
    fields: [
      { name: "invoice_prefix", label: "Invoice number prefix", hint: "Numbers look like IGV/26-27/0001 and restart each April." },
      { name: "quote_prefix", label: "Quotation prefix" },
      { name: "credit_prefix", label: "Credit note prefix" },
      { name: "receipt_prefix", label: "Receipt prefix" },
      { name: "signatory_name", label: "Authorised signatory" },
      { name: "signatory_title", label: "Signatory title" },
      { name: "invoice_terms", label: "Default invoice terms", type: "textarea" },
      { name: "quote_terms", label: "Default quotation terms", type: "textarea" },
    ],
  },
];

export default function SettingsPage() {
  const { org, reloadOrg } = useAuth();
  const [f, setF] = useState<any>(org);
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, updated_at, ...rest } = f;
    rest.state = STATES.find(([c]) => c === rest.state_code)?.[1] ?? rest.state;
    rest.gst_rate = Number(rest.gst_rate);
    rest.payment_terms_days = Number(rest.payment_terms_days);
    for (const k of Object.keys(rest)) if (rest[k] === "") rest[k] = null;
    const { error } = await supabase.from("org_settings").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", 1);
    setSaving(false);
    if (error) return toast(error.message, "error");
    await reloadOrg();
    toast("Company settings saved");
  }

  return (
    <AdminOnly>
      <Shell title="Company settings" actions={<button form="org" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save settings"}</button>}>
        <form id="org" onSubmit={save} className="grid gap-6 xl:grid-cols-2">
          {GROUPS.map((g) => (
            <Card key={g.title} title={g.title}>
              <div className="grid gap-4 sm:grid-cols-2">
                {g.fields.map((fd) => (
                  <Field key={fd.name} label={fd.label} hint={fd.hint} className={fd.type === "textarea" ? "sm:col-span-2" : ""}>
                    {fd.type === "textarea" ? (
                      <textarea className="input min-h-24" value={f[fd.name] ?? ""} onChange={(e) => setF({ ...f, [fd.name]: e.target.value })} />
                    ) : fd.type === "bool" ? (
                      <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="h-5 w-5 accent-ember-strong" checked={!!f[fd.name]} onChange={(e) => setF({ ...f, [fd.name]: e.target.checked })} /> Yes</label>
                    ) : fd.type === "state" ? (
                      <select className="input" value={f[fd.name] ?? ""} onChange={(e) => setF({ ...f, [fd.name]: e.target.value })}>{STATES.map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select>
                    ) : (
                      <input className="input" type={fd.type === "number" ? "number" : "text"} value={f[fd.name] ?? ""} onChange={(e) => setF({ ...f, [fd.name]: e.target.value })} />
                    )}
                  </Field>
                ))}
              </div>
            </Card>
          ))}
        </form>
      </Shell>
    </AdminOnly>
  );
}
