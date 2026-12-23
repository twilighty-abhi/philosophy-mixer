"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { C } from "@/components/viz/shared";

// ---------------------------------------------------------------------------
// Saved results
// ---------------------------------------------------------------------------

export type LabResult<T> = { id: number; lab: string; at: string; data: T };

/** Loads past results for one lab from /api/labs and saves new ones. */
export function useLabResults<T>(lab: string) {
  const [results, setResults] = useState<LabResult<T>[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/labs?lab=${encodeURIComponent(lab)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { results?: LabResult<T>[] }) => {
        if (cancelled) return;
        setResults(d.results ?? []);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [lab]);

  const save = useCallback(
    async (data: T) => {
      setSaveState("saving");
      try {
        const r = await fetch("/api/labs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lab, data }),
        });
        if (!r.ok) throw new Error(String(r.status));
        const d = (await r.json()) as { results?: LabResult<T>[] };
        setResults(d.results ?? []);
        setStatus("ready");
        setSaveState("saved");
        return true;
      } catch {
        setSaveState("error");
        return false;
      }
    },
    [lab],
  );

  return { results, status, saveState, save };
}

// ---------------------------------------------------------------------------
// Timing engine
// ---------------------------------------------------------------------------

export class Cancelled extends Error {
  constructor() {
    super("cancelled");
  }
}

export type KeyHit = { key: string; t: number };

/** Normalised key name: lower-case letters, "space", "enter", "arrowleft", "shift+arrowleft" and so on. */
export function keyName(e: KeyboardEvent): string {
  if (e.key === " " || e.code === "Space") return "space";
  const k = e.key.toLowerCase();
  return e.shiftKey && k.startsWith("arrow") ? `shift+${k}` : k;
}

/**
 * Timestamp of an input event on the performance.now() clock. Modern browsers give
 * event.timeStamp on that clock; very old ones used epoch time, so fall back if it
 * is far from now.
 */
export function eventTime(e: { timeStamp: number }): number {
  const now = performance.now();
  return e.timeStamp > 0 && Math.abs(now - e.timeStamp) < 5000 ? e.timeStamp : now;
}

type Waiter = { keys: string[] | null; resolve: (hit: KeyHit | null) => void; hit: KeyHit | null };

/**
 * One run of an experiment. Screen changes happen inside requestAnimationFrame
 * callbacks, and each frame's timestamp is used as the onset time, so onsets are
 * accurate to about one frame. Responses use the keydown event's own timestamp.
 * Cancelling a run (for example on unmount) rejects whatever it is waiting for.
 */
export class Run {
  private cancelled = false;
  private cleanups = new Set<() => void>();
  private waiter: Waiter | null = null;

  get active() {
    return !this.cancelled;
  }

  cancel() {
    this.cancelled = true;
    for (const c of [...this.cleanups]) c();
    this.cleanups.clear();
  }

  /** Resolves with the timestamp of the next animation frame. */
  frame(): Promise<number> {
    return new Promise((resolve, reject) => {
      if (this.cancelled) return reject(new Cancelled());
      const stop = () => {
        cancelAnimationFrame(id);
        reject(new Cancelled());
      };
      const id = requestAnimationFrame((t) => {
        this.cleanups.delete(stop);
        if (this.cancelled) reject(new Cancelled());
        else resolve(t);
      });
      this.cleanups.add(stop);
    });
  }

  /** Runs `paint` in the next frame and returns that frame's time (the onset estimate). */
  async paint(paint: () => void): Promise<number> {
    const t = await this.frame();
    paint();
    return t;
  }

  /**
   * Waits until `ms` have passed since `since` (a frame time), then runs `paint` in
   * that frame and returns the frame time. Stops early if `stop()` becomes true.
   */
  async paintAfter(since: number, ms: number, paint?: () => void, stop?: () => boolean): Promise<number> {
    let t = await this.frame();
    // Allow a few milliseconds of slack so a change due "on" a frame boundary is not pushed a whole frame late.
    while (t - since < ms - 4) {
      if (stop?.()) return t;
      t = await this.frame();
    }
    paint?.();
    return t;
  }

  /** Waits roughly `ms` milliseconds, measured in frames. */
  async wait(ms: number): Promise<number> {
    const start = await this.frame();
    return this.paintAfter(start, ms);
  }

