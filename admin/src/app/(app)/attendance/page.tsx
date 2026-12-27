"use client";

import { useEffect, useState } from "react";
import { AdminOnly } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { Card, Empty, toast } from "@/components/ui";
import { supabase } from "@/lib/supabase";
import { cls, monthLabel, today } from "@/lib/format";

const STATUSES = ["present", "wfh", "half_day", "absent", "leave", "holiday"];
const SHORT: Record<string, string> = { present: "P", wfh: "W", half_day: "½", absent: "A", leave: "L", holiday: "H" };
const TONE: Record<string, string> = { present: "bg-ok/15 text-ok", wfh: "bg-ok/10 text-ok", half_day: "bg-warn/15 text-warn", absent: "bg-danger/15 text-danger", leave: "bg-warn/10 text-warn", holiday: "bg-paper-3 text-muted" };

export default function AttendancePage() {
  const [day, setDay] = useState(today());
  const [people, setPeople] = useState<any[]>([]);
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [month, setMonth] = useState<any[]>([]);

  async function load() {
    const monthStart = day.slice(0, 8) + "01";
    const end = new Date(+day.slice(0, 4), +day.slice(5, 7), 0).getDate();
    const monthEnd = day.slice(0, 8) + String(end).padStart(2, "0");
    const [p, a, m] = await Promise.all([
      supabase.from("people").select("id, full_name, kind").eq("status", "active").order("full_name"),
      supabase.from("attendance").select("person_id, status").eq("day", day),
      supabase.from("attendance").select("person_id, day, status").gte("day", monthStart).lte("day", monthEnd),
    ]);
    setPeople(p.data ?? []);
    setMarks(Object.fromEntries((a.data ?? []).map((r: any) => [r.person_id, r.status])));
    setMonth(m.data ?? []);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [day]);

  async function mark(person_id: string, status: string) {
    setMarks((m) => ({ ...m, [person_id]: status }));
    const { error } = await supabase.from("attendance").upsert({ person_id, day, status }, { onConflict: "person_id,day" });
    if (error) toast(error.message, "error");
    else load();
  }
  async function markAll() {
    const rows = people.filter((p) => !marks[p.id]).map((p) => ({ person_id: p.id, day, status: "present" }));
    if (!rows.length) return;
    const { error } = await supabase.from("attendance").upsert(rows, { onConflict: "person_id,day" });
    if (error) toast(error.message, "error");
    else { toast("Marked everyone else present"); load(); }
  }

  const days = new Date(+day.slice(0, 4), +day.slice(5, 7), 0).getDate();

  return (
    <AdminOnly>
      <Shell title="Attendance">
        <div className="space-y-6">
          <Card
            title="Mark a day"
            action={<div className="flex items-center gap-2"><input type="date" className="input min-h-9 w-auto" value={day} onChange={(e) => setDay(e.target.value)} aria-label="Day" /><button className="btn btn-sm" onClick={markAll}>Rest present</button></div>}
          >
            {people.length === 0 ? <Empty text="Add active employees or interns first." /> : (
              <ul className="divide-y divide-line">
                {people.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center gap-3 py-2">
                    <div className="min-w-40 flex-1"><p className="font-medium text-ink">{p.full_name}</p><p className="text-xs capitalize text-muted">{p.kind}</p></div>
                    <div className="flex flex-wrap gap-1">
                      {STATUSES.map((s) => (
                        <button key={s} onClick={() => mark(p.id, s)} className={cls("min-h-9 rounded-md border px-3 text-xs capitalize", marks[p.id] === s ? "border-ink bg-ink text-white" : "border-line text-muted hover:bg-paper-2")}>
                          {s.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title={`Month view · ${monthLabel(day.slice(0, 8) + "01")}`}>
            <div className="overflow-x-auto">
              <table className="text-xs">
                <thead>
                  <tr>
                    <th className="sticky left-0 bg-white pr-3 text-left font-semibold text-muted">Person</th>
                    {Array.from({ length: days }, (_, i) => <th key={i} className="w-7 text-center font-normal text-muted">{i + 1}</th>)}
                    <th className="pl-3 text-left font-semibold text-muted">Present</th>
                  </tr>
                </thead>
                <tbody>
                  {people.map((p) => {
                    const mine = month.filter((m) => m.person_id === p.id);
                    const present = mine.reduce((s, m) => s + (m.status === "present" || m.status === "wfh" ? 1 : m.status === "half_day" ? 0.5 : 0), 0);
                    return (
                      <tr key={p.id}>
                        <td className="sticky left-0 whitespace-nowrap bg-white py-1 pr-3 text-sm">{p.full_name}</td>
                        {Array.from({ length: days }, (_, i) => {
                          const d = day.slice(0, 8) + String(i + 1).padStart(2, "0");
                          const m = mine.find((x) => x.day === d);
                          return <td key={i} className="p-0.5"><span className={cls("grid h-6 w-6 place-items-center rounded", m ? TONE[m.status] : "bg-paper-2 text-transparent")}>{m ? SHORT[m.status] : "·"}</span></td>;
                        })}
                        <td className="pl-3 text-sm font-medium">{present}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted">P present · W work from home · ½ half day · A absent · L leave · H holiday</p>
          </Card>
        </div>
      </Shell>
    </AdminOnly>
  );
}
