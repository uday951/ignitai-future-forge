import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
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
      updated="5 December 2026"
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
                Most of the site sets no cookies and uses no analytics or tracking tools. Fonts are served from our own
                domain, so loading a page does not contact Google or other font services.
              </p>
              <p>
                The one exception is our jobs page (ignivance.in/jobs), which shows ads from Google AdSense. Google and its partners may set cookies there to show and measure
                ads, including ads based on your earlier visits to this and other websites. You can turn off
                personalised ads at{" "}
                <a className="link" href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                  Google Ads Settings
                </a>
                , and read how Google uses data at{" "}
                <a className="link" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                  policies.google.com
                </a>
                .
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
              You can block or delete cookies in your browser settings at any time. Doing so does not affect how this site
              works; on the jobs page you may simply see less relevant ads.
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
