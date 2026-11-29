import React from "react";
import { getFaqJsonLd } from "@/lib/seo";

export interface Faq {
  question: string;
  answer: string;
}

/** Native disclosure list: works without JavaScript and with the keyboard. */
export function FaqList({ faqs, withSchema = true }: { faqs: Faq[]; withSchema?: boolean }) {
  return (
    <>
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqJsonLd(faqs)) }}
        />
      )}
      <div className="border-t border-line">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.125rem] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="mt-1 shrink-0 font-display text-2xl leading-none text-ink-3 group-open:rotate-45 motion-safe:transition-transform"
              >
                +
              </span>
            </summary>
            <p className="t-small max-w-prose pb-6">{faq.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
