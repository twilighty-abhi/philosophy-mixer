"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Self-paced reading: the learner reveals a sentence one word at a time and the
// time spent on each word is recorded. A garden-path sentence is paired with a
// control that says the same thing without the trap.
type Item = { words: string[]; critical: number };
type Pair = { label: string; garden: Item; control: Item; note: string };

const PAIRS: Pair[] = [
  {
    label: "The horse raced...",
    garden: { words: "The horse raced past the barn fell.".split(" "), critical: 6 },
    control: { words: "The horse that was raced past the barn fell.".split(" "), critical: 8 },
    note: "\"Raced\" first looks like the main verb (the horse did the racing). \"Fell\" only fits if \"raced past the barn\" describes the horse: the horse that was raced past the barn fell.",
  },
  {
    label: "The old man...",
    garden: { words: "The old man the boats.".split(" "), critical: 3 },
    control: { words: "The old people man the boats.".split(" "), critical: 3 },
    note: "\"The old man\" looks like a noun phrase about one elderly man. It is really \"the old\" (old people) plus the verb \"man\", as in crewing the boats.",
  },
  {
    label: "While Anna dressed...",
    garden: { words: "While Anna dressed the baby played in the cot.".split(" "), critical: 5 },
    control: { words: "While Anna dressed, the baby played in the cot.".split(" "), critical: 5 },
    note: "Without the comma, \"the baby\" is first read as the thing Anna dressed. \"Played\" forces you to undo that and make the baby the subject of a new clause.",
  },
];

type Phase = "ready" | "reading" | "done";

function Run({ item, onDone }: { item: Item; onDone: (times: number[]) => void }) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [pos, setPos] = useState(-1);
  const [stamps, setStamps] = useState<number[]>([]);

  function advance() {
    const now = performance.now();
    if (phase === "ready") {
      setPhase("reading");
      setPos(0);
      setStamps([now]);
      return;
    }
    const next = [...stamps, now];
    setStamps(next);
    if (pos + 1 >= item.words.length) {
      setPhase("done");
      setPos(item.words.length);
      onDone(next.slice(1).map((t, i) => t - next[i]));
    } else {
      setPos(pos + 1);
    }
  }

  return (
    <div>
      <p className="min-h-10 rounded-lg border border-line px-3 py-2 font-mono text-base" aria-live="polite">
        {item.words.map((w, i) => (
          <span key={i}>
            {i === pos ? w : w.replace(/[^\s]/g, "_")}
            {i < item.words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      <button
        type="button"
        disabled={phase === "done"}
        onClick={advance}
        className="mt-2 rounded-lg border border-foreground px-4 py-1.5 text-sm disabled:opacity-40"
      >
        {phase === "ready" ? "Start (then keep pressing for each word)" : phase === "reading" ? "Next word" : "Finished"}
      </button>
    </div>
  );
}

function Chart({ item, times, colour, label }: { item: Item; times: number[]; colour: string; label: string }) {
  const W = 640;
  const H = 170;
  const PAD = { l: 48, r: 10, t: 22, b: 36 };
  const max = Math.max(800, ...times);
  const bw = (W - PAD.l - PAD.r) / item.words.length;
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const summary = item.words.map((w, i) => `${w} ${Math.round(times[i])} ms`).join(", ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${label}: your reading time per word. ${summary}.`}>
      <text x={PAD.l} y={14} fontSize="12" fill="currentColor">
        {label}
      </text>
      {[0, 0.5, 1].map((g) => (
        <g key={g}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(g * max)} y2={y(g * max)} stroke={C.grid} />
          <text x={PAD.l - 6} y={y(g * max) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
            {Math.round(g * max)} ms
          </text>
        </g>
      ))}
      {item.words.map((w, i) => {
        const v = times[i] ?? 0;
        const crit = i === item.critical;
        return (
          <g key={i}>
            <rect x={PAD.l + i * bw + 3} y={y(v)} width={bw - 6} height={H - PAD.b - y(v)} rx="3" fill={crit ? C.bad : colour} opacity={crit ? 1 : 0.75} />
            <text x={PAD.l + i * bw + bw / 2} y={H - 18} textAnchor="middle" fontSize="11" fill={crit ? C.bad : "currentColor"} fontWeight={crit ? 700 : 400}>
              {w}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function GardenPathReader() {
  const [pi, setPi] = useState(0);
  const [garden, setGarden] = useState<number[] | null>(null);
  const [control, setControl] = useState<number[] | null>(null);
  const [runKey, setRunKey] = useState(0);
  const pair = PAIRS[pi];

  function choose(i: number) {
    setPi(i);
    setGarden(null);
    setControl(null);
    setRunKey((k) => k + 1);
  }

  const ratio = (t: number[], it: Item) => {
    const others = t.filter((_, i) => i !== it.critical);
    const mean = others.reduce((a, b) => a + b, 0) / others.length;
    return t[it.critical] / mean;
  };

  return (
    <Frame
      title="Try it: read one word at a time"
      caption="These are your own reading times, not data from a study. One reading is noisy, and you may now know the trick. Experiments average many readers and many sentences, and find the slowdown at the word that forces a new structure (shown in red)."
    >
      <div className="flex flex-wrap gap-2">
        {PAIRS.map((p, i) => (
          <Pill key={p.label} active={pi === i} onClick={() => choose(i)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-4 space-y-4">
        <div>
          <p className="mb-1 text-sm text-muted">Step 1: the tricky version. Press the button at your normal reading pace.</p>
          <Run key={`g${runKey}`} item={pair.garden} onDone={setGarden} />
        </div>
        {garden && (
          <div>
            <p className="mb-1 text-sm text-muted">Step 2: a version without the trap.</p>
            <Run key={`c${runKey}`} item={pair.control} onDone={setControl} />
          </div>
        )}
        {garden && <Chart item={pair.garden} times={garden} colour={C.a} label="Tricky version" />}
        {control && <Chart item={pair.control} times={control} colour={C.b} label="Version without the trap" />}
        {garden && control && (
          <div className="text-sm">
            <p>
              Time on the red word compared with your average for the other words: tricky version{" "}
              <strong className="tabular-nums">{ratio(garden, pair.garden).toFixed(1)}×</strong>, version without the trap{" "}
              <strong className="tabular-nums">{ratio(control, pair.control).toFixed(1)}×</strong>.
            </p>
            <p className="mt-2 text-muted">{pair.note}</p>
            <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => choose(pi)}>
              Try again
            </button>
          </div>
        )}
      </div>
    </Frame>
  );
}
