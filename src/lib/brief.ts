import { getLenis } from "@/components/layout/SmoothScroll";

/*
 * Hands a short project brief to the ignite form. On the homepage the form is on the page, so
 * we fill it and scroll there; elsewhere the brief waits in sessionStorage for /contact.
 */
export const BRIEF_KEY = "ignivance:brief";

export function sendBrief(text: string) {
  const target = document.getElementById("ignite");
  if (target) {
    window.dispatchEvent(new CustomEvent("ignivance:brief", { detail: text }));
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -40 });
    else target.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.getElementById("ignite-name")?.focus({ preventScroll: true }), 900);
    return;
  }
  try {
    sessionStorage.setItem(BRIEF_KEY, text);
  } catch {
    /* storage blocked: the visitor can still type the brief */
  }
  window.location.href = "/contact";
}
