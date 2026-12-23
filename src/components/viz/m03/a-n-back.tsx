"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

const LETTERS = "BCDFGHJKLMNPQRSTVWXZ";
const TRIALS = 20;
const ON = 600;
const OFF = 1600;

type Phase = "idle" | "on" | "off" | "done";

function makeSeq(n: number, seed: number) {
  const r = rng(seed);
  const seq: string[] = [];
  for (let i = 0; i < TRIALS + n; i++) {
    if (i >= n && r() < 0.3) seq.push(seq[i - n]);
    else {
      let c = LETTERS[Math.floor(r() * LETTERS.length)];
      while (i >= n && c === seq[i - n]) c = LETTERS[Math.floor(r() * LETTERS.length)];
      seq.push(c);
    }
  }
  return seq;
}

type Score = { n: number; hits: number; targets: number; falseAlarms: number };

function score(seq: string[], pressed: boolean[], n: number): Score {
  let hits = 0;
  let targets = 0;
  let falseAlarms = 0;
  seq.forEach((c, k) => {
    const target = k >= n && c === seq[k - n];
    if (target) targets++;
    if (target && pressed[k]) hits++;
    if (!target && pressed[k]) falseAlarms++;
  });
  return { n, hits, targets, falseAlarms };
}

export function NBackTask() {
  const [n, setN] = useState(2);
  const [phase, setPhase] = useState<Phase>("idle");
  const [seq, setSeq] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const [pressed, setPressed] = useState<boolean[]>([]);
  const [history, setHistory] = useState<Score[]>([]);

  useEffect(() => {
    if (phase === "on") {
      const id = window.setTimeout(() => setPhase("off"), ON);
      return () => window.clearTimeout(id);
    }
    if (phase === "off") {
      const id = window.setTimeout(() => {
        if (i + 1 >= seq.length) {
          setPhase("done");
        } else {
          setI(i + 1);
          setPhase("on");
        }
      }, OFF);
      return () => window.clearTimeout(id);
    }
  }, [phase, i, seq.length]);

  function begin() {
    if (phase === "done") setHistory((h) => [...h, score(seq, pressed, n)]);
    const s = makeSeq(n, Math.floor(Math.random() * 1e9));
    setSeq(s);
    setPressed(s.map(() => false));
    setI(0);
    setPhase("on");
  }

  function press() {
    if (phase !== "on" && phase !== "off") return;
    setPressed((p) => p.map((v, k) => (k === i ? true : v)));
  }

  useEffect(() => {
    if (phase !== "on" && phase !== "off") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        press();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const last = phase === "done" ? score(seq, pressed, n) : null;
  const running = phase === "on" || phase === "off";

  return (
    <Frame
      title={`Try it: the ${n}-back task`}
      caption="A short version of the task used in brain-training studies. Notice how hard it is to keep the last few letters updated in mind. Getting better at this with practice is real; the question in this lesson is whether that improvement spreads to anything else."
    >
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3].map((k) => (
          <Pill key={k} active={n === k} onClick={() => { if (running) return; if (phase === "done") setHistory((h) => [...h, score(seq, pressed, n)]); setPhase("idle"); setN(k); }}>
            {k}-back
          </Pill>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">
        Letters appear one at a time. Press the space bar or the Match button whenever the letter is the same as the one {n === 1 ? "just before it" : `${n} letters back`}.
      </p>
      <svg viewBox="0 0 640 140" className="mt-3 w-full" role="img" aria-label={running ? `Letter ${i + 1} of ${seq.length}: ${phase === "on" ? seq[i] : "blank"}.` : "Task not running."}>
        <rect x={0} y={0} width={640} height={140} rx={10} fill="none" stroke={C.grid} />
        <text x={320} y={92} textAnchor="middle" fontSize="64" fontWeight={700} fill={pressed[i] && running ? C.a : "currentColor"}>
          {phase === "on" ? seq[i] : ""}
        </text>
        {!running && (
          <text x={320} y={76} textAnchor="middle" fontSize="14" fill={C.soft}>
            {phase === "done" ? "Done" : "Press Start"}
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        {running ? (
          <>
            <button type="button" className="rounded-lg border-2 border-foreground px-5 py-2 font-semibold" onClick={press}>
              Match
            </button>
            <span className="tabular-nums text-muted">
              {i + 1} of {seq.length}
            </span>
          </>
        ) : (
          <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={begin}>
            Start {n}-back (about 45 seconds)
          </button>
        )}
      </div>
      {last && !running && (
        <p className="mt-3 text-sm" aria-live="polite">
          {last.n}-back: you caught <strong>{last.hits}</strong> of {last.targets} matches, with <strong>{last.falseAlarms}</strong> false alarms.
        </p>
      )}
      {history.length > 0 && (
        <p className="mt-1 text-sm text-muted">
          Earlier runs: {history.map((h) => `${h.n}-back ${h.hits}/${h.targets}`).join(", ")}
        </p>
      )}
    </Frame>
  );
}
