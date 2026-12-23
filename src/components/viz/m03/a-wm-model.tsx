"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Part = "exec" | "loop" | "pad" | "buffer" | "ltm";

const PARTS: Record<Part, { name: string; box: [number, number, number, number]; what: string; evidence: string; added?: string }> = {
  exec: {
    name: "Central executive",
    box: [220, 20, 200, 60],
    what: "Not a store. A control system that focuses attention, switches between tasks, updates what is held, and coordinates the other parts.",
    evidence: "The least understood part. Critics warn it can become a \"homunculus\", a little person in the head that explains everything and therefore nothing.",
  },
  loop: {
    name: "Phonological loop",
    box: [20, 140, 170, 70],
    what: "Holds speech-based information: a short-lived sound store plus a rehearsal process, the \"inner voice\".",
    evidence: "Words that sound alike are confused in recall. Lists of long words give a shorter span than lists of short words (the word length effect). Irrelevant speech disrupts memory even for lists you read.",
  },
  buffer: {
    name: "Episodic buffer",
    box: [235, 140, 170, 70],
    what: "Binds information from the loop, the sketchpad and long-term memory into a single scene or story.",
    evidence: "Added to explain things the loop alone cannot, such as remembering a passage of prose far longer than the loop could hold.",
    added: "Added by Baddeley in 2000",
  },
  pad: {
    name: "Visuospatial sketchpad",
    box: [450, 140, 170, 70],
    what: "Holds visual and spatial information, such as the layout of a room or a route.",
    evidence: "A spatial tracking task disrupts visual imagery more than a verbal task does, and the reverse is also true, which suggests separate systems.",
  },
  ltm: {
    name: "Long-term memory",
    box: [20, 260, 600, 44],
    what: "Not part of working memory itself, but it feeds it: what you already know shapes what you can hold, as chunking showed in the last lesson.",
    evidence: "The episodic buffer was proposed partly to explain how long-term knowledge and working memory combine.",
  },
};

type Hold = "digits" | "pattern";
type Second = "none" | "speak" | "tap";

const HOLD_LABEL: Record<Hold, string> = { digits: "a string of digits", pattern: "a pattern of squares" };
const SECOND_LABEL: Record<Second, string> = { none: "nothing else", speak: "saying \"the, the, the\" aloud", tap: "tapping out a spatial pattern" };

export function WorkingMemoryModel() {
  const [part, setPart] = useState<Part>("loop");
  const [hold, setHold] = useState<Hold>("digits");
  const [second, setSecond] = useState<Second>("speak");

  const holder: Part = hold === "digits" ? "loop" : "pad";
  const loaded: Part | null = second === "speak" ? "loop" : second === "tap" ? "pad" : null;
  const clash = loaded === holder;
  const prediction =
    second === "none"
      ? "No second task: memory should be at its best."
      : clash
        ? `Both tasks need the ${PARTS[holder].name.toLowerCase()}. The model predicts a large drop in memory.`
        : `The two tasks use different parts (${PARTS[holder].name.toLowerCase()} and ${PARTS[loaded as Part].name.toLowerCase()}). The model predicts only a small drop.`;

  const P = PARTS[part];
  const arrow = (x1: number, y1: number, x2: number, y2: number, k: string) => (
    <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.soft} strokeWidth={1.5} markerEnd="url(#wm-arrow)" />
  );

  return (
    <Frame
      title="Explore: Baddeley's working memory model"
      caption="A diagram of a theory, simplified. Click a part to read what it does and the evidence for it. Below, pick a memory task and a second task to see what the model predicts; the predictions are the model's, not your data."
    >
      <svg viewBox="0 0 640 320" className="w-full" role="img" aria-label={`Working memory model diagram. Selected: ${P.name}. ${loaded && clash ? `${PARTS[holder].name} is overloaded.` : ""}`}>
        <defs>
          <marker id="wm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {arrow(270, 80, 120, 138, "a1")}
        {arrow(320, 80, 320, 138, "a2")}
        {arrow(370, 80, 520, 138, "a3")}
        {arrow(190, 175, 233, 175, "a4")}
        {arrow(450, 175, 407, 175, "a5")}
        {arrow(105, 212, 105, 258, "a6")}
        {arrow(320, 212, 320, 258, "a7")}
        {arrow(535, 212, 535, 258, "a8")}
        {(Object.keys(PARTS) as Part[]).map((k) => {
          const [x, y, w, h] = PARTS[k].box;
          const on = part === k;
          const hot = second !== "none" && loaded === k;
          return (
            <g key={k}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={10}
                fill={hot ? (clash ? C.bad : C.b) : on ? C.a : "transparent"}
                fillOpacity={hot ? 0.25 : on ? 0.15 : 0}
                stroke={on ? C.a : C.soft}
                strokeWidth={on ? 3 : 1.5}
                strokeDasharray={k === "ltm" ? "6 4" : undefined}
              />
              <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fontWeight={600} fill="currentColor">
                {PARTS[k].name}
              </text>
              {k === holder && (
                <text x={x + w / 2} y={y + h - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
                  holding {HOLD_LABEL[hold]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(PARTS) as Part[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={part === k}
            onClick={() => setPart(k)}
            className={`rounded-full border px-3 py-1 text-sm ${part === k ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {PARTS[k].name}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p className="font-semibold">
          {P.name}
          {P.added && <span className="ml-2 font-normal text-muted">({P.added})</span>}
        </p>
        <p className="mt-1">{P.what}</p>
        <p className="mt-1 text-muted">{P.evidence}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          <span className="text-muted">Remember</span>
          <select value={hold} onChange={(e) => setHold(e.target.value as Hold)} className="rounded border border-line bg-transparent px-2 py-1">
            <option value="digits">a string of digits</option>
            <option value="pattern">a pattern of squares</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-muted">while</span>
          <select value={second} onChange={(e) => setSecond(e.target.value as Second)} className="rounded border border-line bg-transparent px-2 py-1">
            <option value="none">doing nothing else</option>
            <option value="speak">saying &quot;the, the, the&quot; aloud</option>
            <option value="tap">tapping out a spatial pattern</option>
          </select>
        </label>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        <strong>Model prediction:</strong> {prediction} <span className="text-muted">(Holding {HOLD_LABEL[hold]} while {SECOND_LABEL[second]}.)</span>
      </p>
    </Frame>
  );
}
