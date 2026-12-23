"use client";

import { useEffect, useMemo, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 50, r: 14, t: 16, b: 36 };
const TRAIN = 400; // ticks of training
const EXT = 400; // ticks of extinction (no rewards at all)
const TOTAL = TRAIN + EXT;

type Sched = "crf" | "fr" | "vr" | "fi" | "vi";

const INFO: Record<Sched, { label: string; rule: string; tau: number }> = {
  crf: { label: "Every press", rule: "Every press is rewarded (continuous reinforcement).", tau: 35 },
  fr: { label: "Fixed ratio", rule: "Every 10th press is rewarded.", tau: 80 },
  vr: { label: "Variable ratio", rule: "On average every 10th press is rewarded, but you never know which one.", tau: 260 },
  fi: { label: "Fixed interval", rule: "The first press after 30 seconds is rewarded.", tau: 80 },
  vi: { label: "Variable interval", rule: "The first press after an unpredictable wait (30 seconds on average) is rewarded.", tau: 170 },
};
const ORDER: Sched[] = ["crf", "fr", "vr", "fi", "vi"];

// Illustrative model, not real data. Each tick (about one second) a virtual rat presses
// the lever with a probability set by the schedule, built to reproduce the textbook
// shapes: fixed ratio = pause after each reward then a fast run; variable ratio = high,
// steady; fixed interval = slow after reward, speeding up as the time approaches
// (a "scallop"); variable interval = slow and steady. In extinction, pressing fades at a
// speed chosen so that variable schedules, above all variable ratio, persist longest.
function simulate(s: Sched, seed: number) {
  const r = rng(seed);
  const cum: number[] = [];
  const rewards: number[] = [];
  let total = 0;
  let sinceReward = 0;
  let pressesSince = 0;
  let viWait = 30;
  let vrNeed = 1 + Math.floor(r() * 19);
  let lastRate = 0;
  for (let t = 0; t < TOTAL; t++) {
    let p: number;
    if (t < TRAIN) {
      if (s === "crf") p = 0.35;
      else if (s === "fr") p = sinceReward < 12 ? 0.03 : 0.7;
      else if (s === "vr") p = 0.6;
      else if (s === "fi") p = Math.min(0.75, 0.02 + 0.7 * Math.pow(sinceReward / 30, 3));
      else p = 0.2;
    } else {
      if (t === TRAIN) lastRate = total / TRAIN; // start extinction at the rat's average training pace
      p = lastRate * Math.exp(-(t - TRAIN) / INFO[s].tau);
    }
    sinceReward++;
    if (r() < p) {
      total++;
      pressesSince++;
      if (t < TRAIN) {
        let rewarded = false;
        if (s === "crf") rewarded = true;
        else if (s === "fr") rewarded = pressesSince >= 10;
        else if (s === "vr") rewarded = pressesSince >= vrNeed;
        else if (s === "fi") rewarded = sinceReward >= 30;
        else rewarded = sinceReward >= viWait;
        if (rewarded) {
          rewards.push(t);
          sinceReward = 0;
          pressesSince = 0;
          vrNeed = 1 + Math.floor(r() * 19);
          viWait = Math.max(2, Math.round(-30 * Math.log(1 - r())));
        }
      }
    }
    cum.push(total);
  }
  const extPresses = total - cum[TRAIN - 1];
  const trainRate = cum[TRAIN - 1] / TRAIN;
  // Persistence: presses in extinction as a share of what the rat would have made at its training pace.
  const persistence = trainRate > 0 ? Math.min(1, extPresses / (trainRate * EXT)) : 0;
  return { cum, rewards, extPresses, persistence };
}

