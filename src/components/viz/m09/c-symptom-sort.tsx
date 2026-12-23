"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Sorting exercise for the symptom groups described in the w5-l1 brief. Teaching material, not a
// screening tool: real assessment depends on duration, distress and impairment, not one experience.
type Bin = "pos" | "neg" | "dis" | "cog" | "none";

const BINS: { id: Bin; label: string; short: string }[] = [
  { id: "pos", label: "Positive", short: "Positive" },
  { id: "neg", label: "Negative", short: "Negative" },
  { id: "dis", label: "Disorganised", short: "Disorg." },
  { id: "cog", label: "Cognitive", short: "Cognitive" },
  { id: "none", label: "Not a symptom on its own", short: "Not alone" },
];

const CARDS: { text: string; bin: Bin; why: string }[] = [
  {
    text: "Hearing a voice that comments on what you are doing, when no one is there",
    bin: "pos",
    why: "A hallucination: a perception with no outside source. It is added to experience, so it is a positive symptom.",
  },
  {
    text: "A fixed belief that the neighbours are broadcasting your thoughts, unshaken by any evidence",
    bin: "pos",
    why: "A delusion: a firm belief that holds against strong contrary evidence and is not shared by the person's culture. Also a positive symptom.",
  },
  {
    text: "Speaking very little, with a flat face and voice",
    bin: "neg",
    why: "Something taken away: reduced speech and flat emotional expression are negative symptoms.",
  },
  {
    text: "Losing the drive to start everyday tasks and pulling away from friends",
    bin: "neg",
    why: "Lost motivation and social withdrawal are negative symptoms, often more disabling over time than voices.",
  },
  {
    text: "Speech that drifts from topic to topic until listeners cannot follow",
    bin: "dis",
    why: "Disorganised thinking shows up as speech that drifts or no longer hangs together.",
  },
  {
    text: "Trouble holding attention, remembering what was just said and planning the steps of a task",
    bin: "cog",
    why: "Measurable difficulties with attention, memory and planning are cognitive symptoms.",
  },
  {
    text: "Once hearing your name called in an empty room while drifting off to sleep",
    bin: "none",
    why: "A single brief experience like this is common in people who never become unwell. What matters is distress, frequency, persistence and loss of function.",
  },
];

const W = 640;
const H = 150;

export function PsychosisSymptomSort() {
  const [picks, setPicks] = useState<(Bin | null)[]>(() => CARDS.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === CARDS[i].bin).length;

  const colW = (W - 20) / BINS.length;
  const placed = BINS.map((b) => picks.map((p, i) => ({ p, i })).filter((x) => x.p === b.id));

  const label = `Five groups. ${BINS.map((b, k) => `${b.label}: ${placed[k].length} card${placed[k].length === 1 ? "" : "s"}`).join(", ")}. ${right} of ${done} sorted cards are in the right group.`;

  return (
    <Frame
      title="Try it: sort the experiences into symptom groups"
      caption="A teaching exercise, not a screening tool. A diagnosis depends on how long experiences last, how distressing they are and how much they disrupt life, never on one card. Green dots are correct placements, orange dots are not."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        {BINS.map((b, k) => {
          const x = 10 + k * colW;
          return (
            <g key={b.id}>
              <rect x={x + 4} y={10} width={colW - 8} height={H - 44} rx="8" fill="none" stroke={C.grid} strokeWidth="1.5" />
              {placed[k].map((d, j) => (
                <circle
                  key={d.i}
                  cx={x + 22 + (j % 4) * 24}
                  cy={34 + Math.floor(j / 4) * 26}
                  r="9"
                  fill={CARDS[d.i].bin === b.id ? C.good : C.b}
                />
              ))}
              <text x={x + colW / 2} y={H - 16} textAnchor="middle" fontSize="12" fill="currentColor">
                {b.short}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="mt-3 space-y-3 text-sm">
        {CARDS.map((c, i) => {
          const p = picks[i];
          return (
            <li key={i} className="rounded-lg border border-line p-3">
              <p>{c.text}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {BINS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={p === b.id}
                    onClick={() => setPicks((ps) => ps.map((x, j) => (j === i ? b.id : x)))}
                    className={`rounded-full border px-3 py-1 text-xs ${p === b.id ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              {p && (
                <p className="mt-2" style={{ color: p === c.bin ? C.good : C.bad }} aria-live="polite">
                  {p === c.bin ? "Right. " : `Not quite: this belongs under "${BINS.find((b) => b.id === c.bin)?.label}". `}
                  <span className="text-muted">{c.why}</span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          Score: <strong className="tabular-nums">{right}</strong> of {CARDS.length}
          <span className="text-muted"> · {done} sorted</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(CARDS.map(() => null))}>
          Reset
        </button>
      </div>
    </Frame>
  );
}
