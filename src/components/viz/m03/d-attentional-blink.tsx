"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, rng } from "../shared";

const LETTERS = "ACDEFGHJKLMNPRTUVWXY".split("");
const DIGITS = ["2", "3", "4", "5", "6", "7", "8", "9"];
const LAGS = [1, 2, 3, 5, 7];
const PER_LAG = 4;
const FRAMES_PER_ITEM = 6; // about 100 ms on a 60 Hz screen
const STREAM = 18;

type Trial = { items: string[]; t1: string; t2: string; lag: number };
type Result = { lag: number; t1ok: boolean; t2ok: boolean };

function makeTrials(seed: number): Trial[] {
  const rand = rng(seed);
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)];
  const list: Trial[] = [];
  for (const lag of LAGS)
    for (let k = 0; k < PER_LAG; k++) {
      const items = Array.from({ length: STREAM }, () => pick(LETTERS));
      const p1 = 4 + Math.floor(rand() * 3);
      const t1 = pick(DIGITS);
      let t2 = pick(DIGITS);
      while (t2 === t1) t2 = pick(DIGITS);
      items[p1] = t1;
      items[p1 + lag] = t2;
      list.push({ items, t1, t2, lag });
    }
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const W = 640;
const H = 240;
const PAD = { l: 44, r: 16, t: 14, b: 36 };

function DigitRow({ value, set, label }: { value: string; set: (v: string) => void; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-28 text-muted">{label}</span>
      {DIGITS.map((d) => (
        <button
          key={d}
          type="button"
          aria-pressed={value === d}
          onClick={() => set(d)}
          className={`h-8 w-8 rounded border font-mono ${value === d ? "border-foreground bg-foreground text-background" : "border-line"}`}
        >
          {d}
        </button>
      ))}
      <button type="button" aria-pressed={value === "?"} onClick={() => set("?")} className={`rounded border px-2 py-1 ${value === "?" ? "border-foreground bg-foreground text-background" : "border-line"}`}>
        didn&apos;t see
      </button>
    </div>
  );
}

