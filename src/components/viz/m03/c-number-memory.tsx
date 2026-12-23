"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

// Self-test: dots flash, disappear, and the learner reports how many there were
// after a short wait. In the second mode the learner repeats "the, the, the" out
// loud, which makes it hard to count in words. Results are the learner's own.
type Mode = "words" | "blocked";
type Trial = { mode: Mode; n: number; answer: number };
type Phase = "idle" | "show" | "hold" | "answer" | "feedback";

const SHOW_MS = 2500;
const HOLD_MS = 3000;

function newDots() {
  const n = 5 + Math.floor(Math.random() * 8);
  const pts: [number, number][] = [];
  let guard = 0;
  while (pts.length < n && guard < 2000) {
    guard++;
    const p: [number, number] = [30 + Math.random() * 380, 25 + Math.random() * 150];
    if (pts.every(([x, y]) => (x - p[0]) ** 2 + (y - p[1]) ** 2 > 32 ** 2)) pts.push(p);
  }
  return pts;
}

export function NumberMemory() {
  const [mode, setMode] = useState<Mode>("words");
  const [phase, setPhase] = useState<Phase>("idle");
  const [dots, setDots] = useState<[number, number][]>([]);
  const [guess, setGuess] = useState(8);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [runMode, setRunMode] = useState<Mode>("words");

  useEffect(() => {
    if (phase !== "show" && phase !== "hold") return;
    const id = setTimeout(() => setPhase(phase === "show" ? "hold" : "answer"), phase === "show" ? SHOW_MS : HOLD_MS);
    return () => clearTimeout(id);
  }, [phase]);

  function start() {
    setDots(newDots());
    setGuess(8);
    setRunMode(mode);
    setPhase("show");
  }

  function submit() {
    setTrials((t) => [...t, { mode: runMode, n: dots.length, answer: guess }]);
    setPhase("feedback");
  }

  const stats = (m: Mode) => {
    const ts = trials.filter((t) => t.mode === m);
    if (!ts.length) return null;
    const exact = ts.filter((t) => t.answer === t.n).length;
    const err = ts.reduce((a, t) => a + Math.abs(t.answer - t.n), 0) / ts.length;
    return { count: ts.length, exact, err };
  };
  const sw = stats("words");
  const sb = stats("blocked");
  const last = trials[trials.length - 1];

  return (
    <Frame
      title="Try it: hold an exact number in mind, with and without words"
      caption="Your own results, not data from a study, and a rough analogy only: you still have number words, you are just stopping yourself from using them. Do at least five rounds of each mode. If exact numbers get harder when you cannot say them, that fits the idea that number words help you hold an exact amount in memory."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "words"} onClick={() => setMode("words")}>
          Count normally
        </Pill>
        <Pill active={mode === "blocked"} onClick={() => setMode("blocked")}>
          Words blocked: say &quot;the, the, the&quot; aloud
        </Pill>
      </div>
      <p className="mt-2 text-sm text-muted">
        {mode === "words"
          ? "Count the dots any way you like."
          : "Start saying \"the, the, the\" out loud, about twice a second, before you press start. Keep going until you type your answer."}
      </p>
      <svg viewBox="0 0 440 200" className="mt-2 w-full max-w-xl rounded-lg border border-line" role="img" aria-label={phase === "show" ? `${dots.length} dots are showing.` : phase === "hold" ? "The dots are hidden. Hold the number in mind." : "Dot display area."}>
        {phase === "show" && dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" fill={C.a} />)}
        {phase === "hold" && (
          <text x="220" y="105" textAnchor="middle" fontSize="16" fill={C.soft}>
            Hold it in mind…
          </text>
        )}
        {phase === "idle" && (
          <text x="220" y="105" textAnchor="middle" fontSize="16" fill={C.soft}>
            Dots will appear here for 2.5 seconds.
          </text>
        )}
        {(phase === "answer" || phase === "feedback") && (
          <text x="220" y="105" textAnchor="middle" fontSize="16" fill={C.soft}>
            How many were there?
          </text>
        )}
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        {(phase === "idle" || phase === "feedback") && (
          <button type="button" onClick={start} className="rounded-lg border border-foreground px-4 py-1.5">
            {phase === "idle" ? "Start" : "Next round"}
          </button>
        )}
        {phase === "answer" && (
          <>
            <button type="button" aria-label="One fewer" onClick={() => setGuess((g) => Math.max(1, g - 1))} className="rounded-lg border border-line px-3 py-1">
              −
            </button>
            <span className="w-8 text-center font-mono text-lg tabular-nums" aria-live="polite">
              {guess}
            </span>
            <button type="button" aria-label="One more" onClick={() => setGuess((g) => Math.min(20, g + 1))} className="rounded-lg border border-line px-3 py-1">
              +
            </button>
            <button type="button" onClick={submit} className="rounded-lg border border-foreground px-4 py-1.5">
              That many
            </button>
          </>
        )}
        {phase === "feedback" && last && (
          <span>
            There were <strong>{last.n}</strong>. You said {last.answer}.{" "}
            {last.answer === last.n ? "Exact." : `Off by ${Math.abs(last.answer - last.n)}.`}
          </span>
        )}
      </div>
      <table className="mt-4 w-full max-w-md text-sm">
        <thead>
          <tr className="text-left text-muted">
            <th className="font-normal">Mode</th>
            <th className="font-normal">Rounds</th>
            <th className="font-normal">Exactly right</th>
            <th className="font-normal">Average miss</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {[
            { label: "Count normally", st: sw },
            { label: "Words blocked", st: sb },
          ].map(({ label, st }) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{st ? st.count : 0}</td>
              <td>{st ? `${st.exact} of ${st.count}` : "–"}</td>
              <td>{st ? st.err.toFixed(1) : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}
