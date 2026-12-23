"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type ProgressState = {
  ready: boolean;
  completed: Record<string, string>;
  error: string | null;
  toggle: (key: string, done: boolean) => Promise<void>;
};

const ProgressContext = createContext<ProgressState>({
  ready: false,
  completed: {},
  error: null,
  toggle: async () => {},
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completed, setCompleted] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/progress")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (!cancelled) {
          setCompleted(d.completed ?? {});
          setReady(true);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Progress could not be loaded.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = useCallback(async (key: string, done: boolean) => {
    setError(null);
    try {
      const r = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, done }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const d = await r.json();
      setCompleted(d.completed ?? {});
    } catch {
      setError("That change was not saved. Try again.");
    }
  }, []);

  const value = useMemo(() => ({ ready, completed, error, toggle }), [ready, completed, error, toggle]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  return useContext(ProgressContext);
}

export function ProgressError() {
  const { error } = useProgress();
  if (!error) return null;
  return (
    <p role="alert" className="mx-auto mt-4 w-full max-w-5xl rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
      {error}
    </p>
  );
}

export function ProgressBar({ keys, hue }: { keys: string[]; hue?: number }) {
  const { completed, ready } = useProgress();
  const done = keys.filter((k) => completed[k]).length;
  const pct = keys.length ? Math.round((done / keys.length) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={keys.length}
        aria-valuenow={done}
        aria-label="Lessons completed"
      >
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${pct}%`, background: `oklch(0.62 0.14 ${hue ?? 250})` }}
        />
      </div>
      <span className="w-20 text-right text-xs tabular-nums text-muted">
        {ready ? `${done} of ${keys.length}` : `${keys.length} lessons`}
      </span>
    </div>
  );
}

export function LessonTick({ lessonKey }: { lessonKey: string }) {
  const { completed } = useProgress();
  const done = Boolean(completed[lessonKey]);
  return (
    <span
      aria-label={done ? "Completed" : "Not completed"}
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] ${
        done
          ? "border-emerald-600 bg-emerald-600 text-white"
          : "border-black/20 text-transparent dark:border-white/25"
      }`}
    >
      ✓
    </span>
  );
}

export function CompleteButton({ lessonKey }: { lessonKey: string }) {
  const { completed, ready, toggle } = useProgress();
  const [busy, setBusy] = useState(false);
  const done = Boolean(completed[lessonKey]);
  return (
    <button
      type="button"
      disabled={!ready || busy}
      onClick={async () => {
        setBusy(true);
        await toggle(lessonKey, !done);
        setBusy(false);
      }}
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
        done
          ? "border border-emerald-600 text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950"
          : "bg-foreground text-background hover:opacity-85"
      }`}
    >
      {done ? "Completed ✓ (undo)" : "Mark as complete"}
    </button>
  );
}

export type NextUpItem = { key: string; title: string; href: string; moduleTitle: string; week: number };

export function NextUp({ items }: { items: NextUpItem[] }) {
  const { completed, ready } = useProgress();
  const done = items.filter((i) => completed[i.key]).length;
  const next = items.find((i) => !completed[i.key]);
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;
  return (
    <section className="rounded-xl border border-line bg-card p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            {done === 0 ? "Start here" : next ? "Continue" : "Course complete"}
          </p>
          {next ? (
            <>
              <h2 className="mt-1 text-xl font-semibold">{next.title}</h2>
              <p className="mt-1 text-sm text-muted">
                {next.moduleTitle} · week {next.week}
              </p>
            </>
          ) : (
            <h2 className="mt-1 text-xl font-semibold">Every lesson is marked complete.</h2>
          )}
        </div>
        {next && (
          <a href={next.href} className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-85">
            {done === 0 ? "Begin" : "Open lesson"}
          </a>
        )}
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
          <div className="h-full rounded-full bg-emerald-600 transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm tabular-nums text-muted">
          {ready ? `${done} of ${items.length} lessons` : `${items.length} lessons`}
        </span>
      </div>
    </section>
  );
}
