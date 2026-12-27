"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AdminOnly } from "@/components/Auth";
import { DocEditor } from "@/components/DocEditor";

function Inner() {
  const p = useSearchParams();
  return <DocEditor kind="quote" id={p.get("id")} clientId={p.get("client")} />;
}

export default function QuoteEditPage() {
  return <AdminOnly><Suspense><Inner /></Suspense></AdminOnly>;
}
