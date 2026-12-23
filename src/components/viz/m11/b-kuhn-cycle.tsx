"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Case = { label: string; old: string; next: string };
const CASES: Case[] = [
  { label: "Ptolemy to Copernicus", old: "Ptolemy", next: "Copernicus" },
  { label: "Newton to Einstein", old: "Newton", next: "Einstein" },
  { label: "Phlogiston to oxygen", old: "phlogiston", next: "oxygen" },
];

type Step = { node: number; title: string; text: (c: Case) => string; anomalies: number; paradigm: "none" | "old" | "both" | "new" };

// Stages follow Kuhn (1962) as summarised in the Stanford Encyclopedia of Philosophy entry "Thomas Kuhn".
// Anomaly counts are illustrative, not historical data.
const STEPS: Step[] = [
  { node: 0, title: "Pre-science", text: () => "Competing schools of thought. There is no shared framework, so researchers argue about the basics instead of building on each other.", anomalies: 0, paradigm: "none" },
  { node: 1, title: "Normal science", text: (c) => `One framework wins. Researchers now work inside a paradigm (here, ${c.old}): shared exemplary achievements, methods and assumptions. They solve "puzzles" the paradigm sets.`, anomalies: 0, paradigm: "old" },
  { node: 1, title: "Normal science, with anomalies", text: () => "Some results do not fit. That is expected. Most anomalies are set aside or blamed on the experiment, and puzzle-solving carries on.", anomalies: 3, paradigm: "old" },
  { node: 2, title: "Crisis", text: () => "Anomalies pile up and resist every attempt to solve them. Confidence in the paradigm weakens and researchers start to question its foundations.", anomalies: 8, paradigm: "old" },
  { node: 3, title: "Revolution", text: (c) => `A new paradigm (here, ${c.next}) replaces the old one. Kuhn argued there is no fully neutral measuring stick between them, though shared values such as accuracy and simplicity guide the choice.`, anomalies: 8, paradigm: "both" },
  { node: 1, title: "New normal science", text: (c) => `Researchers now solve puzzles inside the ${c.next} paradigm. Old anomalies may be explained; new ones will appear in time, and the cycle can begin again.`, anomalies: 0, paradigm: "new" },
];

const NODES = [
  { x: 70, y: 130, label: "Pre-science" },
  { x: 250, y: 50, label: "Normal science" },
  { x: 410, y: 160, label: "Crisis" },
  { x: 250, y: 250, label: "Revolution" },
];

export function KuhnCycle() {
  const [s, setS] = useState(0);
  const [ci, setCi] = useState(0);
  const step = STEPS[s];
  const c = CASES[ci];
  const paradigmName = step.paradigm === "none" ? "none yet" : step.paradigm === "old" ? c.old : step.paradigm === "new" ? c.next : `${c.old} → ${c.next}`;

  const arrow = (a: number, b: number, bend = 0) => {
    const p = NODES[a];
    const q = NODES[b];
    const mx = (p.x + q.x) / 2 + bend;
    const my = (p.y + q.y) / 2 + bend;
    return `M ${p.x} ${p.y} Q ${mx} ${my} ${q.x} ${q.y}`;
  };
  const edges: [number, number, number][] = [
    [0, 1, -30],
    [1, 2, 30],
    [2, 3, 30],
    [3, 1, -40],
  ];
  const visited = new Set(STEPS.slice(0, s + 1).map((t) => t.node));

  return (
    <Frame
      title="Step through it: Kuhn's cycle of normal science and revolution"
      caption="A diagram of Kuhn's (1962) stages as summarised by the Stanford Encyclopedia of Philosophy. The anomaly dots are illustrative, not historical counts. Kuhn's picture is itself contested: see the table and notes below."
    >
      <div className="flex flex-wrap gap-2">
        {CASES.map((k, i) => (
          <Pill key={k.label} active={ci === i} onClick={() => setCi(i)}>
            {k.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox="0 0 520 300"
        className="mt-3 w-full"
        role="img"
        aria-label={`Kuhn's cycle, step ${s + 1} of ${STEPS.length}: ${step.title}. Current paradigm: ${paradigmName}. Unsolved anomalies shown: ${step.anomalies}.`}
      >
        <defs>
          <marker id="kuhn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {edges.map(([a, b, bend]) => (
          <path key={`${a}-${b}`} d={arrow(a, b, bend)} fill="none" stroke={C.soft} strokeWidth="1.5" markerEnd="url(#kuhn-arrow)" opacity="0.8" />
        ))}
        {NODES.map((n, i) => {
          const on = step.node === i;
          const fill = on ? (i === 2 ? C.bad : i === 3 ? C.b : C.a) : "none";
          return (
            <g key={n.label}>
              <rect
                x={n.x - 62}
                y={n.y - 18}
                width="124"
                height="36"
                rx="10"
                fill={fill}
                stroke={visited.has(i) ? "currentColor" : C.grid}
                strokeWidth={on ? 2 : 1}
              />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="13" fill={on ? "#fff" : "currentColor"} fontWeight={on ? 600 : 400}>
                {n.label}
              </text>
            </g>
          );
        })}
        <text x={250} y={22} textAnchor="middle" fontSize="11" fill={C.soft}>
          Paradigm: {paradigmName}
        </text>
        {Array.from({ length: step.anomalies }, (_, k) => (
          <circle key={k} cx={432 + (k % 4) * 14} cy={72 + Math.floor(k / 4) * 14} r="5" fill={C.bad} opacity="0.85" />
        ))}
        {step.anomalies > 0 && (
          <text x={425} y={58} fontSize="10" fill={C.soft}>
            unsolved anomalies
          </text>
        )}
      </svg>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-semibold">
          Step {s + 1} of {STEPS.length}: {step.title}
        </p>
        <p className="mt-1 text-muted">{step.text(c)}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={s === 0}
          onClick={() => setS((v) => Math.max(0, v - 1))}
          className="rounded-lg border border-line px-4 py-2 text-sm disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          disabled={s === STEPS.length - 1}
          onClick={() => setS((v) => Math.min(STEPS.length - 1, v + 1))}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Next stage
        </button>
        <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setS(0)}>
          Start again
        </button>
      </div>
    </Frame>
  );
}
