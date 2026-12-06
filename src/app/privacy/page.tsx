import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/LegalPage";
import { company } from "@/data/company";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy | Ignivance",
  description: "What personal information the Ignivance website collects, why, who receives it and how to ask for it to be deleted.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="5 December 2026"
      intro={
        <p>
          This policy covers {company.domain}, run by {company.name} in Hyderabad, India. It explains what the site
          collects when you visit it or send us a project brief, and what we do with that information.
        </p>
      }
      sections={[
        {
          id: "collect",
          title: "What we collect",
          body: (
            <>
              <p>
                <strong>When you send the contact form:</strong> your name and work email, and optionally your phone
                number and company name, plus the service, budget and project description you choose to share.
              </p>
              <p>
                <strong>When you contact us directly:</strong> whatever you include in an email, phone call or WhatsApp
                message.
              </p>
              <p>
                <strong>When you browse:</strong> the site does not use analytics or tracking cookies, except that our jobs
                page shows Google AdSense ads, and Google may use cookies there to show and measure ads.
                Our hosting provider keeps standard server logs, such as IP address, browser type and the pages requested,
                to run and protect the service. <ToConfirm>name the hosting provider and its log retention period.</ToConfirm>
              </p>
              <p>
                <strong>Cookies:</strong> only the Google AdSense ads on the jobs page use cookies. See the{" "}
                <Link href="/cookies" className="link">Cookie Policy</Link>.
              </p>
            </>
          ),
        },
        {
          id: "use",
          title: "Why we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and prepare a scope and quote.</li>
              <li>To carry out work you have agreed to in a signed statement of work.</li>
              <li>To keep the site secure and block spam submissions.</li>
            </ul>
          ),
        },
        {
          id: "share",
          title: "Who receives it",
          body: (
            <>
              <p>
                Form submissions are passed to a delivery service that forwards them to our inbox.{" "}
                <ToConfirm>name the form delivery service (the webhook set in CONTACT_WEBHOOK_URL).</ToConfirm>
              </p>
              <p>
                Our email is hosted by Zoho Mail. If you contact us on WhatsApp, Meta&apos;s WhatsApp terms apply to that
                conversation.
              </p>
              <p>We do not sell personal information or share it with advertisers.</p>
            </>
          ),
        },
        {
          id: "keep",
          title: "How long we keep it",
          body: (
            <p>
              <ToConfirm>
                set a retention period, for example: enquiries that do not become projects are deleted after 12 months;
                client records are kept for the period required by Indian tax law.
              </ToConfirm>
            </p>
          ),
        },
        {
          id: "rights",
          title: "Your choices",
          body: (
            <>
              <p>
                You can ask us to show, correct or delete the personal information we hold about you by emailing{" "}
                <a className="link" href={`mailto:${company.contact.email}`}>
                  {company.contact.email}
                </a>
                .
              </p>
              <p>
                <ToConfirm>
                  review obligations under India&apos;s Digital Personal Data Protection Act, 2023, including whether a
                  named grievance officer and response time must be listed here.
                </ToConfirm>
              </p>
            </>
          ),
        },
        {
          id: "links",
          title: "Other websites",
          body: (
            <p>
              This site links to client websites, LinkedIn, Instagram, GitHub and WhatsApp. Those services have their own
              privacy policies, and this policy does not cover them.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <>
              <p>
                {company.name}, Hyderabad, Telangana, India
              </p>
              <p>
                Email{" "}
                <a className="link" href={`mailto:${company.contact.email}`}>
                  {company.contact.email}
                </a>
                . See also our <Link href="/terms" className="link">Terms &amp; Conditions</Link>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
