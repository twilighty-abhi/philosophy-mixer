"use client";

import { useMemo, useState } from "react";

export type FindingRow = {
  id: string;
  finding: string;
  area: string;
  status: string;
  summary: string;
  evidenceRead: boolean;
  href: string | null;
};

const STATUS: Record<string, { label: string; className: string }> = {
  replicated: { label: "Replicated", className: "bg-emerald-600 text-white" },
  mixed: { label: "Mixed", className: "bg-amber-500 text-black" },
  disputed: { label: "Disputed", className: "bg-orange-600 text-white" },
  failed: { label: "Failed", className: "bg-red-700 text-white" },
  "not-tested": { label: "Not tested", className: "bg-neutral-500 text-white" },
};

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status, className: "bg-neutral-500 text-white" };
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${s.className}`}>{s.label}</span>;
}

export function FindingsExplorer({ rows }: { rows: FindingRow[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [area, setArea] = useState("all");

  const areas = useMemo(() => [...new Set(rows.map((r) => r.area))].sort(), [rows]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.status] = (c[r.status] ?? 0) + 1;
    return c;
  }, [rows]);

  const q = query.trim().toLowerCase();
  const shown = rows.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (area === "all" || r.area === area) &&
      (!q || r.finding.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatus("all")}
          aria-pressed={status === "all"}
          className={`rounded-full border px-3 py-1 text-sm ${status === "all" ? "border-foreground bg-foreground text-background" : "border-line"}`}
        >
          All {rows.length}
        </button>
        {Object.keys(STATUS)
          .filter((s) => counts[s])
          .map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              aria-pressed={status === s}
              className={`rounded-full border px-3 py-1 text-sm ${status === s ? "border-foreground bg-foreground text-background" : "border-line"}`}
            >
              {STATUS[s].label} {counts[s]}
            </button>
          ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search findings"
          aria-label="Search findings"
          className="min-w-56 flex-1 rounded-md border border-line bg-card px-3 py-2 text-sm"
        />
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          aria-label="Filter by area"
          className="rounded-md border border-line bg-card px-3 py-2 text-sm"
        >
          <option value="all">All areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm text-muted">
        {shown.length} {shown.length === 1 ? "finding" : "findings"}
      </p>

      <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-card">
        {shown.map((r) => (
          <li key={r.id} id={`finding-${r.id}`} className="scroll-mt-24 px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={r.status} />
              <span className="text-xs text-muted">{r.area}</span>
              {!r.evidenceRead && (
                <span className="rounded border border-amber-500/60 px-1.5 py-0.5 text-[11px] text-amber-700 dark:text-amber-400">
                  evidence not yet read
                </span>
              )}
            </div>
            <h2 className="mt-2 font-medium">{r.finding}</h2>
            <p className="mt-1 text-sm text-muted">{r.summary}</p>
            {r.href && (
              <a href={r.href} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm text-accent underline underline-offset-2">
                Replication evidence
              </a>
            )}
          </li>
        ))}
        {shown.length === 0 && <li className="px-5 py-6 text-sm text-muted">No findings match those filters.</li>}
      </ul>
    </div>
  );
}
