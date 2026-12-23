"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatWhen } from "@/components/dashboard";
import { StateSpot } from "@/components/art/spots/states";

export type LessonIndex = Record<string, { title: string; module: string }>;

type DueCard = { id: string; lessonKey: string; front: string; back: string };
type Counts = { total: number; due: number; next: string | null };
type Payload = { due: DueCard[]; counts: Counts };
/** A payload plus when it arrived, so "due soon" can be judged without reading the clock during render. */
type Loaded = Payload & { at: number };
type Rating = 1 | 2 | 3 | 4;

const RATINGS: { value: Rating; label: string; hint: string; tone: string }[] = [
  { value: 1, label: "Again", hint: "Forgot it", tone: "border-red-600/50 hover:bg-red-600/10 text-red-700 dark:text-red-400" },
  { value: 2, label: "Hard", hint: "Got it with effort", tone: "border-amber-600/50 hover:bg-amber-600/10 text-amber-700 dark:text-amber-400" },
  { value: 3, label: "Good", hint: "Got it", tone: "border-emerald-600/50 hover:bg-emerald-600/10 text-emerald-700 dark:text-emerald-400" },
  { value: 4, label: "Easy", hint: "Instant", tone: "border-sky-600/50 hover:bg-sky-600/10 text-sky-700 dark:text-sky-400" },
];

function Multiline({ text }: { text: string }) {
  return <p className="whitespace-pre-wrap">{text}</p>;
}

export function ReviewSession({ lessons }: { lessons: LessonIndex }) {
  const [payload, setPayload] = useState<Loaded | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [tally, setTally] = useState<Record<Rating, number>>({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const startedAt = useRef<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const [reloading, setReloading] = useState(false);
  const reload = useCallback(() => {
    setReloading(true);
    fetch("/api/cards")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Payload) => setPayload({ due: d.due, counts: d.counts, at: Date.now() }))
      .catch(() => setSaveError(true))
      .finally(() => setReloading(false));
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/cards")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Payload) => {
        if (!cancelled) setPayload({ due: d.due, counts: d.counts, at: Date.now() });
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const card = payload?.due[0] ?? null;
  const reviewed = tally[1] + tally[2] + tally[3] + tally[4];

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || busy) return;
      setBusy(true);
      setSaveError(false);
      startedAt.current ??= Date.now();
      try {
        const r = await fetch("/api/cards", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: card.id, rating }),
        });
        if (!r.ok) throw new Error(String(r.status));
        const d = (await r.json()) as Payload;
        setPayload({ due: d.due, counts: d.counts, at: Date.now() });
        setTally((t) => ({ ...t, [rating]: t[rating] + 1 }));
        setElapsed(Date.now() - (startedAt.current ?? Date.now()));
        setRevealed(false);
      } catch {
        setSaveError(true);
      } finally {
        setBusy(false);
      }
    },
    [card, busy],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (!card) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        startedAt.current ??= Date.now();
        setRevealed(true);
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        e.preventDefault();
        void rate(Number(e.key) as Rating);
      } else if (revealed && e.key === " ") {
        // Space on the answer side would otherwise scroll the page.
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, revealed, rate]);

  if (loadError) {
    return (
      <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
        The cards could not be loaded. Is the app server running?
      </p>
    );
  }

  if (!payload) {
    return <div className="h-72 animate-pulse rounded-xl border border-line bg-card" aria-label="Loading cards" />;
  }

  if (!card) {
    if (reviewed > 0) {
      return (
        <Summary
          tally={tally}
          elapsed={elapsed}
          counts={payload.counts}
          loadedAt={payload.at}
          onReload={reload}
          reloading={reloading}
        />
      );
    }
    return <Empty counts={payload.counts} />;
  }

  const lesson = lessons[card.lessonKey];
  const left = payload.counts.due;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span className="tabular-nums" role="status">
          {left} {left === 1 ? "card" : "cards"} left
          {reviewed > 0 && ` · ${reviewed} reviewed`}
        </span>
        {lesson && (
          <Link href={`/modules/${card.lessonKey}`} className="text-accent underline underline-offset-2">
            From: {lesson.title}
          </Link>
        )}
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-emerald-600 transition-[width] duration-300"
          style={{ width: `${Math.round((reviewed / (reviewed + left)) * 100)}%` }}
        />
      </div>

      <article className="rounded-xl border border-line bg-card" aria-live="polite">
        <div className="px-6 py-8 sm:px-10">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Question</p>
          <div className="mt-2 text-lg font-medium leading-relaxed">
            <Multiline text={card.front} />
          </div>
        </div>
        {revealed && (
          <div className="border-t border-line px-6 py-8 sm:px-10">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">Answer</p>
            <div className="mt-2 leading-relaxed">
              <Multiline text={card.back} />
            </div>
          </div>
        )}
      </article>

      {!revealed ? (
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => {
              startedAt.current ??= Date.now();
              setRevealed(true);
            }}
            className="rounded-md bg-foreground px-6 py-2.5 text-sm font-medium text-background hover:opacity-85"
          >
            Show answer
          </button>
          <p className="text-xs text-muted">
            Try to answer in your head first. Press <Kbd>Space</Kbd> to reveal.
          </p>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RATINGS.map((r) => (
              <button
                key={r.value}
                type="button"
                disabled={busy}
                onClick={() => void rate(r.value)}
                className={`rounded-lg border bg-card px-3 py-2.5 text-left transition-colors disabled:opacity-50 ${r.tone}`}
              >
                <span className="flex items-center justify-between font-medium">
                  {r.label} <Kbd>{r.value}</Kbd>
                </span>
                <span className="block text-xs text-muted">{r.hint}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-muted">How well did you recall it? Keys 1 to 4 also work.</p>
        </div>
      )}

      {saveError && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          That rating was not saved. Try again.
        </p>
      )}
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted">{children}</kbd>
  );
}

