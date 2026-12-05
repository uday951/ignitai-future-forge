import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { JobBoard } from "@/components/jobs/JobBoard";
import { adsenseClient, jobs } from "@/data/jobs";
import { constructMetadata } from "@/lib/seo";

/*
 * Link-only page: not in the menu, footer, sitemap or llms.txt, and kept out of Google search
 * (noindex) so third-party job links do not dilute the agency site. Google AdSense loads only here.
 * Edit the list in src/data/jobs.ts.
 */
export const metadata: Metadata = {
  ...constructMetadata({
    title: "Latest Jobs and Internships | Ignivance",
    description:
      "Fresh job, internship and off-campus drive links for students and freshers, updated daily. Every link goes to the official company apply page.",
    path: "/jobs",
  }),
  robots: { index: false, follow: true },
};

const builtOn = new Date().toISOString().slice(0, 10);

export default function JobsPage() {
  const list = jobs.filter((j) => !j.lastDate || j.lastDate >= builtOn);

  return (
    <>
      <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`} crossOrigin="anonymous" />
      <PageHero
        compact
        eyebrow="Updated daily"
        title="Latest Jobs and *Internships*"
        intro="Openings for students and freshers, checked and posted every day. Apply only on the official company page, and never pay anyone for a job."
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Jobs", item: "/jobs" },
        ]}
      />
      <section aria-label="Open jobs" className="section bg-paper-2 pt-12 md:pt-16">
        <div className="wrap max-w-[52rem]">
          <JobBoard jobs={list} builtOn={builtOn} />
          <p className="t-small mx-auto mt-12 max-w-xl text-center">
            Ignivance is not the employer and does not collect applications. Details can change, so always check the
            official page before applying. This page shows ads to keep it free.
          </p>
        </div>
      </section>
    </>
  );
}
