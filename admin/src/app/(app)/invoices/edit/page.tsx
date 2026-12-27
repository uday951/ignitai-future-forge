"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AdminOnly } from "@/components/Auth";
import { DocEditor, type DocKind } from "@/components/DocEditor";

function Inner() {
  const p = useSearchParams();
  const kind = (p.get("kind") as DocKind) || "invoice";
  return <DocEditor kind={kind} id={p.get("id")} clientId={p.get("client")} fromQuote={p.get("from_quote")} refInvoice={p.get("ref")} />;
}

export default function InvoiceEditPage() {
  return <AdminOnly><Suspense><Inner /></Suspense></AdminOnly>;
}