  /**
   * Starts listening for one of `keys` (null means any key). The returned object's
   * `hit` is filled in synchronously by the keydown handler, so a timing loop can
   * check it between frames. Resolves with null on timeout.
   */
  listen(
    keys: string[] | null,
    timeoutMs?: number,
    /** Keys whose auto-repeat events count (for holding an arrow key to adjust something). */
    opts: { repeat?: string[] } = {},
  ): { done: Promise<KeyHit | null>; readonly hit: KeyHit | null; cancel: () => void } {
    if (this.cancelled) return { done: Promise.reject(new Cancelled()), hit: null, cancel: () => {} };
    this.waiter?.resolve(null);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let settled = false;
    const waiter: Waiter = { keys, hit: null, resolve: () => {} };
    const done = new Promise<KeyHit | null>((resolve, reject) => {
      const onKey = (e: KeyboardEvent) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const k = keyName(e);
        if (e.repeat && !opts.repeat?.includes(k)) return;
        if (keys && !keys.includes(k)) return;
        e.preventDefault();
        finish({ key: k, t: eventTime(e) });
      };
      const stop = () => {
        cleanup();
        reject(new Cancelled());
      };
      const cleanup = () => {
        window.removeEventListener("keydown", onKey, true);
        if (timer) clearTimeout(timer);
        this.cleanups.delete(stop);
        if (this.waiter === waiter) this.waiter = null;
      };
      const finish = (hit: KeyHit | null) => {
        if (settled) return;
        settled = true;
        waiter.hit = hit;
        cleanup();
        resolve(hit);
      };
      waiter.resolve = finish;
      window.addEventListener("keydown", onKey, true);
      this.cleanups.add(stop);
      if (timeoutMs !== undefined) timer = setTimeout(() => finish(null), timeoutMs);
    });
    this.waiter = waiter;
    // A listener can be cancelled while nobody is awaiting it; mark the rejection as handled.
    done.catch(() => {});
    return {
      done,
      get hit() {
        return waiter.hit;
      },
      cancel: () => waiter.resolve(null),
    };
  }

  /**
   * Waits for something outside the run, such as a form submit. `register` receives a
   * resolve function to call later; the promise rejects if the run is cancelled first.
   */
  external<T>(register: (resolve: (value: T) => void) => void): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      if (this.cancelled) return reject(new Cancelled());
      const stop = () => reject(new Cancelled());
      this.cleanups.add(stop);
      register((value) => {
        this.cleanups.delete(stop);
        resolve(value);
      });
    });
  }

  /** Feeds an on-screen button press into the current listener, as if it were a key. */
  press(key: string, t: number) {
    const w = this.waiter;
    if (!w || (w.keys && !w.keys.includes(key))) return;
    w.resolve({ key, t });
  }
}

/** Holds the current Run and cancels it on unmount. */
export function useRun() {
  const ref = useRef<Run | null>(null);
  useEffect(() => () => ref.current?.cancel(), []);
  const start = useCallback(() => {
    ref.current?.cancel();
    const r = new Run();
    ref.current = r;
    return r;
  }, []);
  const press = useCallback((key: string, t: number) => ref.current?.press(key, t), []);
  const stop = useCallback(() => {
    ref.current?.cancel();
    ref.current = null;
  }, []);
  return { start, press, stop };
}

/** Move focus off whatever button started the run, so Space and Enter do not re-click it. */
export function focusStage(el: HTMLElement | null) {
  (document.activeElement as HTMLElement | null)?.blur?.();
  el?.focus({ preventScroll: true });
}

// ---------------------------------------------------------------------------
// Randomness and statistics
// ---------------------------------------------------------------------------

/** Fisher-Yates shuffle into a new array. Call it from event handlers, not during render. */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function randInt(min: number, max: number, rand: () => number = Math.random) {
  return min + Math.floor(rand() * (max - min + 1));
}

export function mean(xs: number[]) {
  return xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN;
}

export function median(xs: number[]) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function sd(xs: number[]) {
  if (xs.length < 2) return NaN;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
}

export const ms = (v: number) => (Number.isFinite(v) ? `${Math.round(v)} ms` : "–");
export const pc = (v: number, digits = 0) => (Number.isFinite(v) ? `${(v * 100).toFixed(digits)}%` : "–");

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

// ---------------------------------------------------------------------------
// UI pieces
// ---------------------------------------------------------------------------

