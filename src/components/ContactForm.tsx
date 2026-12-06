"use client";

import React, { useEffect, useRef, useState } from "react";
import { BRIEF_KEY } from "@/lib/brief";
import { deliverBrief, type DeliveryResult } from "@/lib/deliver";
import Link from "@/components/Link";
import { company } from "@/data/company";
import { services } from "@/data/services";

export const SERVICE_OPTIONS = [
  ...services.map((sv) => ({ slug: sv.slug, label: sv.title })),
  { slug: "consulting", label: "Technology consulting" },
  { slug: "unsure", label: "Not sure yet" },
];

const BUDGETS = ["Prefer not to say", "Under ₹50,000", "₹50,000 to ₹1,50,000", "₹1,50,000 to ₹5,00,000", "Above ₹5,00,000"];

type Field = "name" | "email" | "phone" | "company" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter your work email, like name@company.com.";
  if (values.phone.trim() && !/^[+\d][\d\s-]{6,}$/.test(values.phone.trim()))
    errors.phone = "Enter a phone number with digits only, or leave it empty.";
  if (values.message.trim().length < 10)
    errors.message = "Tell us a little about the project. At least 10 characters.";
  return errors;
}

export function ContactForm({ initialService }: { initialService?: string }) {
  const startService = SERVICE_OPTIONS.find((s) => s.slug === initialService)?.label ?? SERVICE_OPTIONS[0].label;

  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", phone: "", company: "", message: "" });
  const [service, setService] = useState<string>(startService);
  const [budget, setBudget] = useState<string>(BUDGETS[0]);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [via, setVia] = useState<DeliveryResult>("sent");
  const [serverError, setServerError] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  // A plan sent from a service page waits in sessionStorage; ?service= preselects a service.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("service");
    const match = SERVICE_OPTIONS.find((s) => s.slug === fromUrl);
    if (match) setService(match.label);
    try {
      const brief = sessionStorage.getItem(BRIEF_KEY);
      if (brief) {
        sessionStorage.removeItem(BRIEF_KEY);
        setValues((v) => (v.message ? v : { ...v, message: brief }));
      }
    } catch {
      /* storage blocked */
    }
  }, []);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const update = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // Clear an error as soon as the field becomes valid, never add new ones while typing.
    if (errors[field] && !validate(next)[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (honeypot) return;
    setStatus("sending");
    setServerError("");
    try {
      setVia(await deliverBrief({ ...values, service, budget }));
      setStatus("sent");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (err) {
      setStatus("failed");
      setServerError(err instanceof Error ? err.message : "We could not send your brief.");
    }
  };

  if (status === "sent") {
    return (
      <div className="border-t-2 border-ink pt-8">
        <h2 ref={doneRef} tabIndex={-1} className="t-h2 outline-none">
          {via === "whatsapp"
            ? `Almost there, ${values.name.trim().split(" ")[0]}. Press send in WhatsApp.`
            : `Thank you, ${values.name.trim().split(" ")[0]}. Your message is with us.`}
        </h2>
        <p className="t-lead mt-4 max-w-prose">
          {via === "whatsapp" ? (
            <>WhatsApp opened with your brief already written. If it did not open, email us at {company.contact.email}.</>
          ) : (
            <>
              We will reply to <strong className="font-semibold text-ink">{values.email}</strong> within one working day.
              If it is urgent, message us on WhatsApp.
            </>
          )}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open WhatsApp
          </a>
          <Link href="/projects" className="btn btn-secondary">
            Look at our work
          </Link>
        </div>
      </div>
    );
  }

  const describe = (f: Field) => (errors[f] ? `${f}-error` : undefined);

  return (
    // Without JavaScript the form falls back to the visitor's email app.
    <form ref={formRef} method="post" action={`mailto:${company.contact.email}`} encType="text/plain" onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby="form-note">
      <p id="form-note" className="text-sm text-ink-3">
        Fields marked required must be filled in. Everything else is optional.
      </p>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Your name <span className="font-normal text-ink-3">(required)</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" className="field" value={values.name} onChange={update("name")} aria-invalid={!!errors.name} aria-describedby={describe("name")} />
          {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Work email <span className="font-normal text-ink-3">(required)</span>
          </label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="field" value={values.email} onChange={update("email")} aria-invalid={!!errors.email} aria-describedby={describe("email")} />
          {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Phone number
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" value={values.phone} onChange={update("phone")} aria-invalid={!!errors.phone} aria-describedby={describe("phone")} />
          {errors.phone && <p id="phone-error" className="field-error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="company" className="field-label">
            Company name
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" className="field" value={values.company} onChange={update("company")} />
        </div>
      </div>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="field-label">
            Service required
          </label>
          <select id="service" name="service" className="field" value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.slug}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="field-label">
            Project budget <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <select id="budget" name="budget" className="field" value={budget} onChange={(e) => setBudget(e.target.value)}>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Project description <span className="font-normal text-ink-3">(required)</span>
        </label>
        <p id="message-hint" className="mb-2 text-sm text-ink-3">
          What does your business do, what do you want to build, and what should it achieve?
        </p>
        <textarea id="message" name="message" rows={6} className="field min-h-[9rem] resize-y" value={values.message} onChange={update("message")} aria-invalid={!!errors.message} aria-describedby={["message-hint", describe("message")].filter(Boolean).join(" ")} />
        {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
      </div>

      {/* Spam trap: hidden from people and assistive tech, bots tend to fill it */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {status === "failed" && (
        <div role="alert" className="border-l-2 border-danger bg-paper-2 p-4 text-[0.9375rem]">
          <p className="font-semibold text-danger">{serverError}</p>
          <p className="mt-1 text-ink-2">
            Your text is still in the form. You can try again, or email{" "}
            <a className="link" href={`mailto:${company.contact.email}`}>
              {company.contact.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-3">
          We use these details only to reply to you. See the{" "}
          <Link href="/privacy" className="link-quiet">
            Privacy Policy
          </Link>
          .
        </p>
        <button type="submit" className="btn btn-primary sm:min-w-[12rem]" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
