import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingView } from "@/components/landing/LandingView";
import { getLanding, serviceLandings } from "@/data/landings";
import { constructMetadata } from "@/lib/seo";

/* Search landing pages at the site root, e.g. /website-design-company-hyderabad/. */
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceLandings.map((p) => ({ landing: p.slug }));
}

export function generateMetadata({ params }: { params: { landing: string } }): Metadata {
  const p = getLanding("service", params.landing);
  if (!p) return {};
  return constructMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/${p.slug}` });
}

export default function LandingRoute({ params }: { params: { landing: string } }) {
  const p = getLanding("service", params.landing);
  if (!p) notFound();
  return <LandingView page={p} />;
}
