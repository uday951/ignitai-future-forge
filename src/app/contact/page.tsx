import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/Icons";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/layout/Accent";
import { company } from "@/data/company";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Contact Ignivance | Start Your Project",
  description:
    "Tell Ignivance about your idea. Send a project brief, or call, WhatsApp or email our team in Hyderabad. We reply within one working day.",
  path: "/contact",
});

export default function ContactPage({
  searchParams,
}: {
  searchParams: { service?: string; sent?: string; error?: string };
}) {
  const tel = company.contact.phone.replace(/\s/g, "");
  const channels = [
    { icon: Mail, label: "Email", text: company.contact.email, href: `mailto:${company.contact.email}` },
    { icon: Phone, label: "Phone", text: company.contact.phone, href: `tel:${tel}` },
    { icon: MessageCircle, label: "WhatsApp", text: "Start a chat", href: company.contact.whatsappUrl, external: true },
    { icon: MapPin, label: "Office", text: company.location.address },
  ];

  return (
    <>
      <PageHero
        image="page-contact"
        wash="dawn"
        eyebrow="Contact"
        title="Have an Idea? Let's Make It *Happen*."
        intro="Tell us a little about your business and what you want to build. One of our team reads every message and replies within one working day."
        compact
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" },
        ]}
      />

      <section aria-label="Project brief" className="pb-16 md:pb-24">
        <div className="wrap max-w-[46rem]">
          <div className="rounded-frame border border-line bg-white p-6 shadow-lift sm:p-10">
            {searchParams.sent ? (
              <div role="status" className="text-center">
                <span className="relative mx-auto block h-4 w-4" aria-hidden="true">
                  <span className="spark-ring" />
                  <span className="spark-core" />
                </span>
                <h2 className="t-h2 mt-6">Thank you. Your message is with us.</h2>
                <p className="t-lead mt-4">We reply by email within one working day. If it is urgent, call or message us on WhatsApp.</p>
              </div>
            ) : (
              <>
                {searchParams.error && (
                  <div role="alert" className="mb-8 rounded-card border-l-2 border-danger bg-paper-2 p-4 text-[0.9375rem]">
                    <p className="font-semibold text-danger">
                      {searchParams.error === "400"
                        ? "Some details were missing. Please add your name, a way to reach you and a short description."
                        : "We could not send your message just now."}
                    </p>
                    <p className="mt-1 text-muted">
                      Try again below, or email{" "}
                      <a className="link" href={`mailto:${company.contact.email}`}>
                        {company.contact.email}
                      </a>
                      .
                    </p>
                  </div>
                )}
                <h2 className="t-h3 mb-8 text-center">Tell us about your project</h2>
                <ContactForm initialService={searchParams.service} />
              </>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="talk-heading" className="section bg-paper-2">
        <SectionHeader id="talk-heading" eyebrow="Other ways" title="Prefer to *Talk*?" sub={company.contact.supportHours} />
        <ul className="wrap mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label} className="card flex flex-col items-center p-6 text-center" data-reveal>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-ink">
                <c.icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="mt-4 block text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{c.label}</span>
              {c.href ? (
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-draw mt-2 break-all text-[1rem] font-semibold text-ink"
                >
                  {c.text}
                </a>
              ) : (
                <span className="mt-2 text-[0.9375rem] text-ink">{c.text}</span>
              )}
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex justify-center gap-3">
          <li>
            <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Ignivance on LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white text-ink hover:border-ink">
              <LinkedinIcon />
            </a>
          </li>
          <li>
            <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Ignivance on Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white text-ink hover:border-ink">
              <InstagramIcon />
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
