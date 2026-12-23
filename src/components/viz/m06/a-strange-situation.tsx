"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Cat = "B" | "A" | "C" | "D";

const CATS: Record<Cat, { name: string; key: string }> = {
  B: { name: "Secure (B)", key: "Upset by separation; seeks the caregiver at reunion and is soothed." },
  A: { name: "Avoidant (A)", key: "Little visible distress; avoids or ignores the caregiver at reunion." },
  C: { name: "Resistant (C)", key: "Very distressed; seeks contact but also resists it; hard to settle." },
  D: { name: "Disorganised (D)", key: "Contradictory or odd behaviour, such as freezing, or approaching while turning away." },
};

const PHASES = ["With caregiver", "Stranger arrives", "Separation", "Reunion"];

// Teaching vignettes written from the category definitions in the research brief. They are
// examples of each pattern, not records of real infants.
const CASES: { phaseNotes: [string, string]; answer: Cat }[] = [
  { phaseNotes: ["Cries when her mother leaves.", "Reaches up to be held, settles within a minute or so, then goes back to the toys."], answer: "B" },
  { phaseNotes: ["Keeps playing with barely a glance at the door.", "Looks away and moves off to a toy when his father comes in; does not go to him."], answer: "A" },
  { phaseNotes: ["Screams and cannot be calmed by the stranger.", "Demands to be picked up, then arches and pushes her mother away, and keeps crying."], answer: "C" },
  { phaseNotes: ["Cries at the door.", "Starts towards his mother, then stops and freezes, staring, with his face turned away."], answer: "D" },
  { phaseNotes: ["Fusses and stops playing.", "Crawls straight to his caregiver, clings briefly, calms, and returns to exploring."], answer: "B" },
  { phaseNotes: ["Shows little sign of distress.", "Ignores her mother's greeting and keeps her back turned, busy with a toy."], answer: "A" },
];

export function StrangeSituationClassifier() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<Cat | null>(null);
  const [score, setScore] = useState({ right: 0, done: 0 });
  const c = CASES[i];

  function choose(k: Cat) {
    if (pick) return;
    setPick(k);
    setScore((s) => ({ right: s.right + (k === c.answer ? 1 : 0), done: s.done + 1 }));
  }

  return (
    <Frame
      title="Try it: classify the reunion"
      caption="The infants here are teaching examples built from the category definitions, not real cases. Real coding uses trained observers, video, and the full sequence of episodes."
    >
      <svg viewBox="0 0 640 70" className="w-full" role="img" aria-label="The Strange Situation in four phases: with caregiver, stranger arrives, separation, reunion. Reunion is the key observation.">
        {PHASES.map((p, k) => {
          const x = 10 + k * 157;
          const key = k === 3;
          return (
            <g key={p}>
              <rect x={x} y={10} width={145} height={40} rx="8" fill={key ? C.a : "none"} stroke={key ? C.a : C.soft} />
              <text x={x + 72} y={35} textAnchor="middle" fontSize="13" fontWeight={key ? 600 : 400} fill={key ? "white" : "currentColor"}>
                {p}
              </text>
              {k < 3 && <path d={`M ${x + 147} 30 l 8 0`} stroke={C.soft} strokeWidth="2" />}
            </g>
          );
        })}
        <text x={10 + 3 * 157 + 72} y={66} textAnchor="middle" fontSize="11" fill={C.soft}>
          the key moment
        </text>
      </svg>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p className="text-muted">
          Infant {i + 1} of {CASES.length}
        </p>
        <p className="mt-1">
          <strong>At separation:</strong> {c.phaseNotes[0]}
        </p>
        <p className="mt-1">
          <strong>At reunion:</strong> {c.phaseNotes[1]}
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a classification">
          {(Object.keys(CATS) as Cat[]).map((k) => (
            <Pill key={k} active={pick === k} onClick={() => choose(k)}>
              {CATS[k].name}
            </Pill>
          ))}
        </div>
        {pick && (
          <p className="mt-2" aria-live="polite">
            <span style={{ color: pick === c.answer ? C.good : C.bad }}>{pick === c.answer ? "Matches. " : `This fits ${CATS[c.answer].name}. `}</span>
            <span className="text-muted">{CATS[c.answer].key}</span>
          </p>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Score: <strong className="tabular-nums">{score.right}</strong> of {score.done}
        </p>
        <button
          type="button"
          disabled={!pick}
          onClick={() => {
            setI((n) => (n + 1) % CASES.length);
            setPick(null);
          }}
          className="rounded-lg border border-line px-3 py-1.5 disabled:opacity-40"
        >
          Next infant
        </button>
      </div>
    </Frame>
  );
}