export function ConsciousnessAttentionalBlink() {
  const [phase, setPhase] = useState<"idle" | "stream" | "answer" | "done">("idle");
  const [trialNo, setTrialNo] = useState(0);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [itemMs, setItemMs] = useState(100);
  const [seed, setSeed] = useState(3);
  const screen = useRef<HTMLDivElement>(null);
  const trials = useRef<Trial[]>([]);
  const alive = useRef(true);
  const timing = useRef<number[]>([]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useEffect(() => {
    if (phase !== "stream") return;
    const tr = trials.current[trialNo];
    let frame = 0;
    let idx = -1;
    let startAt = 0;
    const tick = (now: number) => {
      if (!alive.current) return;
      if (frame % FRAMES_PER_ITEM === 0) {
        idx++;
        if (idx === 0) startAt = now;
        if (idx >= tr.items.length) {
          if (screen.current) screen.current.textContent = "";
          timing.current.push((now - startAt) / tr.items.length);
          setPhase("answer");
          return;
        }
        if (screen.current) screen.current.textContent = tr.items[idx];
      }
      frame++;
      requestAnimationFrame(tick);
    };
    if (screen.current) screen.current.textContent = "+";
    const id = setTimeout(() => requestAnimationFrame(tick), 600);
    return () => clearTimeout(id);
  }, [phase, trialNo]);

  function start() {
    trials.current = makeTrials(seed);
    timing.current = [];
    setSeed((s) => s + 1);
    setResults([]);
    setTrialNo(0);
    setFirst("");
    setSecond("");
    setPhase("stream");
  }

  function submit() {
    const tr = trials.current[trialNo];
    const res = { lag: tr.lag, t1ok: first === tr.t1, t2ok: second === tr.t2 };
    setResults((r) => [...r, res]);
    setFirst("");
    setSecond("");
    if (trialNo + 1 >= trials.current.length) {
      const ts = timing.current;
      setItemMs(ts.length ? ts.reduce((s, v) => s + v, 0) / ts.length : 100);
      setPhase("done");
    } else {
      setTrialNo(trialNo + 1);
      setPhase("stream");
    }
  }

  const byLag = LAGS.map((lag) => {
    const rs = results.filter((r) => r.lag === lag && r.t1ok);
    return { lag, n: rs.length, p: rs.length ? rs.filter((r) => r.t2ok).length / rs.length : NaN };
  });
  const t1acc = results.length ? results.filter((r) => r.t1ok).length / results.length : NaN;
  const maxMs = 7 * itemMs;
  const x = (ms: number) => PAD.l + (ms / (maxMs * 1.08)) * (W - PAD.l - PAD.r);
  const y = (p: number) => PAD.t + (1 - p) * (H - PAD.t - PAD.b);
  const pts = byLag.filter((d) => !Number.isNaN(d.p));

  return (
    <Frame
      title="Try it: the attentional blink"
      caption="A demonstration, not a laboratory measurement. Each letter is meant to show for 6 screen frames (about 100 ms at 60 Hz); the page reports the speed it measured. With only 4 trials per gap, and only trials where you got the first digit right counted, your curve will be noisy."
    >
      {phase === "idle" && (
        <div className="space-y-3 text-sm">
          <p>
            Letters will flash one at a time in the same place. Two of them will be digits. After each stream, report both digits. If you missed one, choose &ldquo;didn&apos;t see&rdquo;. There are {LAGS.length * PER_LAG} streams, about three
            minutes.
          </p>
          <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background" onClick={start}>
            Start
          </button>
        </div>
      )}
      {(phase === "stream" || phase === "answer") && (
        <div className="text-sm">
          <div ref={screen} aria-hidden="true" className="flex h-28 items-center justify-center rounded-lg border border-line font-mono text-5xl" />
          <p className="mt-2 text-muted tabular-nums">
            Stream {trialNo + 1} of {LAGS.length * PER_LAG}
          </p>
          {phase === "answer" && (
            <div className="mt-2 space-y-2">
              <DigitRow value={first} set={setFirst} label="First digit" />
              <DigitRow value={second} set={setSecond} label="Second digit" />
              <button type="button" disabled={!first || !second} onClick={submit} className="rounded-lg border border-line px-4 py-1.5 disabled:opacity-40">
                Next
              </button>
            </div>
          )}
        </div>
      )}
      {phase === "done" && (
        <div className="text-sm">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={`Your detection of the second digit by gap after the first, counting only trials where the first digit was correct. ${byLag
              .map((d) => `${Math.round(d.lag * itemMs)} ms: ${Number.isNaN(d.p) ? "no trials" : `${Math.round(d.p * 100)}% of ${d.n}`}`)
              .join("; ")}.`}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {Math.round(g * 100)}%
                </text>
              </g>
            ))}
            {byLag.map((d) => (
              <text key={d.lag} x={x(d.lag * itemMs)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
                {Math.round(d.lag * itemMs)} ms
              </text>
            ))}
            <text x={(W + PAD.l) / 2} y={H - 2} textAnchor="middle" fontSize="11" fill={C.soft}>
              gap between first and second digit
            </text>
            <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map((d) => `${x(d.lag * itemMs)},${y(d.p)}`).join(" ")} />
            {pts.map((d) => (
              <circle key={d.lag} cx={x(d.lag * itemMs)} cy={y(d.p)} r="5" fill={C.a} />
            ))}
          </svg>
          <p className="mt-2">
            First digit correct on <strong className="tabular-nums">{Number.isNaN(t1acc) ? "n/a" : `${Math.round(t1acc * 100)}%`}</strong> of streams. Measured speed: about{" "}
            <strong className="tabular-nums">{Math.round(itemMs)} ms</strong> per letter.
          </p>
          <p className="mt-1 text-muted">
            The line shows how often you caught the second digit at each gap. If it dips at some gaps, those are moments when a digit was on screen, in plain view, and did not reach
            your awareness. That is what makes the blink useful for consciousness research: same stimulus, different experience.
          </p>
          <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => setPhase("idle")}>
            Run it again
          </button>
        </div>
      )}
    </Frame>
  );
}
