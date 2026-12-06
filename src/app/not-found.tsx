import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Page not found | Ignivance",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageHero
      image="page"
      eyebrow="Error 404"
      title="This Page Is *Missing*."
      intro="The page you were looking for does not exist, or it has moved. These paths are still clear:"
      crumbs={[
        { name: "Home", item: "/" },
        { name: "Page not found", item: "/404" },
      ]}
    >
      <Link href="/" className="btn btn-primary">
        Back to home <ArrowRight size={17} aria-hidden="true" />
      </Link>
      <Link href="/services" className="btn btn-secondary">
        Services
      </Link>
      <Link href="/projects" className="btn btn-secondary">
        Projects
      </Link>
      <Link href="/contact" className="btn btn-secondary">
        Contact
      </Link>
    </PageHero>
  );
}
