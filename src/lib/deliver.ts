import { company } from "@/data/company";

/*
 * Where project briefs go. The site is a static export (no server), so:
 * - If NEXT_PUBLIC_CONTACT_ENDPOINT is set at build time (for example a Formspree or Web3Forms
 *   endpoint, or your own API), the brief is POSTed there as JSON.
 * - Otherwise WhatsApp opens with the brief already typed, and the visitor presses send.
 * window.open runs before any await, so browsers treat it as part of the click.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const LABELS: Record<string, string> = {
  name: "Name",
  contact: "Contact",
  email: "Email",
  phone: "Phone",
  company: "Company",
  service: "Service",
  budget: "Budget",
  message: "Project",
};

export type DeliveryResult = "sent" | "whatsapp";

export async function deliverBrief(brief: Record<string, string>): Promise<DeliveryResult> {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...brief, page: window.location.pathname }),
    });
    if (!res.ok) throw new Error("We could not send your message.");
    return "sent";
  }
  const lines = Object.entries(brief)
    .filter(([k, v]) => v && v.trim() && LABELS[k])
    .map(([k, v]) => `${LABELS[k]}: ${v.trim()}`);
  const text = `Hi Ignivance, I would like to discuss a project.\n\n${lines.join("\n")}`;
  const url = `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, "_blank", "noopener");
  if (!win) window.location.href = url;
  return "whatsapp";
}
