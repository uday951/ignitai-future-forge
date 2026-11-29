import { NextResponse } from "next/server";

/*
 * Project brief endpoint.
 * Delivery: set CONTACT_WEBHOOK_URL (for example a Zapier, Make, Slack or email-relay webhook).
 * Without it, production requests fail loudly so a brief is never silently lost.
 * In development the brief is logged to the server console instead.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  // Two callers: the hydrated form sends JSON; a plain HTML submit (no JavaScript yet) sends form data
  // and gets redirected back to /contact with a status instead of a JSON page.
  const isHtmlForm = (request.headers.get("content-type") || "").includes("form");
  const reply = (status: number, body: { success?: true; error?: string }) => {
    if (!isHtmlForm) return NextResponse.json(body, { status });
    const target = new URL("/contact", request.url);
    target.searchParams.set(body.success ? "sent" : "error", body.success ? "1" : String(status));
    return NextResponse.redirect(target, 303);
  };

  let data: Record<string, unknown>;
  try {
    if (isHtmlForm) {
      const form = Object.fromEntries(await request.formData());
      data = { ...form, honeypot: form.company_website };
    } else {
      data = await request.json();
    }
  } catch {
    return reply(400, { error: "The form data could not be read. Please try again." });
  }

  // Spam trap: bots fill hidden inputs. Reply as if it worked so they move on.
  if (clip(data.honeypot, 200)) {
    return reply(200, { success: true });
  }

  // The homepage form has one "WhatsApp or email" field; sort it into the right slot.
  const contact = clip(data.contact, 200);
  const contactIsEmail = EMAIL_RE.test(contact);
  const submission = {
    receivedAt: new Date().toISOString(),
    name: clip(data.name, 120),
    email: clip(data.email, 200) || (contactIsEmail ? contact : ""),
    phone: clip(data.phone, 40) || (!contactIsEmail ? contact.slice(0, 40) : ""),
    company: clip(data.company, 160),
    service: clip(data.service, 80) || "Not specified",
    budget: clip(data.budget, 80) || "Not specified",
    message: clip(data.message, 5000),
  };

  if (submission.name.length < 2) {
    return reply(400, { error: "Please enter your name." });
  }
  const phoneOk = /^[+\d][\d\s-]{6,}$/.test(submission.phone);
  if (submission.email && !EMAIL_RE.test(submission.email)) {
    return reply(400, { error: "Please enter a valid email address." });
  }
  if (!submission.email && !phoneOk) {
    return reply(400, { error: "Please enter an email address or a WhatsApp number." });
  }
  if (submission.message.length < 10) {
    return reply(400, { error: "Please tell us a little about the project." });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] CONTACT_WEBHOOK_URL is not set; brief not delivered.");
      return reply(503, { error: "The form is temporarily unavailable." });
    }
    console.info("[contact] Development mode, brief logged only:", submission);
    return reply(200, { success: true });
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[contact] Delivery failed:", err);
    return reply(502, { error: "We could not send your brief just now." });
  }

  return reply(200, { success: true });
}
