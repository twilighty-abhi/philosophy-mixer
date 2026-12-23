import { connection } from "next/server";
import { activityDays, cardCounts, cardTotals, getStudyTime, journalCount, labResultCounts, quizStats } from "@/lib/db";

const WEEKLY_TARGET_HOURS = 6;
const DAY = 86_400_000;

/** YYYY-MM-DD for a UTC millisecond time shifted by the browser's offset. */
function dayOf(ms: number, offsetMinutes: number) {
  return new Date(ms + offsetMinutes * 60_000).toISOString().slice(0, 10);
}

function addDays(day: string, n: number) {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}

/** The Monday on or before `day`. */
function mondayOf(day: string) {
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  return addDays(day, -((weekday + 6) % 7));
}

function streaks(days: string[], today: string) {
  const set = new Set(days);
  const activeToday = set.has(today);
  // A streak is still alive until the end of today, so count back from yesterday if today is empty.
  let cursor = activeToday ? today : addDays(today, -1);
  let current = 0;
  while (set.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of [...set].sort()) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  return { current, longest, activeToday, activeDays: set.size };
}

export async function GET(request: Request) {
  await connection();
  const raw = Number(new URL(request.url).searchParams.get("tz"));
  const tz = Number.isFinite(raw) ? Math.max(-840, Math.min(840, Math.round(raw))) : 0;

  const nowMs = Date.now();
  const today = dayOf(nowMs, tz);
  const thisWeek = mondayOf(today);
  const firstWeek = addDays(thisWeek, -7 * 7);

  const time = getStudyTime(firstWeek);
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const start = addDays(firstWeek, i * 7);
    const end = addDays(start, 7);
    const seconds = time.filter((t) => t.day >= start && t.day < end).reduce((n, t) => n + t.seconds, 0);
    return { start, seconds };
  });
  const todaySeconds = time.find((t) => t.day === today)?.seconds ?? 0;

  const labs = labResultCounts();

  return Response.json({
    today,
    cards: { ...cardCounts(new Date(nowMs).toISOString()), ...cardTotals(tz, addDays(today, -6)) },
    streak: streaks(activityDays(tz), today),
    week: { start: thisWeek, seconds: weeks[7].seconds, targetHours: WEEKLY_TARGET_HOURS, todaySeconds },
    weeks,
    quiz: quizStats(),
    labs: { total: labs.reduce((n, l) => n + l.n, 0), byLab: labs },
    journal: journalCount(),
  });
}
