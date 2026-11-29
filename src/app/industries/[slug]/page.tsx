import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingView } from "@/components/landing/LandingView";
import { getLanding, industryLandings } from "@/data/landings";
import { constructMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return industryLandings.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getLanding("industry", params.slug);
  if (!p) return {};
  return constructMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/industries/${p.slug}` });
}

export default function IndustryRoute({ params }: { params: { slug: string } }) {
  const p = getLanding("industry", params.slug);
  if (!p) notFound();
  return <LandingView page={p} />;
}
