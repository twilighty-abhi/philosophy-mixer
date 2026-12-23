"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { C, Slider } from "@/components/viz/shared";
import { BarChart, Btn, Card, Intro, PastAttempts, SaveNote, Stat, Typical, useLabResults } from "./kit";

const DAY_MS = 86400000;
const MAX_REVIEWS = 10;
const MAX_DAYS = 5 * 365;
const DEFAULT_REVIEWS = 5;

type ScheduleData = { v: 1; topic: string; start: string; end: string; reviews: string[] };

// ---------------------------------------------------------------------------
// Dates are handled as whole day numbers (days since 1970-01-01 in UTC), so
// daylight-saving changes never shift a review onto the wrong day.
// ---------------------------------------------------------------------------

function toDay(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(t) ? null : Math.round(t / DAY_MS);
}
const toISO = (day: number) => new Date(day * DAY_MS).toISOString().slice(0, 10);
const longDate = (day: number) =>
  new Date(day * DAY_MS).toLocaleDateString(undefined, { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric" });
const shortDate = (day: number) => new Date(day * DAY_MS).toLocaleDateString(undefined, { timeZone: "UTC", day: "numeric", month: "short" });
const shortIso = (iso: string) => {
  const d = toDay(iso);
  return d === null ? iso : shortDate(d);
};
function localToday(): number {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);
}
const days = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
const roughDays = (v: number) => (v < 10 ? v.toFixed(1).replace(/\.0$/, "") : String(Math.round(v)));

// ---------------------------------------------------------------------------
// The schedule
// ---------------------------------------------------------------------------

/**
 * Rough guide from Cepeda et al. (2008): the best gap between study sessions, as a
 * share of the delay until the test, is about 20-40% for a test a week away and
 * 5-10% for a test a year away. Between those two points this interpolates on a log
 * scale; outside them it holds the nearest figure. Both steps are this app's
 * simplification, not part of the finding.
 */
function guideShare(delay: number) {
  const t = Math.min(1, Math.max(0, (Math.log(Math.max(delay, 1e-6)) - Math.log(7)) / (Math.log(365) - Math.log(7))));
  const lo = 0.2 + (0.05 - 0.2) * t;
  const hi = 0.4 + (0.1 - 0.4) * t;
  return { lo, hi, mid: (lo + hi) / 2, outside: delay < 7 || delay > 365 };
}
const target = (delay: number) => (delay > 0 ? guideShare(delay).mid * delay : 0);

/** Root of an increasing function between lo and hi. */
function bisect(f: (x: number) => number, lo: number, hi: number) {
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}

/**
 * Review days (counted from the start) for `n` reviews before day `span`, or null if
 * they do not fit. The first gap is one day and each later gap is longer than the
 * one before by the same factor. The factor is chosen so that the gap before the
 * last review is about the guide's share of the time left after it. With one review,
 * that single gap is set by the guide directly.
 */
function planDays(span: number, n: number): number[] | null {
  if (n < 1 || span < 2 || n > span - 1) return null;
  let raw: number[];
  if (n === 1) {
    raw = [bisect((g) => g - target(span - g), 0, span)];
  } else {
    const total = (r: number) => (Math.abs(r - 1) < 1e-9 ? n : (r ** n - 1) / (r - 1));
    const h = (r: number) => r ** (n - 1) - target(span - total(r));
    if (h(1) > 0) return null;
    let hi = 2;
    while (h(hi) <= 0 && hi < 1e6) hi *= 2;
    const r = bisect(h, 1, hi);
    raw = [];
    let t = 0;
    for (let k = 0; k < n; k++) {
      t += r ** k;
      raw.push(t);
    }
  }
  const out: number[] = [];
  for (const x of raw) {
    let d = Math.max(1, Math.round(x));
    if (out.length && d <= out[out.length - 1]) d = out[out.length - 1] + 1;
    out.push(d);
  }
  return out[out.length - 1] <= span - 1 ? out : null;
}

function maxReviews(span: number) {
  for (let n = MAX_REVIEWS; n >= 1; n--) if (planDays(span, n)) return n;
  return 0;
}

// ---------------------------------------------------------------------------
// Calendar file (RFC 5545), built in the browser
// ---------------------------------------------------------------------------

const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Folds a content line at 75 octets, continuing with CRLF and a space. */
function fold(line: string) {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (bytes + b > limit) {
      parts.push(cur);
      cur = ch;
      bytes = b;
    } else {
      cur += ch;
      bytes += b;
    }
  }
  parts.push(cur);
  return parts.join("\r\n ");
}

