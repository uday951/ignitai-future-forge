"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { deliverBrief, type DeliveryResult } from "@/lib/deliver";

type Field = "name" | "contact" | "message";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s-]{6,}$/;

function validate(v: Record<Field, string>) {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  const c = v.contact.trim();
  if (!EMAIL_RE.test(c) && !PHONE_RE.test(c)) e.contact = "Enter a WhatsApp number or an email address.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more. At least 10 characters.";
  return e;
}

/*
 * The ignite form: three fields and a button the spark sits inside. Works without JavaScript
 * (plain POST to the API, which redirects back with a status).
 */
export function IgniteForm() {
  const [v, setV] = useState<Record<Field, string>>({ name: "", contact: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [serverError, setServerError] = useState("");
  const [burst, setBurst] = useState(false);
  const [via, setVia] = useState<DeliveryResult>("sent");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);

  // Briefs from the hero and the plan builder
  useEffect(() => {
    const on = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (text) setV((p) => ({ ...p, message: p.message.trim() ? `${p.message.trim()}\n${text}` : text }));
    };
    window.addEventListener("ignivance:brief", on);
    return () => window.removeEventListener("ignivance:brief", on);
  }, []);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...v, [f]: e.target.value };
    setV(next);
    if (errors[f] && !validate(next)[f]) setErrors((p) => ({ ...p, [f]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if ((formRef.current?.elements.namedItem("company_website") as HTMLInputElement)?.value) return;
    setStatus("sending");
    setServerError("");
    try {
      setVia(await deliverBrief({ ...v, service: "Homepage brief" }));
      setBurst(true);
      window.setTimeout(() => {
        setStatus("sent");
        requestAnimationFrame(() => doneRef.current?.focus());
      }, 650);
    } catch (err) {
      setStatus("failed");
      setServerError(err instanceof Error ? err.message : "We could not send your message.");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-frame border border-line bg-white p-8 text-center shadow-lift md:p-12">
        <span className="relative mx-auto block h-4 w-4" aria-hidden="true">
          <span className="spark-ring" />
          <span className="spark-core" />
        </span>
        <p ref={doneRef} tabIndex={-1} className="t-h3 mt-6 outline-none">
          {via === "whatsapp" ? "Almost there. Press send in WhatsApp." : "Got it. We'll reply soon."}
        </p>
        <p className="t-small mt-3">
          {via === "whatsapp"
            ? `WhatsApp opened with your brief already written. If it did not open, email us at ${company.contact.email}.`
            : `We reply ${company.contact.supportHours.replace("Monday to Saturday", "Monday to Saturday,")}.`}
        </p>
      </div>
    );
  }

  const field = (f: Field, label: string, input: React.ReactNode) => (
    <div>
      <label htmlFor={`ignite-${f}`} className="field-label">
        {label}
      </label>
      {input}
      {errors[f] && (
        <p id={`ignite-${f}-error`} className="field-error">
          {errors[f]}
        </p>
      )}
    </div>
  );
  const aria = (f: Field) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `ignite-${f}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      action={`mailto:${company.contact.email}`}
      method="post"
      encType="text/plain"
      noValidate
      onSubmit={onSubmit}
      className="rounded-frame border border-line bg-white p-6 shadow-lift md:p-10"
    >
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
        {field("name", "Your name", <input id="ignite-name" name="name" autoComplete="name" value={v.name} onChange={set("name")} className="field" {...aria("name")} />)}
        {field(
          "contact",
          "WhatsApp or email",
          <input id="ignite-contact" name="contact" autoComplete="email" inputMode="email" value={v.contact} onChange={set("contact")} className="field" {...aria("contact")} />,
        )}
      </div>
      <div className="mt-8">
        {field(
          "message",
          "What do you want to build?",
          <textarea id="ignite-message" name="message" rows={4} value={v.message} onChange={set("message")} className="field resize-y" {...aria("message")} />,
        )}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ignite-hp">Leave empty</label>
        <input id="ignite-hp" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="service" value="Homepage brief" />

      {status === "failed" && (
        <p role="alert" className="mt-5 rounded-card bg-[#FDECEA] px-4 py-3 text-sm text-danger">
          {serverError} You can also WhatsApp us at {company.contact.phone}.
        </p>
      )}

      <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted">We only use these details to reply to you.</p>
        <button type="submit" disabled={status === "sending"} className="btn ignite-btn w-full text-white sm:w-auto">
          <span className="relative mr-1 grid h-3.5 w-3.5 place-items-center" aria-hidden="true">
            <i data-spark className="absolute inset-0" />
            <span className="spark-core" />
            <span className={`burst absolute inset-0 ${burst ? "is-on" : ""}`}>
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} style={{ ["--a" as string]: `${i * 45}deg` }} />
              ))}
            </span>
          </span>
          {status === "sending" ? "Sending..." : "Send your idea"}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
