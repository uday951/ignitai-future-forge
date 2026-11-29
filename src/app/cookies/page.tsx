import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/LegalPage";
import { company } from "@/data/company";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Cookie Policy | Ignivance",
  description: "How the Ignivance website uses cookies and similar technologies, which ones we set, why, and how you can control or turn them off in your browser.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookies"
      updated="15 November 2026"
      intro={
        <p>
          Cookies are small files a website can store in your browser. This page explains what {company.domain} stores
          and why.
        </p>
      }
      sections={[
        {
          id: "what",
          title: "What this site stores",
          body: (
            <>
              <p>
                The site does not set cookies, and it does not use analytics, advertising or tracking tools. Fonts are
                served from our own domain, so loading a page does not contact Google or other font services.
              </p>
              <p>
                <ToConfirm>
                  if analytics, a chat widget or advertising pixels are added later, list them here with what they store
                  and add a consent banner before they load.
                </ToConfirm>
              </p>
            </>
          ),
        },
        {
          id: "third",
          title: "Other websites",
          body: (
            <p>
              Links to WhatsApp, LinkedIn, Instagram and client websites take you to services with their own cookie
              policies. Opening those links is your choice; nothing from them loads on this site beforehand.
            </p>
          ),
        },
        {
          id: "control",
          title: "Your choices",
          body: (
            <p>
              You can block or delete cookies in your browser settings at any time. Because this site sets none, doing so
              does not affect how it works.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Questions",
          body: (
            <p>
              Email{" "}
              <a className="link" href={`mailto:${company.contact.email}`}>
                {company.contact.email}
              </a>
              . See also the{" "}
              <Link href="/privacy" className="link">
                Privacy Policy
              </Link>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