function buildIcs(topic: string, start: number, end: number, reviewDays: number[]) {
  const name = topic.trim() || "my material";
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const tag = Math.random().toString(36).slice(2, 8);
  const compact = (d: number) => toISO(d).replace(/-/g, "");
  const event = (day: number, key: string, summary: string, description: string) => [
    "BEGIN:VEVENT",
    `UID:${compact(day)}-${key}-${tag}@mindworks.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(day)}`,
    `DTEND;VALUE=DATE:${compact(day + 1)}`,
    `SUMMARY:${icsText(summary)}`,
    `DESCRIPTION:${icsText(description)}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ];
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mindworks//Review schedule builder//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...event(start, "start", `First study: ${name}`, "Study the material, then close it and write down what you remember."),
    ...reviewDays.flatMap((d, i) =>
      event(
        start + d,
        `review${i + 1}`,
        `Review ${i + 1} of ${reviewDays.length}: ${name}`,
        `Close the book and recall what you can from memory, then check and correct it. Gap since your last session: ${days(d - (i ? reviewDays[i - 1] : 0))}.`,
      ),
    ),
    ...event(end, "end", `Needed by today: ${name}`, "The date you set in the review schedule builder."),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

// ---------------------------------------------------------------------------

export function ReviewScheduleLab() {
  const { results, status, saveState, save } = useLabResults<ScheduleData>("review-schedule-builder");
  const [topic, setTopic] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [n, setN] = useState(DEFAULT_REVIEWS);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  // Today's date is read in a timer callback, not during render, so the server and client renders match.
  useEffect(() => {
    const t = setTimeout(() => {
      const today = localToday();
      setStart((s) => s || toISO(today));
      setEnd((e) => e || toISO(today + 30));
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const s = toDay(start);
  const e = toDay(end);
  const span = s !== null && e !== null ? e - s : null;
  const problem =
    s === null || e === null
      ? "Pick both dates."
      : span! < 2
        ? "Pick a date at least two days after the start."
        : span! > MAX_DAYS
          ? "Pick a date within five years of the start."
          : null;

  const plan = useMemo(() => {
    if (problem || span === null) return null;
    const most = maxReviews(span);
    const count = Math.max(1, Math.min(n, most));
    const reviewDays = planDays(span, count);
    return reviewDays ? { most, count, reviewDays } : null;
  }, [problem, span, n]);

  const data: ScheduleData | null =
    plan && s !== null && e !== null
      ? { v: 1, topic: topic.trim().slice(0, 120), start: toISO(s), end: toISO(e), reviews: plan.reviewDays.map((d) => toISO(s + d)) }
      : null;
  const key = data ? JSON.stringify(data) : null;

  async function keep() {
    if (!data || key === savedKey) return;
    if (await save(data)) setSavedKey(key);
  }

  function download() {
    if (!plan || s === null || e === null) return;
    const ics = buildIcs(topic, s, e, plan.reviewDays);
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "review-schedule.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    void keep();
  }

  const input = "rounded-lg border border-line bg-background px-3 py-2 text-sm";
  const last = plan ? plan.reviewDays[plan.reviewDays.length - 1] : 0;
  const prev = plan && plan.reviewDays.length > 1 ? plan.reviewDays[plan.reviewDays.length - 2] : 0;
  const left = span !== null ? span - last : 0;
  const guide = guideShare(left);

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          The <strong>spacing effect</strong>: the same amount of study spread over several sessions lasts longer than
          the same time crammed into one. How far apart the sessions should be depends on how long you need to remember.
          This tool takes the date you start and the date you need the material for, and lays out review sessions with
          gaps that widen as you go, using the rough guide from the research below.
        </p>
        <p>
          At each review, close the book and write down or say what you remember, then check it against the source and
          correct it. Recalling is what makes the session count; rereading alone does much less (see the{" "}
          <Link href="/labs/retrieval-practice" className="text-accent underline underline-offset-2">
            retrieval lab
          </Link>
          ).
        </p>
        <p className="rounded-lg border border-line px-4 py-3 text-sm">
          <strong>You do not need this for the course&apos;s own flashcards.</strong> The{" "}
          <Link href="/review" className="text-accent underline underline-offset-2">
            Review page
          </Link>{" "}
          already schedules every card automatically, from how well you recalled it last time. Use this builder for
          material outside the app: a textbook chapter, a language, an exam.
        </p>
      </Intro>

      <Card title="Build a schedule">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm sm:col-span-3">
            <span className="text-muted">What are you learning? (optional, used in the calendar entries)</span>
            <input className={input} value={topic} maxLength={120} onChange={(ev) => setTopic(ev.target.value)} placeholder="For example: Module 0, week 1" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted">First study session</span>
            <input type="date" className={input} value={start} onChange={(ev) => setStart(ev.target.value)} />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted">Date you need it for</span>
            <input type="date" className={input} value={end} min={s !== null ? toISO(s + 2) : undefined} onChange={(ev) => setEnd(ev.target.value)} />
          </label>
          <div className="flex flex-col justify-end text-sm text-muted">{span !== null && span > 0 && <p>{days(span)} from start to finish</p>}</div>
        </div>

        {problem && start && end && (
          <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">
            {problem}
          </p>
        )}

        {plan && (
          <div className="mt-5 space-y-2">
            {plan.most > 1 ? (
              <Slider label="Number of reviews" value={plan.count} min={1} max={plan.most} step={1} onChange={setN} />
            ) : (
              <p className="text-sm">Number of reviews: 1</p>
            )}
            {plan.most < MAX_REVIEWS && (
              <p className="text-xs text-muted">
                With {days(span!)}, at most {plan.most} {plan.most === 1 ? "review fits" : "reviews fit"} on separate days with
                widening gaps.
              </p>
            )}
          </div>
        )}
      </Card>

      {plan && s !== null && e !== null && span !== null && (
        <Card title="Your schedule">
          <Timeline span={span} start={s} reviewDays={plan.reviewDays} />

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Reviews" value={plan.count} note={`first on ${shortDate(s + plan.reviewDays[0])}`} />
            <Stat label="Last review" value={shortDate(s + last)} note={`${days(left)} before your date`} />
            <Stat label="Gap before the last review" value={days(last - prev)} note={plan.count === 1 ? "since the first study session" : "since the review before it"} />
          </div>

          <p className="mt-3 text-sm text-muted">
            The rough guide puts the best gap at about {Math.round(guide.lo * 100)} to {Math.round(guide.hi * 100)}% of the
            time left until your date: here about {roughDays(guide.lo * left)} to {roughDays(guide.hi * left)} days. Your last
            gap is {days(last - prev)}.
            {guide.outside &&
              (left < 7
                ? " The guide's figures start at a one-week delay; for shorter delays this tool uses the one-week figure."
                : " The guide's figures stop at a one-year delay; beyond that this tool uses the one-year figure.")}
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-muted">
                  <th className="py-2 pr-4 font-medium">Session</th>
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 font-medium">Day</th>
                  <th className="py-2 pr-4 font-medium">Gap since the last session</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <tr className="border-b border-line/60">
                  <td className="py-2 pr-4">First study</td>
                  <td className="py-2 pr-4">{longDate(s)}</td>
                  <td className="py-2 pr-4">0</td>
                  <td className="py-2 pr-4 text-muted">–</td>
                </tr>
                {plan.reviewDays.map((d, i) => (
                  <tr key={d} className="border-b border-line/60">
                    <td className="py-2 pr-4">Review {i + 1}</td>
                    <td className="py-2 pr-4">{longDate(s + d)}</td>
                    <td className="py-2 pr-4">{d}</td>
                    <td className="py-2 pr-4">{days(d - (i ? plan.reviewDays[i - 1] : 0))}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 pr-4 font-medium">Needed by</td>
                  <td className="py-2 pr-4">{longDate(e)}</td>
                  <td className="py-2 pr-4">{span}</td>
                  <td className="py-2 pr-4">{days(left)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {plan.count > 1 && (
            <div className="mt-4">
              <p className="text-xs text-muted">Gap before each review, in days</p>
              <BarChart
                height={180}
                label={`Gap before each review in days: ${plan.reviewDays.map((d, i) => d - (i ? plan.reviewDays[i - 1] : 0)).join(", ")}`}
                max={Math.max(2, last - prev)}
                bars={plan.reviewDays.map((d, i) => ({ label: `R${i + 1}`, value: d - (i ? plan.reviewDays[i - 1] : 0), color: C.a }))}
              />
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Btn onClick={download}>Download calendar file (.ics)</Btn>
            <Btn kind="secondary" onClick={() => void keep()} disabled={key === savedKey}>
              {key === savedKey ? "Saved" : "Save to past attempts"}
            </Btn>
            <SaveNote state={saveState} />
          </div>
          <p className="mt-2 text-xs text-muted">
            The file is made on this computer and opens in most calendar apps. It holds one all-day entry for the first
            session, one for each review and one for the date you need it by. Downloading also saves the schedule below.
          </p>
        </Card>
      )}

      <Card title="How the dates are worked out">
        <div className="space-y-2 text-sm leading-relaxed">
          <p>
            The first review comes one day after you first study. Each later gap is longer than the one before by the same
            factor, so the gaps widen, much like the lesson&apos;s example of reviewing after 1 day, 3 days, 1 week and 3
            weeks. The factor is chosen so that the gap before your last review is about the share of the remaining time
            that the guide below suggests. With a single review, that one gap is set by the guide directly. Dates are
            rounded to whole days.
          </p>
          <p className="text-muted">
            Stretching the guide between its two published points, and applying it to the last of several reviews, is this
            tool&apos;s own simplification. Treat the result as a sensible default to adjust, not a prescription.
          </p>
        </div>
      </Card>

      <Typical
        sources={[
          { text: "Cepeda, Pashler, Vul, Wixted and Rohrer (2006). Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin 132(3).", doi: "10.1037/0033-2909.132.3.354" },
          { text: "Cepeda, Vul, Rohrer, Wixted and Pashler (2008). Spacing effects in learning: a temporal ridgeline of optimal retention. Psychological Science 19(11).", doi: "10.1111/j.1467-9280.2008.02209.x" },
          { text: "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013). Improving students' learning with effective learning techniques. Psychological Science in the Public Interest 14(1).", doi: "10.1177/1529100612453266" },
          { text: "Ebbinghaus (1885). Über das Gedächtnis (English translation 1913: Memory: A Contribution to Experimental Psychology)." },
          { text: "Course library: Module 0, lesson w1-l1 (retrieval practice and spacing); replication file entry spacing-effect (status: replicated)." },
        ]}
      >
        <p>
          The oldest scientific work on spacing is Hermann Ebbinghaus&apos;s 1885 memory experiments on himself, which also
          gave us the <strong>forgetting curve</strong>: memory for new material falls fast at first and then more slowly.
        </p>
        <p>
          A meta-analysis by Cepeda and colleagues (2006), covering 839 assessments in 317 experiments from 184 articles,
          found that spaced study beats massed study, and that the best gap grows as the time you need to remember grows.
          The replication file marks the spacing effect as <strong>replicated</strong>, though most of the evidence comes
          from verbal tasks in labs.
        </p>
        <p>
          A large follow-up (Cepeda et al., 2008) had more than 1,350 people learn facts, review them after a gap of up to
          3.5 months, and take a test up to a year later. The best gap grew with the test delay but shrank as a share of
          it: about <strong>20 to 40%</strong> of the delay for a test one week away, but only about{" "}
          <strong>5 to 10%</strong> for a test a year away. These are lab-based guides for verbal facts, not a law, and
          that study has not itself been replicated as such, though it fits the wider spacing literature.
        </p>
        <p>
          Dunlosky and colleagues (2013) rated ten popular study techniques and put distributed practice and practice
          testing in the top group, as high utility. Still open: how well lab results carry over to classrooms, to complex
          ideas and to retention over months.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        empty="No schedules saved yet."
        columns={[
          { label: "Topic", cell: (d) => d.topic || "untitled" },
          { label: "From and to", cell: (d) => `${shortIso(d.start)} to ${shortIso(d.end)}` },
          { label: "Reviews", cell: (d) => d.reviews.length },
          { label: "Review dates", cell: (d) => d.reviews.map(shortIso).join(", ") },
        ]}
      />
    </div>
  );
}

/** Start, reviews and need-by date on a linear time axis, so the widening gaps are visible. */
function Timeline({ span, start, reviewDays }: { span: number; start: number; reviewDays: number[] }) {
  const W = 640;
  const H = 150;
  const L = 34;
  const R = W - 34;
  const Y = 74;
  const x = (d: number) => L + (d / span) * (R - L);
  const xs = reviewDays.map(x);

  // Date labels alternate above and below the line, and are skipped where they would collide.
  const lastLabelX = { up: -Infinity, down: -Infinity };
  const labels = reviewDays.map((d, i) => {
    const row: "up" | "down" = i % 2 === 0 ? "up" : "down";
    const px = xs[i];
    if (px - lastLabelX[row] < 62 || R - px < 40) return null;
    lastLabelX[row] = px;
    return { px, row, text: shortDate(start + d) };
  });
  const roomy = (i: number) => (i === 0 || xs[i] - xs[i - 1] >= 18) && (i === xs.length - 1 || xs[i + 1] - xs[i] >= 18);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label={`Timeline from ${longDate(start)} to ${longDate(start + span)}, with reviews on days ${reviewDays.join(", ")}.`}
    >
      <line x1={L} x2={R} y1={Y} y2={Y} stroke={C.soft} strokeWidth="2" />
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={L + f * (R - L)} x2={L + f * (R - L)} y1={Y - 4} y2={Y + 4} stroke={C.soft} />
      ))}
      <circle cx={L} cy={Y} r="6" fill={C.soft} />
      <text x={L} y={Y + 46} fontSize="11" textAnchor="start" fill="currentColor">
        Start
      </text>
      <text x={L} y={Y + 60} fontSize="11" textAnchor="start" fill={C.soft}>
        {shortDate(start)}
      </text>
      <path d={`M ${R} ${Y} V ${Y - 30} l 16 6 l -16 6`} fill={C.b} stroke={C.b} strokeWidth="2" />
      <text x={R + 2} y={Y + 46} fontSize="11" textAnchor="end" fill="currentColor">
        Needed by
      </text>
      <text x={R + 2} y={Y + 60} fontSize="11" textAnchor="end" fill={C.soft}>
        {shortDate(start + span)}
      </text>
      {xs.map((px, i) => (
        <g key={reviewDays[i]}>
          <circle cx={px} cy={Y} r={roomy(i) ? 8 : 5} fill={C.a} stroke="var(--card, white)" strokeWidth="1.5" />
          {roomy(i) && (
            <text x={px} y={Y + 3.5} fontSize="10" textAnchor="middle" fill="white" fontWeight="600">
              {i + 1}
            </text>
          )}
        </g>
      ))}
      {labels.map(
        (l, i) =>
          l && (
            <g key={i}>
              <line x1={l.px} x2={l.px} y1={l.row === "up" ? Y - 10 : Y + 10} y2={l.row === "up" ? Y - 22 : Y + 22} stroke={C.grid} />
              <text x={l.px} y={l.row === "up" ? Y - 27 : Y + 33} fontSize="11" textAnchor="middle" fill="currentColor">
                {l.text}
              </text>
            </g>
          ),
      )}
    </svg>
  );
}