export function Btn({
  children,
  onClick,
  kind = "primary",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  kind?: "primary" | "secondary";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const cls =
    kind === "primary"
      ? "bg-foreground text-background hover:opacity-90"
      : "border border-line hover:border-foreground/40";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-40 ${cls}`}
    >
      {children}
    </button>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-background px-1.5 py-0.5 font-mono text-[0.8em] shadow-[0_1px_0_var(--line)]">
      {children}
    </kbd>
  );
}

export function Card({ title, children, id }: { title?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="rounded-xl border border-line bg-card p-5">
      {title && <h2 className="font-semibold">{title}</h2>}
      <div className={title ? "mt-3" : ""}>{children}</div>
    </section>
  );
}

/** "What this measures": shown before the run. */
export function Intro({ children }: { children: ReactNode }) {
  return (
    <Card title="What this measures">
      <div className="space-y-3 text-[0.95rem] leading-relaxed">{children}</div>
    </Card>
  );
}

/** The standing caveat for every lab, plus any lab-specific notes. */
export function Caveat({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-100">
      <strong className="font-semibold">A demonstration, not a measurement.</strong> This is a browser demo run on
      one person. It is not a calibrated psychological test: your screen, keyboard, browser, tiredness and practice
      all move the numbers, and one person&apos;s results cannot confirm or refute a research finding.
      {children && <> {children}</>}
    </div>
  );
}

export type Cite = { text: string; doi?: string };

/** "What research typically finds", with the sources the figures come from. */
export function Typical({ children, sources }: { children: ReactNode; sources: Cite[] }) {
  return (
    <Card title="What research typically finds">
      <div className="space-y-3 text-[0.95rem] leading-relaxed">{children}</div>
      {sources.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-line pt-3 text-xs text-muted">
          {sources.map((s) => (
            <li key={s.text}>
              {s.text}
              {s.doi && (
                <>
                  {" "}
                  <a href={`https://doi.org/${s.doi}`} className="text-accent underline underline-offset-2" target="_blank" rel="noreferrer">
                    doi:{s.doi}
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function Stat({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className="rounded-lg border border-line px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 text-xl font-semibold tabular-nums">{value}</p>
      {note && <p className="mt-0.5 text-xs text-muted">{note}</p>}
    </div>
  );
}

export function SaveNote({ state }: { state: "idle" | "saving" | "saved" | "error" }) {
  if (state === "idle") return null;
  const text = { saving: "Saving…", saved: "Result saved.", error: "This result could not be saved." }[state];
  return (
    <p role="status" className={`text-sm ${state === "error" ? "text-red-700 dark:text-red-300" : "text-muted"}`}>
      {text}
    </p>
  );
}

/** Table of past attempts. `columns` turn one saved result into cells. */
export function PastAttempts<T>({
  results,
  status,
  columns,
  empty = "No attempts saved yet.",
}: {
  results: LabResult<T>[];
  status: "loading" | "ready" | "error";
  columns: { label: string; cell: (data: T) => ReactNode }[];
  empty?: string;
}) {
  return (
    <Card title="Your past attempts">
      {status === "loading" && <p className="text-sm text-muted">Loading…</p>}
      {status === "error" && <p className="text-sm text-red-700 dark:text-red-300">Past results could not be loaded.</p>}
      {status === "ready" && results.length === 0 && <p className="text-sm text-muted">{empty}</p>}
      {status === "ready" && results.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-muted">
                <th className="py-2 pr-4 font-medium">When</th>
                {columns.map((c) => (
                  <th key={c.label} className="py-2 pr-4 font-medium">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id} className="border-b border-line/60 last:border-0">
                  <td className="whitespace-nowrap py-2 pr-4 text-muted">{formatDate(r.at)}</td>
                  {columns.map((c) => (
                    <td key={c.label} className="py-2 pr-4 tabular-nums">
                      {safeCell(c.cell, r.data)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function safeCell<T>(cell: (d: T) => ReactNode, data: T): ReactNode {
  try {
    return cell(data);
  } catch {
    return "–";
  }
}

/** The dark, fixed-colour panel that stimuli appear on (same in light and dark mode). */
export const STAGE_BG = "#16181c";
export const STAGE_FG = "#e8e6e1";

export function Stage({
  children,
  height = 300,
  stageRef,
  label,
  interactive = false,
}: {
  children: ReactNode;
  height?: number;
  stageRef?: React.Ref<HTMLDivElement>;
  label: string;
  /** Holds form controls, so text selection stays enabled. */
  interactive?: boolean;
}) {
  return (
    <div
      ref={stageRef}
      tabIndex={-1}
      aria-label={label}
      className={`relative flex w-full ${interactive ? "" : "select-none"} items-center justify-center overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent`}
      style={{ height, background: STAGE_BG, color: STAGE_FG }}
    >
      {children}
    </div>
  );
}

export type Bar = { label: string; value: number; color?: string; text?: string };

/** Vertical bars with optional labelled reference lines. */
export function BarChart({
  bars,
  max,
  unit,
  refs = [],
  height = 220,
  label,
}: {
  bars: Bar[];
  max: number;
  unit?: (v: number) => string;
  refs?: { value: number; label: string }[];
  height?: number;
  label: string;
}) {
  const W = 560;
  const H = height;
  const PAD = { l: 52, r: 12, t: 16, b: 34 };
  const fmt = unit ?? ((v: number) => String(Math.round(v)));
  const y = (v: number) => PAD.t + (1 - Math.min(Math.max(v, 0), max) / max) * (H - PAD.t - PAD.b);
  const gw = (W - PAD.l - PAD.r) / bars.length;
  const bw = Math.min(90, gw * 0.6);
  const colours = [C.a, C.b, C.good, C.bad];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <g key={g}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(g * max)} y2={y(g * max)} stroke={C.grid} />
          <text x={PAD.l - 6} y={y(g * max) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
            {fmt(g * max)}
          </text>
        </g>
      ))}
      {bars.map((b, i) => {
        const cx = PAD.l + gw * i + gw / 2;
        const v = Number.isFinite(b.value) ? b.value : 0;
        return (
          <g key={b.label}>
            <rect x={cx - bw / 2} y={y(v)} width={bw} height={H - PAD.b - y(v)} rx="3" fill={b.color ?? colours[i % colours.length]} />
            <text x={cx} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
              {b.text ?? (Number.isFinite(b.value) ? fmt(b.value) : "–")}
            </text>
            <text x={cx} y={H - 12} textAnchor="middle" fontSize="12" fill="currentColor">
              {b.label}
            </text>
          </g>
        );
      })}
      {refs.map((r) => (
        <g key={r.label}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(r.value)} y2={y(r.value)} stroke={C.soft} strokeDasharray="5 4" />
          <text x={W - PAD.r} y={y(r.value) - 5} textAnchor="end" fontSize="11" fill={C.soft}>
            {r.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Histogram of values in fixed bins, one or two overlaid series. */
export function Histogram({
  series,
  min,
  max,
  bins = 16,
  label,
  unit = "ms",
}: {
  series: { name: string; values: number[]; color: string }[];
  min: number;
  max: number;
  bins?: number;
  label: string;
  unit?: string;
}) {
  const W = 560;
  const H = 200;
  const PAD = { l: 34, r: 12, t: 12, b: 34 };
  const step = (max - min) / bins;
  const counts = series.map((s) => {
    const c = new Array(bins).fill(0) as number[];
    for (const v of s.values) {
      const i = Math.min(bins - 1, Math.max(0, Math.floor((v - min) / step)));
      c[i]++;
    }
    return c;
  });
  const top = Math.max(1, ...counts.flat());
  const x = (v: number) => PAD.l + ((v - min) / (max - min)) * (W - PAD.l - PAD.r);
  const y = (n: number) => PAD.t + (1 - n / top) * (H - PAD.t - PAD.b);
  const bw = (W - PAD.l - PAD.r) / bins;
  return (
    <div>
      <div className="flex flex-wrap gap-4 text-sm">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 w-full" role="img" aria-label={label}>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {counts.map((c, si) =>
          c.map((n, i) =>
            n > 0 ? (
              <rect
                key={`${si}-${i}`}
                x={PAD.l + i * bw + 1}
                y={y(n)}
                width={bw - 2}
                height={y(0) - y(n)}
                fill={series[si].color}
                opacity={series.length > 1 ? 0.6 : 0.9}
                rx="2"
              />
            ) : null,
          ),
        )}
        {Array.from({ length: 5 }, (_, i) => min + ((max - min) * i) / 4).map((v) => (
          <text key={v} x={x(v)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {Math.round(v)}
            {unit}
          </text>
        ))}
      </svg>
    </div>
  );
}
