"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, rng } from "../shared";

type Cue = "none" | "centre" | "spatial";
type Trial = { cue: Cue; congruent: boolean; up: boolean; right: boolean; fix: number };
type Phase = "idle" | "fix" | "cue" | "gap" | "target" | "fb" | "done";
type Resp = { trial: Trial; rt: number | null; correct: boolean };

const CUES: Cue[] = ["none", "centre", "spatial"];
const TIMEOUT = 1700;

function makeTrials(seed: number) {
  const r = rng(seed);
  const list: Trial[] = [];
  for (let rep = 0; rep < 2; rep++)
    for (const cue of CUES)
      for (const congruent of [true, false])
        for (const up of [true, false])
          for (const right of [true, false]) list.push({ cue, congruent, up, right, fix: 400 + Math.floor(r() * 600) });
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);

function scores(resps: Resp[]) {
  const ok = resps.filter((r) => r.correct && r.rt !== null);
  const m = (f: (t: Trial) => boolean) => mean(ok.filter((r) => f(r.trial)).map((r) => r.rt as number));
  return {
    alerting: m((t) => t.cue === "none") - m((t) => t.cue === "centre"),
    orienting: m((t) => t.cue === "centre") - m((t) => t.cue === "spatial"),
    conflict: m((t) => !t.congruent) - m((t) => t.congruent),
    accuracy: resps.length ? resps.filter((r) => r.correct).length / resps.length : 0,
  };
}

export function MiniAttentionNetworkTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [trials, setTrials] = useState<Trial[]>([]);
  const [idx, setIdx] = useState(0);
  const [resps, setResps] = useState<Resp[]>([]);
  const [last, setLast] = useState<string>("");
  const onset = useRef(0);

  const trial = trials[idx];

  useEffect(() => {
    if (phase === "idle" || phase === "done" || !trial) return;
    let id = 0;
    if (phase === "fix") id = window.setTimeout(() => setPhase("cue"), trial.fix);
    else if (phase === "cue") id = window.setTimeout(() => setPhase("gap"), 100);
    else if (phase === "gap")
      id = window.setTimeout(() => {
        onset.current = performance.now();
        setPhase("target");
      }, 400);
    else if (phase === "target")
      id = window.setTimeout(() => {
        setResps((r) => [...r, { trial, rt: null, correct: false }]);
        setLast("Too slow");
        setPhase("fb");
      }, TIMEOUT);
    else if (phase === "fb")
      id = window.setTimeout(() => {
        if (idx + 1 >= trials.length) setPhase("done");
        else {
          setIdx(idx + 1);
          setPhase("fix");
        }
      }, 500);
    return () => window.clearTimeout(id);
  }, [phase, idx, trial, trials.length]);

  function respond(right: boolean) {
    if (phase !== "target" || !trial) return;
    const rt = performance.now() - onset.current;
    const correct = right === trial.right;
    setResps((r) => [...r, { trial, rt, correct }]);
    setLast(correct ? `${Math.round(rt)} ms` : "Wrong direction");
    setPhase("fb");
  }

  useEffect(() => {
    if (phase !== "target") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        respond(e.key === "ArrowRight");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function begin() {
    setTrials(makeTrials(Math.floor(Math.random() * 1e9)));
    setIdx(0);
    setResps([]);
    setLast("");
    setPhase("fix");
  }

  const W = 640;
  const H = 220;
  const cx = W / 2;
  const cy = H / 2;
  const showCue = phase === "cue" && trial && trial.cue !== "none";
  const cueY = trial && trial.cue === "spatial" ? (trial.up ? cy - 60 : cy + 60) : cy;
  const arrows = trial
    ? Array.from({ length: 5 }, (_, i) => (i === 2 ? trial.right : trial.congruent ? trial.right : !trial.right))
    : [];
  const s = phase === "done" ? scores(resps) : null;
  const fmt = (v: number) => (Number.isFinite(v) ? `${Math.round(v)} ms` : "n/a");

  return (
    <Frame
      title="Try it: a mini Attention Network Test"
      caption="A short home version of the task Fan and colleagues designed, with 48 trials. Your three scores come from very few trials, so they are noisy, and the alerting and orienting scores are unreliable even in the full test."
    >
      <p className="text-sm text-muted">
        Keep your eyes on the cross. A row of arrows will appear above or below it. Press the left or right arrow key (or the buttons) to say which way the <strong>middle</strong> arrow points. A star may flash first: in the middle (get ready) or where the arrows will appear (look there).
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={phase === "target" && trial ? `Arrows ${trial.up ? "above" : "below"} the cross. Middle arrow points ${trial.right ? "right" : "left"}.` : phase === "done" ? "Task finished." : "Fixation cross."}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="none" stroke={C.grid} />
        {phase !== "idle" && phase !== "done" && (
          <text x={cx} y={cy + 8} textAnchor="middle" fontSize="26" fill="currentColor">+</text>
        )}
        {showCue && (
          <text x={cx} y={cueY + 10} textAnchor="middle" fontSize="30" fill={C.b}>*</text>
        )}
        {phase === "target" && trial &&
          arrows.map((r, i) => (
            <text key={i} x={cx + (i - 2) * 40} y={(trial.up ? cy - 60 : cy + 60) + 10} textAnchor="middle" fontSize="30" fill="currentColor">
              {r ? "→" : "←"}
            </text>
          ))}
        {phase === "fb" && (
          <text x={cx} y={cy - 40} textAnchor="middle" fontSize="14" fill={C.soft}>{last}</text>
        )}
        {(phase === "idle" || phase === "done") && (
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fill={C.soft}>
            {phase === "idle" ? "Press Start when ready (about 2 minutes)" : "Done. Your scores are below."}
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        {phase === "idle" || phase === "done" ? (
          <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={begin}>
            {phase === "done" ? "Run again" : "Start"}
          </button>
        ) : (
          <>
            <button type="button" className="rounded-full border border-line px-4 py-1" onClick={() => respond(false)}>
              ← Left
            </button>
            <button type="button" className="rounded-full border border-line px-4 py-1" onClick={() => respond(true)}>
              Right →
            </button>
            <span className="tabular-nums text-muted">
              Trial {Math.min(idx + 1, trials.length)} of {trials.length}
            </span>
          </>
        )}
      </div>
      {s && (
        <table className="mt-4 w-full text-sm">
          <tbody>
            <tr>
              <td className="py-1 font-semibold">Alerting</td>
              <td className="tabular-nums">{fmt(s.alerting)}</td>
              <td className="text-muted">No star minus middle star: how much a warning speeds you up.</td>
            </tr>
            <tr>
              <td className="py-1 font-semibold">Orienting</td>
              <td className="tabular-nums">{fmt(s.orienting)}</td>
              <td className="text-muted">Middle star minus a star where the arrows appear: the gain from knowing where to look.</td>
            </tr>
            <tr>
              <td className="py-1 font-semibold">Executive control</td>
              <td className="tabular-nums">{fmt(s.conflict)}</td>
              <td className="text-muted">Arrows disagreeing minus arrows agreeing: the cost of resolving conflict.</td>
            </tr>
            <tr>
              <td className="py-1 font-semibold">Accuracy</td>
              <td className="tabular-nums">{Math.round(s.accuracy * 100)}%</td>
              <td className="text-muted">Only correct trials count towards the scores.</td>
            </tr>
          </tbody>
        </table>
      )}
    </Frame>
  );
}