function Empty({ counts }: { counts: Counts }) {
  return (
    <div className="rounded-xl border border-line bg-card px-6 py-10 text-center">
      <StateSpot name="noCardsDue" className="mx-auto mb-4 w-24" />
      <p className="text-lg font-semibold">Nothing to review right now.</p>
      {counts.total === 0 ? (
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Your deck is empty. Each lesson&apos;s flashcards are added when you mark that lesson complete.
        </p>
      ) : (
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {counts.total} {counts.total === 1 ? "card is" : "cards are"} in your deck.
          {counts.next ? ` The next one is due ${formatWhen(counts.next)}.` : ""}
        </p>
      )}
      <Link href="/" className="mt-5 inline-block rounded-md border border-line px-4 py-2 text-sm font-medium hover:bg-black/[0.03] dark:hover:bg-white/[0.04]">
        Back to the course
      </Link>
    </div>
  );
}

function Summary({
  tally,
  elapsed,
  counts,
  loadedAt,
  onReload,
  reloading,
}: {
  tally: Record<Rating, number>;
  elapsed: number;
  counts: Counts;
  loadedAt: number;
  onReload: () => void;
  reloading: boolean;
}) {
  const soon = counts.next !== null && Date.parse(counts.next) - loadedAt < 30 * 60_000;
  const total = tally[1] + tally[2] + tally[3] + tally[4];
  const recalled = total - tally[1];
  const minutes = Math.max(1, Math.round(elapsed / 60000));
  return (
    <div className="rounded-xl border border-line bg-card px-6 py-8">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Session complete</p>
          <p className="mt-1 text-2xl font-semibold">
            {total} {total === 1 ? "card" : "cards"} reviewed in about {minutes} {minutes === 1 ? "minute" : "minutes"}.
          </p>
          <p className="mt-1 text-sm text-muted">
            You recalled {recalled} of {total} ({Math.round((recalled / total) * 100)}%).
          </p>
        </div>
        <StateSpot name="sessionDone" className="w-16 sm:w-20" />
      </div>
      <div className="mt-5 flex h-3 overflow-hidden rounded-full" aria-hidden>
        {RATINGS.map((r) =>
          tally[r.value] ? (
            <div
              key={r.value}
              style={{ flexGrow: tally[r.value] }}
              className={{ 1: "bg-red-600", 2: "bg-amber-500", 3: "bg-emerald-600", 4: "bg-sky-600" }[r.value]}
            />
          ) : null,
        )}
      </div>
      <dl className="mt-4 grid grid-cols-4 gap-2 text-sm">
        {RATINGS.map((r) => (
          <div key={r.value}>
            <dt className="text-muted">{r.label}</dt>
            <dd className="text-lg font-semibold tabular-nums">{tally[r.value]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-muted">
        {counts.next ? `Next card due ${formatWhen(counts.next)}.` : "No more cards are scheduled."} Cards you found hard
        come back sooner.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-85">
          Back to the course
        </Link>
        {soon && (
          <button
            type="button"
            onClick={onReload}
            disabled={reloading}
            className="rounded-md border border-line px-4 py-2 text-sm font-medium hover:bg-black/[0.03] disabled:opacity-50 dark:hover:bg-white/[0.04]"
          >
            {reloading ? "Checking…" : "Check for cards due again"}
          </button>
        )}
      </div>
    </div>
  );
}
