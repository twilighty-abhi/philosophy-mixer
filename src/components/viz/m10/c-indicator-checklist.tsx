"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Mark = "yes" | "arguable" | "no";
type Indicator = { key: string; theory: string; text: string };
type Sys = { key: string; name: string; desc: string; suggested: Record<string, Mark>; why: string };

// Indicator properties as the module's research brief describes them, grouped by the
// theory each comes from (Butlin and colleagues 2023). The three systems are imaginary.
const INDICATORS: Indicator[] = [
  { key: "rpt", theory: "Recurrent processing", text: "Recurrent processing: later stages of processing feed back into earlier ones" },
  { key: "ws", theory: "Global workspace", text: "A limited-capacity workspace" },
  { key: "bc", theory: "Global workspace", text: "Contents of the workspace broadcast to many modules" },
  { key: "hot", theory: "Higher-order", text: "Metacognitive monitoring that tells reliable perception from noise" },
  { key: "pp", theory: "Predictive processing", text: "A model that predicts its own sensory input" },
  { key: "ast", theory: "Attention schema", text: "A model of its own attention" },
  { key: "ae", theory: "Agency and embodiment", text: "A body and agency in an environment" },
];

const THEORIES = Array.from(new Set(INDICATORS.map((i) => i.theory)));

const SYSTEMS: Sys[] = [
  {
    key: "lookup",
    name: "A: Lookup-table chatbot",
    desc: "For every message, it finds a stored reply in a vast table and sends it. Nothing else happens inside. (This is Block's Blockhead from lesson 1.)",
    suggested: { rpt: "no", ws: "no", bc: "no", hot: "no", pp: "no", ast: "no", ae: "no" },
    why: "None of the indicators is present. It could still pass a short Turing test, which is the point: behaviour and architecture come apart.",
  },
  {
    key: "scratch",
    name: "B: Text model with a scratchpad",
    desc: "It generates text one word at a time. It can write notes on a scratchpad and read them back, so earlier output feeds into later steps. It has no sensors and no body, and nothing in it checks whether its inputs are reliable.",
    suggested: { rpt: "arguable", ws: "no", bc: "no", hot: "no", pp: "no", ast: "no", ae: "no" },
    why: "The scratchpad loop is arguably a form of recurrence, though it runs through its own output rather than inside the processing. Nothing else on the list is described.",
  },
  {
    key: "robot",
    name: "C: Robot with a workspace design",
    desc: "Camera, microphone and arm modules compete for a small shared workspace, whose contents are broadcast back to every module. It predicts what its camera will see next, and keeps a simple model of which input it is attending to. Nothing checks whether its perceptions are reliable.",
    suggested: { rpt: "yes", ws: "yes", bc: "yes", hot: "no", pp: "yes", ast: "yes", ae: "yes" },
    why: "Many indicators are present by design. This is the possibility Butlin and colleagues point to: they see no obvious technical barriers to building systems that satisfy many indicators. On their assumptions that would make the question serious, not settled.",
  },
];

const MARKS: Mark[] = ["yes", "arguable", "no"];
const LABEL: Record<Mark, string> = { yes: "Has it", arguable: "Arguable", no: "Lacks it" };
const SCORE: Record<Mark, number> = { yes: 1, arguable: 0.5, no: 0 };

const W = 520;
const ROW = 26;
const H = THEORIES.length * ROW + 8;

