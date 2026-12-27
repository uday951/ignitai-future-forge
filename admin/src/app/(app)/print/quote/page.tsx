"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";
import { Loading, PrintBar } from "@/components/DocLayout";
import { SalesDoc } from "@/components/SalesDoc";
import { supabase } from "@/lib/supabase";

function Inner() {
  const id = useSearchParams().get("id");
  const { org } = useAuth();
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    supabase.from("quotations").select("*, client:clients(*)").eq("id", id).single().then(({ data }) => setD(data));
  }, [id]);
  if (!d) return <Loading />;
  return (
    <>
      <PrintBar title={`${d.number.replace(/\//g, "-")} ${d.client.company || d.client.name}`} />
      <SalesDoc kind="quote" doc={d} client={d.client} org={org} />
    </>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
