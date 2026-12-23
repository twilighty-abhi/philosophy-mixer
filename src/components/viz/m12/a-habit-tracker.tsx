"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

const STUDY_DAYS = 84; // 12 weeks, the length of Lally and colleagues' (2010) study
const SHOW_DAYS = 260;
const MIN_T = 18; // fastest person in the study
const MAX_T = 254; // slowest, extrapolated beyond day 84
const AVG_T = 66; // about 66 days, reported as an average in secondary summaries

// Illustrative model, not fitted to anyone's data. On each day the behaviour is done,
// automaticity closes a fixed share of the gap to the person's plateau. The share is set
// so that, done every day, this person reaches 95% of the plateau on day T. A missed day adds nothing.
function curve(T: number, done: (d: number) => boolean) {
  const r = 1 - Math.pow(0.05, 1 / T);
  let a = 0;
  const pts: [number, number][] = [[0, 0]];
  let reached: number | null = null;
  for (let d = 1; d <= SHOW_DAYS; d++) {
    if (done(d)) a += r * (1 - a);
    pts.push([d, a]);
    if (reached === null && a >= 0.95 - 1e-9) reached = d;
  }
  return { pts, reached };
}

export function HabitTracker() {
  const [T, setT] = useState(AVG_T);
  const [consistency, setConsistency] = useState(1);
  const [seed, setSeed] = useState(11);
  const [manual, setManual] = useState<Set<number>>(new Set());

  // Which of the 84 tracked days are missed: random misses from the consistency setting, plus any the learner clicks.
  const missed = useMemo(() => {
    const rand = rng(seed);
    const m = new Set<number>();
    for (let d = 1; d <= SHOW_DAYS; d++) if (rand() > consistency) m.add(d);
    manual.forEach((d) => (m.has(d) ? m.delete(d) : m.add(d)));
    return m;
  }, [seed, consistency, manual]);

  const { pts, reached } = useMemo(() => curve(T, (d) => !missed.has(d)), [T, missed]);
  const perfect = useMemo(() => curve(T, () => true), [T]);
  const at84 = pts[STUDY_DAYS][1];
  const missedIn84 = [...missed].filter((d) => d <= STUDY_DAYS).length;

  const W = 640;
  const H = 230;
  const PAD = { l: 44, r: 12, t: 12, b: 50 };
  const x = (d: number) => PAD.l + (d / SHOW_DAYS) * (W - PAD.l - PAD.r);
  const y = (a: number) => PAD.t + (1 - a) * (H - PAD.t - PAD.b);

  function toggle(d: number) {
    setManual((s) => {
      const n = new Set(s);
      if (n.has(d)) n.delete(d);
      else n.add(d);
      return n;
    });
  }

  return (
    <Frame
      title="Track a new habit for 12 weeks"
      caption={`An illustrative model, not data. The range of 18 to 254 days and the figure of about 66 days come from Lally and colleagues (2010); the top of the range was extrapolated beyond the 84-day study, and the "random person" is drawn at random within the range, not from the study's real spread. In this model, as in the study, an occasional missed day barely changes the curve.`}
    >
      <div className="space-y-2">
        <Slider label="Days this person needs (if done daily)" value={T} min={MIN_T} max={MAX_T} step={1} onChange={setT} format={(v) => `${v} d`} />
        <Slider label="Chance of doing it each day" value={consistency} min={0.5} max={1} step={0.05} onChange={setConsistency} format={(v) => pct(v)} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={T === MIN_T} onClick={() => setT(MIN_T)}>
          Fastest: 18 days
        </Pill>
        <Pill active={T === AVG_T} onClick={() => setT(AVG_T)}>
          About 66 days
        </Pill>
        <Pill active={T === MAX_T} onClick={() => setT(MAX_T)}>
          Slowest: 254 days
        </Pill>
        <Pill onClick={() => setT(Math.round(Math.exp(Math.log(MIN_T) + Math.random() * (Math.log(MAX_T) - Math.log(MIN_T)))))}>Random person</Pill>
        <Pill active={T === 21} onClick={() => setT(21)}>
          The &quot;21 days&quot; myth
        </Pill>
      </div>

      <p className="mt-3 text-sm text-muted">The 12-week tracker. Click a day to mark it missed or done.</p>
      <div className="mt-1 grid gap-1" style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }} role="group" aria-label="84-day tracker, 12 columns of 7 days">
        {Array.from({ length: 12 }, (_, w) => (
          <div key={w} className="grid gap-1">
            {Array.from({ length: 7 }, (_, i) => {
              const d = w * 7 + i + 1;
              const miss = missed.has(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggle(d)}
                  aria-label={`Day ${d}: ${miss ? "missed" : "done"}`}
                  aria-pressed={!miss}
                  className="h-4 rounded-sm border border-line"
                  style={{ background: miss ? "transparent" : C.good }}
                />
              );
            })}
          </div>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Automaticity curve. On day 84 automaticity is ${pct(at84)} of this person's plateau, with ${missedIn84} missed days. ${reached ? `95% is reached on day ${reached}.` : "95% is not reached within 260 days."}`}
      >
        <rect x={x(MIN_T)} y={H - PAD.b + 22} width={x(MAX_T) - x(MIN_T)} height={8} rx={3} fill={C.b} fillOpacity={0.3} />
        <text x={x(MIN_T)} y={H - 4} fontSize="10" fill={C.soft}>
          study range: 18 to 254 days
        </text>
        <line x1={x(AVG_T)} x2={x(AVG_T)} y1={PAD.t} y2={H - PAD.b + 30} stroke={C.b} strokeDasharray="3 3" />
        <text x={x(AVG_T) + 4} y={PAD.t + 10} fontSize="10" fill={C.b}>
          about 66 days
        </text>
        <rect x={x(STUDY_DAYS)} y={PAD.t} width={x(SHOW_DAYS) - x(STUDY_DAYS)} height={H - PAD.t - PAD.b} fill={C.grid} fillOpacity={0.5} />
        <text x={x(STUDY_DAYS) + 6} y={H - PAD.b - 6} fontSize="10" fill={C.soft}>
          beyond the 12-week study (extrapolated)
        </text>
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="10" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {[0, 21, 84, 150, 260].map((d) => (
          <text key={d} x={x(d)} y={H - PAD.b + 14} textAnchor="middle" fontSize="10" fill={C.soft}>
            {d === 0 ? "start" : `day ${d}`}
          </text>
        ))}
        <polyline fill="none" stroke={C.soft} strokeDasharray="4 4" strokeWidth="1.5" points={perfect.pts.map(([d, a]) => `${x(d)},${y(a)}`).join(" ")} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map(([d, a]) => `${x(d)},${y(a)}`).join(" ")} />
        <circle cx={x(STUDY_DAYS)} cy={y(at84)} r="5" fill={C.a} />
      </svg>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>
          Day 84: <strong className="tabular-nums">{pct(at84)}</strong> of plateau, {missedIn84} missed day{missedIn84 === 1 ? "" : "s"}.{" "}
          {reached ? <>Near-automatic (95%) on day <strong>{reached}</strong>.</> : "Not near-automatic within 260 days."}
          <span className="text-muted"> Dashed line: never missing a day.</span>
        </p>
        <div className="flex gap-3">
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
            New random misses
          </button>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setManual(new Set());
              setConsistency(1);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </Frame>
  );
}