export function MachineIndicatorChecklist() {
  const [sys, setSys] = useState("lookup");
  const [marks, setMarks] = useState<Record<string, Record<string, Mark>>>({});
  const [reveal, setReveal] = useState(false);
  const [iit, setIit] = useState(false);
  const s = SYSTEMS.find((x) => x.key === sys)!;
  const mine = marks[sys] ?? {};
  const shown = reveal ? s.suggested : mine;
  const x = (v: number) => 200 + v * (W - 240);

  const byTheory = THEORIES.map((t) => {
    const inds = INDICATORS.filter((i) => i.theory === t);
    const got = inds.reduce((a, i) => a + (shown[i.key] ? SCORE[shown[i.key]] : 0), 0);
    return { t, share: got / inds.length, n: inds.length, got };
  });

  return (
    <Frame
      title="Score it: indicator properties for three imaginary systems"
      caption="An exercise, not a consciousness meter. The indicators follow Butlin and colleagues (2023), who assume computational functionalism, itself contested. The three systems are invented for practice and do not describe any real product."
    >
      <div className="flex flex-wrap gap-2">
        {SYSTEMS.map((x) => (
          <Pill
            key={x.key}
            active={sys === x.key}
            onClick={() => {
              setSys(x.key);
              setReveal(false);
            }}
          >
            {x.name}
          </Pill>
        ))}
      </div>
      <p className="mt-3 rounded-md border border-line p-3 text-sm">{s.desc}</p>

      <ul className="mt-3 space-y-2 text-sm">
        {INDICATORS.map((ind) => (
          <li key={ind.key} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line p-2">
            <span>
              <span className="block text-xs uppercase tracking-wide text-muted">{ind.theory}</span>
              {ind.text}
            </span>
            <span className="flex gap-1" role="group" aria-label={`Your rating for ${ind.text}`}>
              {MARKS.map((m) => {
                const active = shown[ind.key] === m;
                return (
                  <button
                    key={m}
                    type="button"
                    disabled={reveal}
                    aria-pressed={active}
                    onClick={() => setMarks((all) => ({ ...all, [sys]: { ...(all[sys] ?? {}), [ind.key]: m } }))}
                    className={`rounded-full border px-2 py-0.5 text-xs ${active ? "border-foreground bg-foreground text-background" : "border-line"} ${reveal && !active ? "opacity-40" : ""}`}
                  >
                    {LABEL[m]}
                  </button>
                );
              })}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <button type="button" className="rounded-md border border-line px-3 py-1" onClick={() => setReveal((r) => !r)}>
          {reveal ? "Back to my ratings" : "Compare with a reading of the description"}
        </button>
        <button type="button" aria-pressed={iit} className={`rounded-md border px-3 py-1 ${iit ? "border-foreground bg-foreground text-background" : "border-line"}`} onClick={() => setIit((v) => !v)}>
          {iit ? "Hide the IIT view" : "What would IIT say?"}
        </button>
      </div>
      {reveal && <p className="mt-2 text-sm">{s.why}</p>}

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${reveal ? "Suggested" : "Your"} ratings for ${s.name}, share of each theory's indicators present: ${byTheory.map((b) => `${b.t} ${Math.round(b.share * 100)}%`).join(", ")}.`}
      >
        {byTheory.map((b, i) => {
          const y = 4 + i * ROW;
          return (
            <g key={b.t}>
              <text x={190} y={y + 15} textAnchor="end" fontSize="12" fill="currentColor">
                {b.t}
              </text>
              <rect x={x(0)} y={y + 3} width={x(1) - x(0)} height={16} rx={3} fill="none" stroke={C.grid} />
              {b.share > 0 && <rect x={x(0)} y={y + 3} width={x(b.share) - x(0)} height={16} rx={3} fill={C.a} />}
              <text x={x(1) + 6} y={y + 15} fontSize="11" fill={C.soft}>
                {b.got} of {b.n}
              </text>
            </g>
          );
        })}
      </svg>

      {iit && (
        <p className="mt-2 rounded-md border border-line p-3 text-sm" aria-live="polite">
          <strong>Integrated information theory</strong> does not use this checklist. It implies that conventional digital computers have little consciousness whatever software they run, because what counts is the causal structure of the hardware. On that view, systems A and B score low no matter what, and C would too if it ran on a conventional digital computer. Functionalist theories, by contrast, could allow it. Which answer you get depends on which theory is right, and that is not settled.
        </p>
      )}
    </Frame>
  );
}
