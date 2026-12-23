"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useProgress } from "@/components/progress";
import { StateSpot } from "@/components/art/spots/states";

export type Dashboard = {
  today: string;
  cards: {
    total: number;
    due: number;
    next: string | null;
    cards: number;
    reviewedCards: number;
    reviews: number;
    reviewsSince: number;
    again: number;
  };
  streak: { current: number; longest: number; activeToday: boolean; activeDays: number };
  week: { start: string; seconds: number; targetHours: number; todaySeconds: number };
  weeks: { start: string; seconds: number }[];
  quiz: { lesson_key: string; answered: number; correct: number }[];
  labs: { total: number; byLab: { lab: string; n: number; last: string }[] };
  journal: number;
};

/** Loads /api/dashboard once, with the browser's time zone so days are local days. */
export function useDashboard() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const tz = -new Date().getTimezoneOffset();
    fetch(`/api/dashboard?tz=${tz}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Dashboard) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return { data, error };
}

export function formatDuration(seconds: number) {
  if (seconds < 60) return seconds > 0 ? "under a minute" : "0 min";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "in 5 minutes", "tomorrow at 09:30", "on 4 Jan". */
export function formatWhen(iso: string) {
  const t = new Date(iso);
  const diff = t.getTime() - Date.now();
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (diff < 60_000) return "now";
  if (diff < 3_600_000) return rtf.format(Math.round(diff / 60_000), "minute");
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const dayDiff = Math.floor((t.getTime() - startOfToday.getTime()) / 86_400_000);
  const time = t.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  if (dayDiff === 0) return `today at ${time}`;
  if (dayDiff === 1) return `tomorrow at ${time}`;
  if (dayDiff < 7) return `${t.toLocaleDateString(undefined, { weekday: "long" })} at ${time}`;
  return `on ${t.toLocaleDateString(undefined, { day: "numeric", month: "short", year: dayDiff > 300 ? "numeric" : undefined })}`;
}

function Tile({
  label,
  children,
  sub,
  href,
  art,
}: {
  label: string;
  children: React.ReactNode;
  sub?: React.ReactNode;
  href?: string;
  /** Optional small illustration shown in the tile's top-right corner. */
  art?: React.ReactNode;
}) {
  const text = (
    <>
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
      <div className="mt-1 text-2xl font-semibold tabular-nums">{children}</div>
      {sub && <div className="mt-1 text-sm text-muted">{sub}</div>}
    </>
  );
  const body = art ? (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">{text}</div>
      {art}
    </div>
  ) : (
    text
  );
  const cls = "block h-full rounded-xl border border-line bg-card p-4";
  return href ? (
    <Link href={href} className={`${cls} transition-shadow hover:shadow-md`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Today strip on the home page: cards due, streak, hours this week. */
export function TodayStrip() {
  const { data, error } = useDashboard();
  if (error) return null;
  const dash = "–";
  const hours = data ? data.week.seconds / 3600 : 0;
  const target = data?.week.targetHours ?? 6;
  const pct = Math.min(100, Math.round((hours / target) * 100));
  return (
    <section aria-label="Today" className="grid gap-3 sm:grid-cols-3">
      <Tile
        label="Cards due"
        href="/review"
        sub={
          !data
            ? " "
            : data.cards.due > 0
              ? <span className="text-accent">Review now →</span>
              : data.cards.total === 0
                ? "Cards are added when you finish a lesson"
                : data.cards.next
                  ? `Next ${formatWhen(data.cards.next)}`
                  : "Nothing scheduled"
        }
      >
        {data ? data.cards.due : dash}
      </Tile>
      <Tile
        label="Streak"
        art={<StateSpot name="streak" className="w-11" />}
        sub={
          !data
            ? " "
            : data.streak.current === 0
              ? "Study today to start one"
              : data.streak.activeToday
                ? "Today counts already"
                : "Study today to keep it going"
        }
      >
        {data ? `${data.streak.current} ${data.streak.current === 1 ? "day" : "days"}` : dash}
      </Tile>
      <Tile
        label="This week"
        sub={
          <span className="mt-1 flex items-center gap-2">
            <span
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
              role="progressbar"
              aria-label="Hours studied this week"
              aria-valuemin={0}
              aria-valuemax={target}
              aria-valuenow={Math.round(hours * 10) / 10}
            >
              <span
                className="block h-full rounded-full bg-emerald-600 transition-[width] duration-500"
                style={{ width: `${pct}%` }}
              />
            </span>
            <span className="text-xs tabular-nums">{pct}%</span>
          </span>
        }
      >
        {data ? (
          <>
            {hours.toFixed(1)} <span className="text-base font-normal text-muted">of {target} h</span>
          </>
        ) : (
          dash
        )}
      </Tile>
    </section>
  );
}

/** Simple SVG bar chart of study hours per week. */
export function WeeklyChart({ weeks, targetHours }: { weeks: { start: string; seconds: number }[]; targetHours: number }) {
  const W = 640;
  const H = 220;
  const pad = { top: 16, right: 12, bottom: 34, left: 36 };
  const hours = weeks.map((w) => w.seconds / 3600);
  const max = Math.max(targetHours, ...hours, 1);
  const top = Math.ceil(max);
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const slot = innerW / weeks.length;
  const barW = Math.min(44, slot * 0.6);
  const y = (h: number) => pad.top + innerH - (h / top) * innerH;
  const ticks = Array.from(new Set([0, Math.round(top / 2), top]));
  const label = (day: string) =>
    new Date(`${day}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short" });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Study hours per week for the last ${weeks.length} weeks`}
    >
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.left} x2={W - pad.right} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
          <text x={pad.left - 8} y={y(t) + 4} textAnchor="end" className="fill-muted text-[11px]">
            {t}h
          </text>
        </g>
      ))}
      <line
        x1={pad.left}
        x2={W - pad.right}
        y1={y(targetHours)}
        y2={y(targetHours)}
        className="stroke-accent"
        strokeWidth={1.5}
        strokeDasharray="5 4"
      />
      <text x={W - pad.right} y={y(targetHours) - 5} textAnchor="end" className="fill-accent text-[11px]">
        target {targetHours}h
      </text>
      {weeks.map((w, i) => {
        const h = hours[i];
        const x = pad.left + slot * i + (slot - barW) / 2;
        const current = i === weeks.length - 1;
        return (
          <g key={w.start}>
            <title>{`Week of ${label(w.start)}: ${formatDuration(w.seconds)}`}</title>
            <rect
              x={x}
              y={y(h)}
              width={barW}
              height={Math.max(0, y(0) - y(h))}
              rx={3}
              className={h >= targetHours ? "fill-emerald-600" : current ? "fill-accent" : "fill-accent/60"}
            />
            {h > 0 && (
              <text x={x + barW / 2} y={y(h) - 4} textAnchor="middle" className="fill-foreground text-[10px]">
                {h.toFixed(1)}
              </text>
            )}
            <text x={x + barW / 2} y={H - pad.bottom + 16} textAnchor="middle" className="fill-muted text-[11px]">
              {current ? "This week" : label(w.start)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export type ModuleRow = { slug: string; number: number; title: string; hue: number; lessonKeys: string[]; finished: number };

/** The /progress page. */
export function ProgressDashboard({ modules }: { modules: ModuleRow[] }) {
  const { data, error } = useDashboard();
  const { completed, ready } = useProgress();

  const allKeys = modules.flatMap((m) => m.lessonKeys);
  const doneTotal = allKeys.filter((k) => completed[k]).length;

  const quizByModule = new Map<string, { answered: number; correct: number }>();
  for (const s of data?.quiz ?? []) {
    const slug = s.lesson_key.split("/")[0];
    const cur = quizByModule.get(slug) ?? { answered: 0, correct: 0 };
    cur.answered += s.answered;
    cur.correct += s.correct;
    quizByModule.set(slug, cur);
  }
  const quizAll = [...quizByModule.values()].reduce(
    (a, b) => ({ answered: a.answered + b.answered, correct: a.correct + b.correct }),
    { answered: 0, correct: 0 },
  );
  const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
  const totalSeconds8 = data?.weeks.reduce((n, w) => n + w.seconds, 0) ?? 0;

  return (
    <div className="space-y-8">
      {error && (
        <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          Your statistics could not be loaded.
        </p>
      )}

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Lessons done" sub={`of ${allKeys.length} (${pct(doneTotal, allKeys.length)}%)`}>
          {ready ? doneTotal : "–"}
        </Tile>
        <Tile
          label="Quiz, first try"
          sub={data ? (quizAll.answered ? `${quizAll.correct} of ${quizAll.answered} questions` : "No questions answered yet") : " "}
        >
          {data ? (quizAll.answered ? `${pct(quizAll.correct, quizAll.answered)}%` : "–") : "–"}
        </Tile>
        <Tile
          label="Streak"
          art={<StateSpot name="streak" className="w-11" />}
          sub={data ? `Longest ${data.streak.longest} · ${data.streak.activeDays} active ${data.streak.activeDays === 1 ? "day" : "days"}` : " "}
        >
          {data ? `${data.streak.current} ${data.streak.current === 1 ? "day" : "days"}` : "–"}
        </Tile>
        <Tile label="Lab results" sub={data ? `${data.labs.byLab.length} ${data.labs.byLab.length === 1 ? "lab" : "labs"} run` : " "}>
          {data ? data.labs.total : "–"}
        </Tile>
      </section>

      {ready && doneTotal === 0 && (
        <section className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-card p-5">
          <StateSpot name="nothingYet" className="w-16" />
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">Nothing completed yet</h2>
            <p className="mt-1 text-sm text-muted">
              Mark a lesson complete when you finish it and it is counted here. Its flashcards join your review deck at
              the same time.
            </p>
          </div>
          <Link href="/" className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-85">
            Start the course
          </Link>
        </section>
      )}

      <section className="rounded-xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Study time, last 8 weeks</h2>
          {data && (
            <p className="text-sm text-muted">
              {formatDuration(totalSeconds8)} in total · {formatDuration(data.week.todaySeconds)} today
            </p>
          )}
        </div>
        <div className="mt-4">
          {data ? (
            <WeeklyChart weeks={data.weeks} targetHours={data.week.targetHours} />
          ) : (
            <div className="h-48 animate-pulse rounded-lg bg-black/[0.04] dark:bg-white/[0.05]" />
          )}
        </div>
        <p className="mt-2 text-xs text-muted">
          Time is counted while a lesson or the review page is open and visible. Weeks start on Monday.
        </p>
      </section>

      <section className="rounded-xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Flashcards</h2>
          <Link href="/review" className="text-sm text-accent underline underline-offset-2">
            Go to review
          </Link>
        </div>
        {data ? (
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-5">
            {[
              ["In the deck", data.cards.total],
              ["Due now", data.cards.due],
              ["Ever reviewed", data.cards.reviewedCards],
              ["Reviews, last 7 days", data.cards.reviewsSince],
              ["Again rate", data.cards.reviews ? `${pct(data.cards.again, data.cards.reviews)}%` : "–"],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="text-muted">{k}</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="mt-4 h-12 animate-pulse rounded-lg bg-black/[0.04] dark:bg-white/[0.05]" />
        )}
        {data && data.cards.next && data.cards.due === 0 && (
          <p className="mt-3 text-sm text-muted">Next card due {formatWhen(data.cards.next)}.</p>
        )}
      </section>

      <section className="rounded-xl border border-line bg-card">
        <h2 className="border-b border-line px-5 py-3 font-semibold">By module</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-2 font-medium">Module</th>
                <th className="px-3 py-2 font-medium">Lessons completed</th>
                <th className="px-3 py-2 text-right font-medium">Quiz, first try</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line">
              {modules.map((m) => {
                const done = m.lessonKeys.filter((k) => completed[k]).length;
                const p = pct(done, m.lessonKeys.length);
                const q = quizByModule.get(m.slug);
                return (
                  <tr key={m.slug}>
                    <td className="px-5 py-3">
                      <Link href={`/modules/${m.slug}`} className="flex items-center gap-3 hover:underline">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white"
                          style={{ background: `oklch(0.55 0.13 ${m.hue})` }}
                        >
                          {m.number}
                        </span>
                        <span>
                          <span className="block font-medium">{m.title}</span>
                          <span className="block text-xs text-muted">
                            {m.finished} of {m.lessonKeys.length} lessons written
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="min-w-48 px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                          <div
                            className="h-full rounded-full transition-[width] duration-500"
                            style={{ width: `${p}%`, background: `oklch(0.62 0.14 ${m.hue})` }}
                          />
                        </div>
                        <span className="w-16 text-right text-xs tabular-nums text-muted">
                          {ready ? `${done} / ${m.lessonKeys.length}` : m.lessonKeys.length}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {q && q.answered ? (
                        <span title={`${q.correct} of ${q.answered} questions right on the first try`}>
                          {pct(q.correct, q.answered)}%{" "}
                          <span className="text-xs text-muted">
                            ({q.correct}/{q.answered})
                          </span>
                        </span>
                      ) : (
                        <span className="text-muted">–</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {data && data.labs.byLab.length > 0 && (
        <section className="rounded-xl border border-line bg-card p-5">
          <h2 className="font-semibold">Lab results</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {data.labs.byLab.map((l) => (
              <li key={l.lab} className="flex items-center justify-between gap-3 py-2">
                <span className="font-medium">{l.lab.replace(/-/g, " ")}</span>
                <span className="text-muted">
                  {l.n} {l.n === 1 ? "run" : "runs"} · last {new Date(l.last).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data && (
        <p className="text-sm text-muted">
          {data.journal} journal {data.journal === 1 ? "entry" : "entries"} saved.{" "}
          <Link href="/journal" className="text-accent underline underline-offset-2">
            Open the journal
          </Link>
        </p>
      )}
    </div>
  );
}
