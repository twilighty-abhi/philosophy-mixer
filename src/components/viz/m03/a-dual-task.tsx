"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

const LEN = 30; // seconds per block
const WINDOW = 1.2; // seconds allowed to respond to a signal
const N_SIGNALS = 8;

type Mode = "single" | "dual";
type Problem = { text: string; truth: boolean };
type BlockResult = { mode: Mode; missed: number; meanRt: number | null; sums: number; sumsRight: number };

function makeSchedule(seed: number) {
  const r = rng(seed);
  const out: number[] = [];
  let t = 2 + r() * 1.5;
  for (let i = 0; i < N_SIGNALS; i++) {
    out.push(t);
    t += 2.4 + r() * 1.4;
  }
  return out.filter((x) => x < LEN - WINDOW);
}

function makeProblem(r: () => number): Problem {
  const a = 3 + Math.floor(r() * 9);
  const b = 2 + Math.floor(r() * 8);
  const plus = r() < 0.5;
  const real = plus ? a + b : a - b;
  const truth = r() < 0.5;
  const shown = truth ? real : real + (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 2));
  return { text: `${a} ${plus ? "+" : "−"} ${b} = ${shown}`, truth };
}

export function DualTaskCost() {
  const [mode, setMode] = useState<Mode>("single");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [schedule, setSchedule] = useState<number[]>([]);
  const [rts, setRts] = useState<Record<number, number>>({});
  const [falseAlarms, setFalseAlarms] = useState(0);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [sums, setSums] = useState({ done: 0, right: 0 });
  const [results, setResults] = useState<BlockResult[]>([]);
  const start = useRef(0);
  const rand = useRef<() => number>(() => 0.5);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const t = (performance.now() - start.current) / 1000;
      if (t >= LEN) {
        const got = Object.values(rts);
        setRunning(false);
        setElapsed(LEN);
        setResults((r) => [
          ...r,
          {
            mode,
            missed: schedule.length - got.length,
            meanRt: got.length ? got.reduce((a, b) => a + b, 0) / got.length : null,
            sums: sums.done,
            sumsRight: sums.right,
          },
        ]);
      } else setElapsed(t);
    }, 50);
    return () => window.clearTimeout(id);
  }, [running, elapsed, rts, schedule, mode, sums]);

  const active = running ? schedule.findIndex((s, i) => elapsed >= s && elapsed < s + WINDOW && rts[i] === undefined) : -1;

  function begin() {
    const seed = Math.floor(Math.random() * 1e9);
    rand.current = rng(seed + 7);
    setSchedule(makeSchedule(seed));
    setRts({});
    setFalseAlarms(0);
    setSums({ done: 0, right: 0 });
    setProblem(mode === "dual" ? makeProblem(rand.current) : null);
    setElapsed(0);
    start.current = performance.now();
    setRunning(true);
  }

  function brake() {
    if (!running) return;
    const t = (performance.now() - start.current) / 1000;
    const i = schedule.findIndex((s, k) => t >= s && t < s + WINDOW && rts[k] === undefined);
    if (i === -1) setFalseAlarms((f) => f + 1);
    else setRts((r) => ({ ...r, [i]: t - schedule[i] }));
  }

  function answer(said: boolean) {
    if (!running || !problem) return;
    setSums((s) => ({ done: s.done + 1, right: s.right + (said === problem.truth ? 1 : 0) }));
    setProblem(makeProblem(rand.current));
  }

  useEffect(() => {
    if (!running) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        brake();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const single = results.filter((r) => r.mode === "single").at(-1);
  const dual = results.filter((r) => r.mode === "dual").at(-1);
  const bars = [
    { label: "Signals missed", s: single?.missed, d: dual?.missed, max: N_SIGNALS, fmt: (v: number) => `${v}` },
    { label: "Mean reaction time", s: single?.meanRt ?? undefined, d: dual?.meanRt ?? undefined, max: WINDOW, fmt: (v: number) => `${Math.round(v * 1000)} ms` },
  ];

  return (
    <Frame
      title="Try it: one task, then two at once"
      caption="A rough home version of a dual-task experiment, not a driving test. Your numbers come from 30 seconds of play and will be noisy; the point is to feel the cost, not measure it precisely."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pill active={mode === "single"} onClick={() => !running && setMode("single")}>
          Block 1: signals only
        </Pill>
        <Pill active={mode === "dual"} onClick={() => !running && setMode("dual")}>
          Block 2: signals plus sums
        </Pill>
      </div>
      <p className="mt-2 text-sm text-muted">
        When the light turns red, press the space bar or the Brake button as fast as you can. {mode === "dual" ? "At the same time, keep judging whether each sum is true or false." : "That is all you have to do."}
      </p>
      <svg viewBox="0 0 640 150" className="mt-3 w-full" role="img" aria-label={running ? `Running, ${Math.ceil(LEN - elapsed)} seconds left. The light is ${active >= 0 ? "red" : "grey"}.` : "Task stopped."}>
        <rect x={0} y={0} width={640} height={150} rx={10} fill="none" stroke={C.grid} />
        <circle cx={110} cy={75} r={48} fill={active >= 0 ? "#dc2626" : C.grid} />
        <text x={110} y={140} textAnchor="middle" fontSize="12" fill={C.soft}>signal light</text>
        <text x={420} y={68} textAnchor="middle" fontSize="28" fill="currentColor" fontWeight={600}>
          {mode === "dual" && running && problem ? problem.text : ""}
        </text>
        <text x={420} y={100} textAnchor="middle" fontSize="12" fill={C.soft}>
          {mode === "dual" ? (running ? "true or false?" : "sums appear here in block 2") : ""}
        </text>
        <rect x={20} y={8} width={600 * (1 - elapsed / LEN)} height={4} rx={2} fill={C.a} opacity={running ? 0.7 : 0} />
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        {!running ? (
          <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={begin}>
            Start {mode === "single" ? "block 1" : "block 2"} (30 seconds)
          </button>
        ) : (
          <>
            <button type="button" className="rounded-lg border-2 border-foreground px-5 py-2 font-semibold" onClick={brake}>
              Brake
            </button>
            {mode === "dual" && (
              <>
                <button type="button" className="rounded-full border border-line px-3 py-1" onClick={() => answer(true)}>
                  True
                </button>
                <button type="button" className="rounded-full border border-line px-3 py-1" onClick={() => answer(false)}>
                  False
                </button>
              </>
            )}
            <span className="text-muted">False brakes: {falseAlarms}</span>
          </>
        )}
      </div>
      {(single || dual) && (
        <div className="mt-4 space-y-3 text-sm">
          {bars.map((b) => (
            <div key={b.label}>
              <p className="text-muted">{b.label}</p>
              {(["s", "d"] as const).map((k) => {
                const v = b[k];
                return (
                  <div key={k} className="mt-1 flex items-center gap-2">
                    <span className="w-28">{k === "s" ? "Signals only" : "Plus sums"}</span>
                    <svg viewBox="0 0 300 14" className="h-3.5 flex-1" role="img" aria-label={`${b.label}, ${k === "s" ? "signals only" : "plus sums"}: ${v === undefined ? "not run yet" : b.fmt(v)}`}>
                      <rect x={0} y={0} width={300} height={14} rx={3} fill={C.grid} />
                      {v !== undefined && <rect x={0} y={0} width={Math.max(2, (300 * v) / b.max)} height={14} rx={3} fill={k === "s" ? C.a : C.b} />}
                    </svg>
                    <span className="w-20 text-right tabular-nums">{v === undefined ? "not run" : b.fmt(v)}</span>
                  </div>
                );
              })}
            </div>
          ))}
          {dual && <p className="text-muted">Sums answered in block 2: {dual.sums} ({dual.sumsRight} right).</p>}
        </div>
      )}
    </Frame>
  );
}
