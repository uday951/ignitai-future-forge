import React from "react";
import { getFaqJsonLd } from "@/lib/seo";

export interface Faq {
  question: string;
  answer: string;
}

/**
 * Native disclosure list: works without JavaScript and with the keyboard.
 * Rows open with a smooth height change where the browser supports it; the plus turns into a
 * close mark. `numbered` adds 01, 02 ... before each question.
 */
export function FaqList({ faqs, withSchema = true, numbered = false }: { faqs: Faq[]; withSchema?: boolean; numbered?: boolean }) {
  return (
    <>
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqJsonLd(faqs)) }}
        />
      )}
      <div className="border-t border-line">
        {faqs.map((faq, i) => (
          <details key={faq.question} className="faq group border-b border-line">
            <summary className="flex min-h-12 cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.125rem] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              <span className="flex gap-4">
                {numbered && <span className="mt-0.5 font-mono text-sm font-normal text-ink/55">{String(i + 1).padStart(2, "0")}</span>}
                <span>{faq.question}</span>
              </span>
              <span
                aria-hidden="true"
                className="faq-plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong font-display text-xl leading-none text-ink group-hover:border-ink"
              >
                +
              </span>
            </summary>
            <p className={`t-small max-w-prose pb-6 ${numbered ? "pl-9" : ""}`}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
