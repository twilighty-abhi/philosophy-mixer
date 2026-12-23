"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { formatDate } from "./kit";

type Status = { count: number; last: string | null };
type State = { ready: boolean; error: boolean; byLab: Record<string, Status> };

const LabStatusContext = createContext<State>({ ready: false, error: false, byLab: {} });

/** Fetches saved results for each lab once, so cards can show whether a lab has been done. */
export function LabStatusProvider({ ids, children }: { ids: string[]; children: ReactNode }) {
  const [state, setState] = useState<State>({ ready: false, error: false, byLab: {} });
  const key = ids.join(",");

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      key.split(",").map((id) =>
        fetch(`/api/labs?lab=${encodeURIComponent(id)}`)
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then((d: { results?: { at: string }[] }) => [id, { count: d.results?.length ?? 0, last: d.results?.[0]?.at ?? null }] as const),
      ),
    )
      .then((pairs) => {
        if (!cancelled) setState({ ready: true, error: false, byLab: Object.fromEntries(pairs) });
      })
      .catch(() => {
        if (!cancelled) setState({ ready: true, error: true, byLab: {} });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return <LabStatusContext.Provider value={state}>{children}</LabStatusContext.Provider>;
}

export function LabDone({ id }: { id: string }) {
  const { ready, error, byLab } = useContext(LabStatusContext);
  if (!ready) return <span className="text-xs text-muted">Checking…</span>;
  if (error) return <span className="text-xs text-muted">Status unavailable</span>;
  const s = byLab[id];
  if (!s || s.count === 0) return <span className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">Not done yet</span>;
  return (
    <span className="rounded-full bg-emerald-600/15 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
      ✓ Done · {s.count >= 50 ? "50+" : s.count} {s.count === 1 ? "result" : "results"}
      {s.last ? ` · last ${formatDate(s.last)}` : ""}
    </span>
  );
}
