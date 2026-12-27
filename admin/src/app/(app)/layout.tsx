"use client";

import { AuthGate } from "@/components/Auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
