"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export type Profile = { id: string; email: string; full_name: string | null; role: "admin" | "employee" | "intern"; active: boolean };
export type Org = Record<string, any>;

type Ctx = { session: Session; profile: Profile; org: Org; isAdmin: boolean; reloadOrg: () => Promise<void> };
const AuthCtx = createContext<Ctx | null>(null);

export function useAuth() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("useAuth outside AuthGate");
  return c;
}

/** Loads the session, profile and company details; sends signed-out visitors to /login. */
export function AuthGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [state, setState] = useState<{ session: Session; profile: Profile; org: Org } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load(session: Session | null) {
    if (!session) {
      router.replace(`/login/?next=${encodeURIComponent(path + window.location.search)}`);
      return;
    }
    const [{ data: profile, error: pErr }, { data: org }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", session.user.id).single(),
      supabase.from("org_settings").select("*").eq("id", 1).single(),
    ]);
    if (pErr || !profile) return setError("Your account has no profile yet. Ask an admin to invite you.");
    if (!profile.active) return setError("Your account has been switched off. Contact an admin.");
    setState({ session, profile, org: org ?? {} });
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => load(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((evt, session) => {
      if (evt === "SIGNED_OUT") router.replace("/login/");
      if (evt === "TOKEN_REFRESHED" && session) setState((s) => (s ? { ...s, session } : s));
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error)
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="max-w-sm rounded-card border border-line bg-white p-6 text-center">
          <p className="text-text">{error}</p>
          <button className="btn mt-4" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </div>
    );
  if (!state) return <div className="grid min-h-screen place-items-center text-muted">Loading…</div>;

  const reloadOrg = async () => {
    const { data } = await supabase.from("org_settings").select("*").eq("id", 1).single();
    if (data) setState((s) => (s ? { ...s, org: data } : s));
  };

  return (
    <AuthCtx.Provider value={{ ...state, isAdmin: state.profile.role === "admin", reloadOrg }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function AdminOnly({ children }: { children: ReactNode }) {
  const { isAdmin } = useAuth();
  if (!isAdmin) return <p className="p-8 text-muted">Only admins can open this page.</p>;
  return <>{children}</>;
}
