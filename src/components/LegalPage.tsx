import React from "react";
import { PageHero } from "./layout/PageHero";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Shared layout for legal pages: draft status, contents list, numbered sections. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
    <PageHero
      image="page-about"
      eyebrow="Legal"
      title={title}
      compact
      intro={<>Last updated {updated}</>}
      crumbs={[
        { name: "Home", item: "/" },
        { name: title, item: path },
      ]}
    />
    <div className="wrap pb-[var(--space-section)] pt-14">
      <div className="grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <p className="draft-note">
            <strong className="font-semibold text-ink">Draft for review.</strong> This page describes how the website
            currently works. Passages marked &ldquo;To confirm&rdquo; need the owner&apos;s or a lawyer&apos;s review before
            they are relied on.
          </p>
          <nav aria-label="On this page" className="mt-10 hidden lg:block">
            <h2 className="t-label">On this page</h2>
            <ol className="mt-3 space-y-2 text-[0.9375rem]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-2 hover:text-ink hover:underline hover:underline-offset-4">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="article">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-14 border-t border-line pt-8">
              <h2 id={`${s.id}-h`} className="t-h3">
                {i + 1}. {s.title}
              </h2>
              <div className="article mt-4 text-[1.0625rem]">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

export function ToConfirm({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-paper-3 px-1 text-ink">
      <strong className="font-semibold">To confirm:</strong> {children}
    </span>
  );
}
