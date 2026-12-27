"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Mark } from "@/components/Mark";
import { Field } from "@/components/ui";
import { cls } from "@/lib/format";

function LoginInner() {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  const [db, setDb] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => data.session && router.replace(next));
    // Connection check: reads the public test row, if it still exists.
    supabase.from("todos").select("title").limit(1).then(({ data, error }) => {
      if (error) setDb(error.code === "42P01" || error.code === "PGRST205" ? "Connected" : "Not connected: " + error.message);
      else setDb(data?.[0]?.title ? `Connected · “${data[0].title}”` : "Connected");
    });
  }, [next, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const addr = email.trim().toLowerCase();
    const { error } = await supabase.auth.signInWithPassword({ email: addr, password });
    setBusy(false);
    if (error) return setMsg({ text: error.message === "Invalid login credentials" ? "Email or password is wrong." : error.message, bad: true });
    router.replace(next);
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-ink-deep p-12 text-white lg:flex lg:flex-col">
        <div className="flex items-center gap-3">
          <Mark className="h-10 w-10" />
          <span className="text-lg font-semibold">Ignivance Admin</span>
        </div>
        <div className="mt-auto max-w-md">
          <p className="text-4xl font-semibold leading-tight">Clients, money, people and work, in one place.</p>
          <p className="mt-4 text-white/60">Private to the Ignivance team. Every change is recorded in the activity log.</p>
        </div>
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ember/25 blur-3xl" />
      </section>

      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Mark className="h-9 w-9" />
            <span className="font-semibold text-ink">Ignivance Admin</span>
          </div>
          <h1 className="text-2xl font-semibold text-ink">Sign in</h1>
          <p className="mt-1 text-sm text-muted">Use the email and password an Ignivance admin gave you.</p>


          <div className="mt-6 space-y-4">
            <Field label="Email">
              <input className="input" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label="Password">
              <input
                className="input"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
          </div>

          {msg && <p className={cls("mt-4 rounded-md px-3 py-2 text-sm", msg.bad ? "bg-danger/10 text-danger" : "bg-ok/10 text-ok")}>{msg.text}</p>}

          <button className="btn btn-primary mt-6 w-full" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <p className="mt-4 text-sm text-muted">Forgot your password? Ask an admin to reset it from Team &amp; access.</p>
          <p className="mt-6 text-xs text-muted">
            Database: <span className={cls(db?.startsWith("Connected") ? "text-ok" : "text-danger")}>{db ?? "checking…"}</span>
          </p>
        </form>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginInner />
    </Suspense>
  );
}