export function ReinforcementSchedules() {
  const [sched, setSched] = useState<Sched>("fr");
  const [seed, setSeed] = useState(11);
  const [tick, setTick] = useState(TOTAL);
  const [playing, setPlaying] = useState(false);
  const all = useMemo(() => ORDER.map((s) => ({ s, ...simulate(s, seed) })), [seed]);
  const sim = all[ORDER.indexOf(sched)];

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      if (tick + 8 >= TOTAL) {
        setTick(TOTAL);
        setPlaying(false);
      } else setTick(tick + 8);
    }, 30);
    return () => clearTimeout(id);
  }, [playing, tick]);

  const maxCum = Math.max(50, ...all.map((a) => a.cum[TOTAL - 1]));
  const x = (t: number) => PAD.l + (t / TOTAL) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / (maxCum * 1.05)) * (H - PAD.t - PAD.b);
  const shown = sim.cum.slice(0, tick);
  const pts: string[] = [];
  for (let i = 0; i < shown.length; i += 2) pts.push(`${x(i)},${y(shown[i])}`);
  if (shown.length > 0) pts.push(`${x(shown.length - 1)},${y(shown[shown.length - 1])}`);
  const points = pts.join(" ");

  return (
    <Frame
      title="Try it: four schedules of reward, then none"
      caption="An illustrative model, not real data. The shapes are the textbook patterns for each schedule, and the extinction speeds are set so that variable schedules, especially variable ratio, persist longest, as textbooks describe. One tick is about a second."
    >
      <div className="flex flex-wrap gap-2">
        {ORDER.map((s) => (
          <Pill
            key={s}
            active={sched === s}
            onClick={() => {
              setSched(s);
              setTick(0);
              setPlaying(true);
            }}
          >
            {INFO[s].label}
          </Pill>
        ))}
      </div>
      <p className="mt-2 text-sm">{INFO[sched].rule} After the dashed line, rewards stop completely.</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Cumulative record for a ${INFO[sched].label.toLowerCase()} schedule: ${sim.cum[TRAIN - 1]} presses during training with ${sim.rewards.length} rewards, then ${sim.extPresses} presses during extinction.`}
      >
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g * maxCum)} y2={y(g * maxCum)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g * maxCum) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * maxCum)}
            </text>
          </g>
        ))}
        <text x={PAD.l} y={PAD.t - 4} fontSize="11" fill={C.soft}>
          Total presses so far
        </text>
        <line x1={x(TRAIN)} x2={x(TRAIN)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeDasharray="5 4" />
        <text x={x(TRAIN) + 6} y={PAD.t + 12} fontSize="11" fill={C.b}>
          extinction: no more rewards
        </text>
        <text x={x(TRAIN / 2)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          training
        </text>
        <text x={x(TRAIN + EXT / 2)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          extinction
        </text>
        {sim.rewards
          .filter((t) => t < tick)
          .map((t) => (
            <line key={t} x1={x(t)} x2={x(t) + 5} y1={y(sim.cum[t])} y2={y(sim.cum[t]) + 5} stroke={C.good} strokeWidth="1.5" />
          ))}
        {shown.length > 1 && <polyline fill="none" stroke={C.a} strokeWidth="2" points={points} />}
      </svg>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-muted">Steeper line = faster pressing. Green ticks = rewards.</span>
        <div className="flex gap-3">
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setTick(0);
              setPlaying(true);
            }}
          >
            Replay
          </button>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setSeed((v) => v + 1);
              setTick(TOTAL);
              setPlaying(false);
            }}
          >
            New random run
          </button>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium">Persistence after rewards stopped, all five schedules (same model)</p>
        <p className="text-sm text-muted">Presses during extinction, as a share of what the rat would have made if it had kept its training pace.</p>
        <svg viewBox="0 0 640 150" className="mt-1 w-full" role="img" aria-label={all.map((a) => `${INFO[a.s].label}: persistence ${Math.round(a.persistence * 100)}%`).join(". ")}>
          {all.map((a, k) => {
            const bw = Math.round(a.persistence * 430);
            return (
              <g key={a.s}>
                <text x={130} y={22 + k * 27} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={a.s === sched ? 700 : 400}>
                  {INFO[a.s].label}
                </text>
                <rect x={140} y={10 + k * 27} width={bw} height={17} rx="3" fill={a.s === sched ? C.a : C.soft} opacity={a.s === sched ? 1 : 0.6} />
                <text x={146 + bw} y={23 + k * 27} fontSize="12" fill="currentColor">
                  {Math.round(a.persistence * 100)}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
}
