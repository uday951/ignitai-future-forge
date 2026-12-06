import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/LegalPage";
import { company } from "@/data/company";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Terms & Conditions | Ignivance",
  description: "Terms and conditions for using the Ignivance website and how project agreements with Ignivance are set.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      updated="15 November 2026"
      intro={
        <p>
          These terms apply to your use of {company.domain}. Work we do for clients is governed by a separate, signed
          statement of work, which takes priority over anything on this website.
        </p>
      }
      sections={[
        {
          id: "who",
          title: "Who we are",
          body: (
            <p>
              The site is operated by {company.legalName}, Hyderabad, Telangana, India.{" "}
              <ToConfirm>registered company name, registration number and GSTIN.</ToConfirm>
            </p>
          ),
        },
        {
          id: "info",
          title: "Information on this site",
          body: (
            <>
              <p>
                Service descriptions, timelines and &ldquo;starts at&rdquo; prices describe a typical engagement. They are not
                an offer. The price, scope and schedule for your project are those in the quote and statement of work you
                sign.
              </p>
              <p>
                We try to keep the site accurate, but it may contain errors or become out of date. Journal articles are
                general information, not professional advice for your specific situation.
              </p>
            </>
          ),
        },
        {
          id: "projects",
          title: "Client projects",
          body: (
            <>
              <p>
                Payment terms, milestones, warranty, support and intellectual property for a project are set in its
                statement of work.
              </p>
              <p>
                <ToConfirm>
                  the service pages say clients own the source code, design files and assets once paid in full. Confirm
                  this is the standard clause in every statement of work, and note any exceptions such as third-party
                  licences.
                </ToConfirm>
              </p>
            </>
          ),
        },
        {
          id: "ip",
          title: "Content on this site",
          body: (
            <p>
              Text, design and code on {company.domain} belong to {company.name} unless stated otherwise. Client names,
              logos and screenshots belong to those clients and are shown to describe work we did for them. Please ask
              before reusing any of it.
            </p>
          ),
        },
        {
          id: "links",
          title: "Links to other sites",
          body: (
            <p>
              We link to client websites and to services such as WhatsApp and LinkedIn. We do not control those sites and
              are not responsible for their content or availability.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Liability",
          body: (
            <p>
              <ToConfirm>
                a limitation of liability clause for use of the website, reviewed by a lawyer. None is stated until then.
              </ToConfirm>
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India.{" "}
              <ToConfirm>courts in Hyderabad, Telangana, as the place for resolving disputes.</ToConfirm>
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: (
            <p>
              We may update these terms; the date at the top shows the latest version. Questions go to{" "}
              <a className="link" href={`mailto:${company.contact.email}`}>
                {company.contact.email}
              </a>
              . How we handle personal information is described in the{" "}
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
