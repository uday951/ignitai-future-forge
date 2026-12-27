"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard, Magnet, Users, FileText, Receipt, Wallet, CreditCard, FolderKanban, ListChecks, NotebookPen,
  RefreshCw, UserRound, CalendarCheck, Plane, Banknote, FileArchive, ScrollText, ShieldCheck, History, Settings,
  BarChart3, Menu, X, LogOut, UserCircle,
} from "lucide-react";
import { useAuth } from "./Auth";
import { supabase } from "@/lib/supabase";
import { Mark } from "./Mark";
import { cls } from "@/lib/format";

type Item = { href: string; label: string; icon: any };
const ADMIN_NAV: { group: string; items: Item[] }[] = [
  { group: "", items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard }] },
  {
    group: "Sales & money",
    items: [
      { href: "/leads/", label: "Leads", icon: Magnet },
      { href: "/clients/", label: "Clients", icon: Users },
      { href: "/quotes/", label: "Quotations", icon: FileText },
      { href: "/invoices/", label: "Invoices", icon: Receipt },
      { href: "/payments/", label: "Payments", icon: Wallet },
      { href: "/expenses/", label: "Expenses", icon: CreditCard },
      { href: "/reports/", label: "Reports", icon: BarChart3 },
    ],
  },
  {
    group: "Work",
    items: [
      { href: "/projects/", label: "Projects", icon: FolderKanban },
      { href: "/tasks/", label: "Tasks", icon: ListChecks },
      { href: "/worklogs/", label: "Work logs", icon: NotebookPen },
      { href: "/renewals/", label: "Renewals", icon: RefreshCw },
    ],
  },
  {
    group: "People",
    items: [
      { href: "/people/", label: "Employees & interns", icon: UserRound },
      { href: "/attendance/", label: "Attendance", icon: CalendarCheck },
      { href: "/leaves/", label: "Leave", icon: Plane },
      { href: "/payslips/", label: "Payslips", icon: Banknote },
      { href: "/documents/", label: "Documents", icon: FileArchive },
      { href: "/letters/", label: "Letters & agreements", icon: ScrollText },
    ],
  },
  {
    group: "Admin",
    items: [
      { href: "/team/", label: "Team & access", icon: ShieldCheck },
      { href: "/activity/", label: "Activity log", icon: History },
      { href: "/settings/", label: "Company settings", icon: Settings },
    ],
  },
];

const MEMBER_NAV: { group: string; items: Item[] }[] = [
  {
    group: "",
    items: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/tasks/", label: "My tasks", icon: ListChecks },
      { href: "/worklogs/", label: "Work log", icon: NotebookPen },
      { href: "/me/", label: "Leave, pay & documents", icon: UserCircle },
    ],
  },
];

export function Shell({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  const { profile, isAdmin } = useAuth();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const nav = isAdmin ? ADMIN_NAV : MEMBER_NAV;
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <div className="min-h-screen bg-paper-2 lg:pl-64">
      <aside
        className={cls(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-ink-deep text-white transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-3 px-5">
          <Mark className="h-8 w-8" />
          <div className="leading-tight">
            <p className="font-semibold">Ignivance</p>
            <p className="text-xs text-white/55">Admin</p>
          </div>
          <button className="ml-auto grid h-10 w-10 place-items-center lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 pb-6">
          {nav.map((g) => (
            <div key={g.group} className="mt-4">
              {g.group && <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">{g.group}</p>}
              {g.items.map((it) => (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className={cls(
                    "flex min-h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors",
                    active(it.href) ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <it.icon size={17} className={active(it.href) ? "text-ember-soft" : ""} />
                  {it.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-sm">{profile.full_name || profile.email}</p>
          <p className="truncate text-xs capitalize text-white/50">{profile.role}</p>
          <button
            onClick={() => supabase.auth.signOut()}
            className="mt-3 flex min-h-10 items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-ink-deep/50 lg:hidden" onClick={() => setOpen(false)} />}

      <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center gap-3 border-b border-line bg-white/90 px-4 py-3 backdrop-blur sm:px-8">
        <button className="grid h-10 w-10 place-items-center rounded-md border border-line lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-semibold text-ink">{title}</h1>
        <div className="ml-auto flex flex-wrap items-center gap-2">{actions}</div>
      </header>
      <main className="px-4 py-6 sm:px-8">{children}</main>
    </div>
  );
}
