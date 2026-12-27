"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Badge, Card, Empty, Stat } from "@/components/ui";
import { addDays, daysBetween, fmtDate, fyStart, inr, today } from "@/lib/format";

export default function Dashboard() {
  const { isAdmin } = useAuth();
  return isAdmin ? <AdminHome /> : <MemberHome />;
}

function AdminHome() {
  const [d, setD] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const t = today();
      const monthStart = t.slice(0, 8) + "01";
      const [inv, pay, exp, leads, quotes, renew, tasks, leaves, act] = await Promise.all([
        supabase.from("invoices").select("id, number, total, amount_paid, due_date, status, kind, client:clients(name)").neq("status", "cancelled"),
        supabase.from("payments").select("amount, tds, paid_on").gte("paid_on", fyStart(t)),
        supabase.from("expenses").select("amount, spent_on").gte("spent_on", fyStart(t)),
        supabase.from("leads").select("id, name, company, next_follow_up, status").in("status", ["new", "talking", "quoted"]).order("next_follow_up", { nullsFirst: false }),
        supabase.from("quotations").select("id, total, status").eq("status", "sent"),
        supabase.from("renewals").select("id, name, item, expires_on, client:clients(name)").lte("expires_on", addDays(t, 30)).order("expires_on"),
        supabase.from("tasks").select("id, status").neq("status", "done"),
        supabase.from("leaves").select("id").eq("status", "pending"),
        supabase.from("activity_log").select("*").order("at", { ascending: false }).limit(8),
      ]);
      const invoices = (inv.data ?? []).filter((i: any) => i.kind === "invoice");
      const open = invoices.filter((i: any) => Number(i.total) - Number(i.amount_paid) > 0.5 && i.status !== "draft");
      const aging = { a: 0, b: 0, c: 0, notDue: 0 };
      for (const i of open) {
        const due = Number(i.total) - Number(i.amount_paid);
        const late = i.due_date ? daysBetween(i.due_date, t) : 0;
        if (late <= 0) aging.notDue += due;
        else if (late <= 30) aging.a += due;
        else if (late <= 60) aging.b += due;
        else aging.c += due;
      }
      const received = (pay.data ?? []).reduce((s: number, p: any) => s + Number(p.amount) + Number(p.tds), 0);
      const receivedMonth = (pay.data ?? []).filter((p: any) => p.paid_on >= monthStart).reduce((s: number, p: any) => s + Number(p.amount) + Number(p.tds), 0);
      const spent = (exp.data ?? []).reduce((s: number, e: any) => s + Number(e.amount), 0);
      setD({
        received, receivedMonth, spent, aging, open,
        outstanding: open.reduce((s: number, i: any) => s + Number(i.total) - Number(i.amount_paid), 0),
        overdue: open.filter((i: any) => i.due_date && i.due_date < t),
        followUps: (leads.data ?? []).filter((l: any) => l.next_follow_up && l.next_follow_up <= addDays(t, 2)),
        leadCount: (leads.data ?? []).length,
        quotesWaiting: quotes.data ?? [],
        renewals: renew.data ?? [],
        openTasks: (tasks.data ?? []).length,
        pendingLeaves: (leaves.data ?? []).length,
        activity: act.data ?? [],
      });
    })();
  }, []);

  return (
    <Shell
      title="Dashboard"
      actions={
        <>
          <Link className="btn" href="/quotes/edit/"><Plus size={16} /> Quotation</Link>
          <Link className="btn btn-primary" href="/invoices/edit/"><Plus size={16} /> Invoice</Link>
        </>
      }
    >
      {!d ? (
        <p className="text-muted">Loading…</p>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Received this month" value={inr(d.receivedMonth)} hint="Includes TDS deducted by clients" />
            <Stat label="Received this financial year" value={inr(d.received)} hint={`Expenses: ${inr(d.spent)}`} />
            <Stat label="Outstanding" value={inr(d.outstanding)} hint={`${d.open.length} open invoice${d.open.length === 1 ? "" : "s"}`} tone={d.overdue.length ? "bad" : undefined} />
            <Stat label="Pipeline" value={`${d.leadCount} leads`} hint={`${d.quotesWaiting.length} quotations waiting · ${inr(d.quotesWaiting.reduce((s: number, q: any) => s + Number(q.total), 0))}`} />
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <Card title="Money owed to you" className="xl:col-span-2" action={<Link className="link text-sm" href="/invoices/">All invoices</Link>}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[["Not due yet", d.aging.notDue], ["1–30 days late", d.aging.a], ["31–60 days late", d.aging.b], ["60+ days late", d.aging.c]].map(([l, v]) => (
                  <div key={l as string} className="rounded-md bg-paper-2 p-3">
                    <p className="text-xs text-muted">{l}</p>
                    <p className="mt-1 font-semibold tabular-nums text-ink">{inr(v as number)}</p>
                  </div>
                ))}
              </div>
              {d.overdue.length > 0 && (
                <table className="table mt-4">
                  <tbody>
                    {d.overdue.slice(0, 6).map((i: any) => (
                      <tr key={i.id}>
                        <td><Link className="link" href={`/invoices/view/?id=${i.id}`}>{i.number}</Link></td>
                        <td>{i.client?.name}</td>
                        <td className="text-danger">{daysBetween(i.due_date, today())} days late</td>
                        <td className="text-right tabular-nums">{inr(Number(i.total) - Number(i.amount_paid))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Card>

            <Card title="Follow up today" action={<Link className="link text-sm" href="/leads/">Leads</Link>}>
              {d.followUps.length === 0 ? (
                <p className="text-sm text-muted">No follow-ups due.</p>
              ) : (
                <ul className="space-y-3">
                  {d.followUps.map((l: any) => (
                    <li key={l.id} className="flex items-center gap-3 text-sm">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-ink">{l.name}</p>
                        <p className="truncate text-xs text-muted">{l.company || "—"} · {fmtDate(l.next_follow_up)}</p>
                      </div>
                      <Badge value={l.status} />
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <Card title="Renewals in the next 30 days" action={<Link className="link text-sm" href="/renewals/">All</Link>}>
              {d.renewals.length === 0 ? (
                <p className="text-sm text-muted">Nothing expiring soon.</p>
              ) : (
                <ul className="space-y-3 text-sm">
                  {d.renewals.map((r: any) => {
                    const left = daysBetween(today(), r.expires_on);
                    return (
                      <li key={r.id} className="flex gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-ink">{r.name}</p>
                          <p className="truncate text-xs text-muted capitalize">{r.item} · {r.client?.name ?? "Internal"}</p>
                        </div>
                        <span className={left < 0 ? "text-danger" : left <= 7 ? "text-warn" : "text-muted"}>{left < 0 ? `expired ${-left}d ago` : `${left}d left`}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
            <Card title="Team">
              <div className="grid grid-cols-2 gap-3">
                <Link href="/tasks/" className="rounded-md bg-paper-2 p-3 hover:bg-paper-3">
                  <p className="text-xs text-muted">Open tasks</p>
                  <p className="mt-1 text-xl font-semibold text-ink">{d.openTasks}</p>
                </Link>
                <Link href="/leaves/" className="rounded-md bg-paper-2 p-3 hover:bg-paper-3">
                  <p className="text-xs text-muted">Leave requests</p>
                  <p className="mt-1 text-xl font-semibold text-ink">{d.pendingLeaves}</p>
                </Link>
              </div>
            </Card>
            <Card title="Recent activity" action={<Link className="link text-sm" href="/activity/">All</Link>}>
              {d.activity.length === 0 ? (
                <p className="text-sm text-muted">No activity yet.</p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {d.activity.map((a: any) => (
                    <li key={a.id} className="truncate">
                      <span className="text-muted">{a.actor_email?.split("@")[0] ?? "system"}</span> {a.action}d{" "}
                      <span className="text-muted">{a.table_name.replace(/_/g, " ")}</span> <span className="font-medium text-ink">{a.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </div>
      )}
    </Shell>
  );
}

function MemberHome() {
  const { profile } = useAuth();
  const [tasks, setTasks] = useState<any[] | null>(null);
  const [logged, setLogged] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.from("tasks").select("*, project:projects(name)").eq("assignee", profile.id).neq("status", "done").order("due_date", { nullsFirst: false })
      .then(({ data }) => setTasks(data ?? []));
    supabase.from("work_logs").select("id").eq("user_id", profile.id).eq("log_date", today()).then(({ data }) => setLogged((data ?? []).length > 0));
  }, [profile.id]);

  return (
    <Shell title={`Hi, ${profile.full_name?.split(" ")[0] ?? "there"}`}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Your open tasks" className="lg:col-span-2" action={<Link className="link text-sm" href="/tasks/">Board</Link>}>
          {!tasks ? <p className="text-muted">Loading…</p> : tasks.length === 0 ? <Empty text="No open tasks. Nice." /> : (
            <ul className="divide-y divide-line">
              {tasks.map((t) => (
                <li key={t.id} className="flex items-center gap-3 py-3 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-ink">{t.title}</p>
                    <p className="text-xs text-muted">{t.project?.name ?? "General"} · due {fmtDate(t.due_date)}</p>
                  </div>
                  <Badge value={t.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Today's work log">
          {logged === null ? null : logged ? (
            <p className="text-sm text-ok">You've logged today's work. Thank you.</p>
          ) : (
            <>
              <p className="text-sm text-muted">You haven't written today's log yet.</p>
              <Link className="btn btn-primary mt-4" href="/worklogs/">Write today's log</Link>
            </>
          )}
        </Card>
      </div>
    </Shell>
  );
}
