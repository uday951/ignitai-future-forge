"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CalendarClock, MapPin, Search } from "lucide-react";
import { jobCategories, type JobCategory, type JobLink } from "@/data/jobs";

type Filter = "All" | JobCategory;

const today = () => new Date().toISOString().slice(0, 10);

const fmt = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/* Job list with category filter and search. Jobs past their last date hide in the browser too,
 * so an expired link disappears even before the next rebuild. */
export function JobBoard({ jobs, builtOn }: { jobs: JobLink[]; builtOn: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [now, setNow] = useState(builtOn);

  useEffect(() => setNow(today()), []);

  const open = useMemo(() => jobs.filter((j) => !j.lastDate || j.lastDate >= now), [jobs, now]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: open.length };
    for (const j of open) c[j.category] = (c[j.category] ?? 0) + 1;
    return c;
  }, [open]);

  const q = query.trim().toLowerCase();
  const shown = open.filter(
    (j) =>
      (filter === "All" || j.category === filter) &&
      (!q || [j.title, j.company, j.location, j.batch ?? ""].some((s) => s.toLowerCase().includes(q)))
  );

  if (open.length === 0) {
    return (
      <div className="card p-8 text-center md:p-10">
        <p className="t-h3">New openings are added here every day.</p>
        <p className="t-small mx-auto mt-3 max-w-lg">Nothing is open right now. Check back tomorrow.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
          {(["All", ...jobCategories] as Filter[])
            .filter((f) => f === "All" || counts[f])
            .map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors ${
                  filter === f ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-ink/15 hover:ring-ink/40"
                }`}
              >
                {f} <span className="opacity-60">{counts[f]}</span>
              </button>
            ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search jobs</span>
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Company, role or city"
            className="w-full rounded-full bg-white py-2.5 pl-10 pr-4 text-base ring-1 ring-ink/15 focus:outline-none focus:ring-2 focus:ring-ember"
          />
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="t-small mt-10 text-center">No openings match that search.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {shown.map((j) => (
            <li key={j.id} className="card p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ember">
                <span>{j.category}</span>
                {j.posted === now && <span className="rounded-full bg-ember px-2 py-0.5 text-[0.65rem] text-white">New</span>}
              </div>
              <h2 className="t-h3 mt-2">
                {j.title} <span className="text-muted">at {j.company}</span>
              </h2>
              <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Location</dt>
                  <MapPin size={15} aria-hidden="true" />
                  <dd>{j.location}</dd>
                </div>
                {j.batch && (
                  <div>
                    <dt className="inline">Eligible: </dt>
                    <dd className="inline">{j.batch}</dd>
                  </div>
                )}
                {j.salary && (
                  <div>
                    <dt className="inline">Pay: </dt>
                    <dd className="inline">{j.salary}</dd>
                  </div>
                )}
                {j.lastDate && (
                  <div className="flex items-center gap-1.5">
                    <CalendarClock size={15} aria-hidden="true" />
                    <dt className="inline">Apply by</dt>
                    <dd className="inline">{fmt(j.lastDate)}</dd>
                  </div>
                )}
              </dl>
              {j.note && <p className="t-small mt-3">{j.note}</p>}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted">Posted {fmt(j.posted)}</span>
                <a
                  href={j.applyLink}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="btn btn-primary"
                >
                  Apply on official site <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
