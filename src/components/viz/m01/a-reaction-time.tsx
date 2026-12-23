"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Mode = "simple" | "choice";
type Phase = "idle" | "waiting" | "go" | "early" | "wrong" | "done";
type Side = "left" | "right";

const TRIALS = 8;
const W = 640;
const H = 150;
const PAD = { l: 70, r: 16, t: 16, b: 30 };
const MAX_MS = 1000;

function median(xs: number[]) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function DondersReactionTime() {
  const [mode, setMode] = useState<Mode>("simple");
  const [phase, setPhase] = useState<Phase>("idle");
  const [side, setSide] = useState<Side>("left");
  const [results, setResults] = useState<Record<Mode, number[]>>({ simple: [], choice: [] });
  const [last, setLast] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shownAt = useRef(0);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => clear, []);

  const startTrial = useCallback(() => {
    clear();
    setPhase("waiting");
    setLast(null);
    const wait = 1000 + Math.random() * 2000;
    const nextSide: Side = Math.random() < 0.5 ? "left" : "right";
    timer.current = setTimeout(() => {
      setSide(nextSide);
      shownAt.current = performance.now();
      setPhase("go");
    }, wait);
  }, []);

  const respond = useCallback(
    (answer: Side | "any") => {
      if (phase === "waiting") {
        clear();
        setPhase("early");
        return;
      }
      if (phase !== "go") return;
      const rt = performance.now() - shownAt.current;
      if (mode === "choice" && answer !== side) {
        setPhase("wrong");
        return;
      }
      setLast(rt);
      const n = results[mode].length + 1;
      setResults((r) => ({ ...r, [mode]: [...r[mode], rt] }));
      setPhase(n >= TRIALS ? "done" : "idle");
    },
    [phase, mode, side, results],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (phase !== "waiting" && phase !== "go") return;
      if (mode === "simple" && e.code === "Space") {
        e.preventDefault();
        respond("any");
      } else if (mode === "choice" && (e.key === "f" || e.key === "F")) respond("left");
      else if (mode === "choice" && (e.key === "j" || e.key === "J")) respond("right");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, mode, respond]);

  const done = results[mode].length;
  const mS = median(results.simple);
  const mC = median(results.choice);
  const diff = mC - mS;
  const x = (ms: number) => PAD.l + (Math.min(ms, MAX_MS) / MAX_MS) * (W - PAD.l - PAD.r);
  const rows: { m: Mode; label: string; y: number; colour: string }[] = [
    { m: "simple", label: "Simple", y: 46, colour: C.a },
    { m: "choice", label: "Choice", y: 96, colour: C.b },
  ];

  const stimColour = phase === "go" ? (mode === "simple" ? C.good : side === "left" ? C.a : C.b) : "transparent";
  const status =
    phase === "idle"
      ? done === 0
        ? "Press Start. Wait for the signal, then respond as fast as you can."
        : `Trial ${done} of ${TRIALS} recorded${last ? `: ${Math.round(last)} ms` : ""}. Press Next.`
      : phase === "waiting"
        ? "Wait for it..."
        : phase === "go"
          ? mode === "simple"
            ? "Now!"
            : side === "left"
              ? "Blue: left"
              : "Orange: right"
          : phase === "early"
            ? "Too early. That trial does not count."
            : phase === "wrong"
              ? "Wrong side. That trial does not count."
              : `Done: ${TRIALS} ${mode} trials recorded.`;

  return (
    <Frame
      title="Try it: Donders's subtraction method on yourself"
      caption="These are your own measurements, not data from a study. Your device adds some delay of its own (screen refresh, keyboard or touch input), so treat the absolute times as rough. The difference between the two tasks is less affected, because both include the same device delay."
    >
      <div className="flex flex-wrap gap-2">
        <Pill
          active={mode === "simple"}
          onClick={() => {
            clear();
            setMode("simple");
            setPhase(results.simple.length >= TRIALS ? "done" : "idle");
          }}
        >
          1. Simple task: one signal, one response
        </Pill>
        <Pill
          active={mode === "choice"}
          onClick={() => {
            clear();
            setMode("choice");
            setPhase(results.choice.length >= TRIALS ? "done" : "idle");
          }}
        >
          2. Choice task: two signals, two responses
        </Pill>
      </div>
      <p className="mt-3 text-sm text-muted">
        {mode === "simple"
          ? "When the circle turns green, press the space bar or tap the big button."
          : "If the circle turns blue, press F or tap Left. If it turns orange, press J or tap Right."}
      </p>

      <div className="mt-3 flex flex-col items-center gap-3 rounded-lg border border-line p-4">
        <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label={`Signal: ${phase === "go" ? status : "not showing"}`}>
          <circle cx="60" cy="60" r="50" fill={stimColour} stroke={C.soft} strokeWidth="2" />
        </svg>
        <p className="text-sm font-medium" aria-live="polite">
          {status}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {(phase === "idle" || phase === "early" || phase === "wrong") && (
            <button type="button" className="rounded-lg border border-foreground px-4 py-2 text-sm" onClick={startTrial}>
              {done === 0 && phase === "idle" ? "Start" : "Next trial"}
            </button>
          )}
          {(phase === "waiting" || phase === "go") &&
            (mode === "simple" ? (
              <button type="button" className="rounded-lg border border-foreground px-8 py-3 text-sm" onClick={() => respond("any")}>
                Respond
              </button>
            ) : (
              <>
                <button type="button" className="rounded-lg border px-6 py-3 text-sm" style={{ borderColor: C.a }} onClick={() => respond("left")}>
                  Left (F)
                </button>
                <button type="button" className="rounded-lg border px-6 py-3 text-sm" style={{ borderColor: C.b }} onClick={() => respond("right")}>
                  Right (J)
                </button>
              </>
            ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Your reaction times. Simple: ${results.simple.length} trials, median ${isNaN(mS) ? "not yet measured" : `${Math.round(mS)} ms`}. Choice: ${results.choice.length} trials, median ${isNaN(mC) ? "not yet measured" : `${Math.round(mC)} ms`}.`}
      >
        {[0, 200, 400, 600, 800, 1000].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(t)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t} ms
            </text>
          </g>
        ))}
        <line x1={x(231)} x2={x(231)} y1={PAD.t} y2={66} stroke={C.soft} strokeDasharray="4 3" />
        <text x={x(231) + 4} y={PAD.t + 8} fontSize="10" fill={C.soft}>
          Woods et al. 2015 average, simple task: 231 ms
        </text>
        {rows.map((r) => {
          const med = median(results[r.m]);
          return (
            <g key={r.m}>
              <text x={PAD.l - 10} y={r.y + 4} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              {results[r.m].map((v, i) => (
                <circle key={i} cx={x(v)} cy={r.y + ((i % 3) - 1) * 7} r="5" fill={r.colour} opacity="0.75" />
              ))}
              {!isNaN(med) && <line x1={x(med)} x2={x(med)} y1={r.y - 18} y2={r.y + 18} stroke={r.colour} strokeWidth="3" />}
            </g>
          );
        })}
      </svg>

      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          Simple median: <strong className="tabular-nums">{isNaN(mS) ? "–" : `${Math.round(mS)} ms`}</strong>
        </p>
        <p>
          Choice median: <strong className="tabular-nums">{isNaN(mC) ? "–" : `${Math.round(mC)} ms`}</strong>
        </p>
        <p>
          Choice minus simple:{" "}
          <strong className="tabular-nums">{isNaN(diff) ? "do both tasks" : `${Math.round(diff)} ms`}</strong>
        </p>
      </div>
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          className="text-sm text-accent underline underline-offset-2"
          onClick={() => {
            clear();
            setResults({ simple: [], choice: [] });
            setPhase("idle");
            setLast(null);
          }}
        >
          Clear my results
        </button>
      </div>
    </Frame>
  );
}
