"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The easy problems as listed by Chalmers (1995), and his later Type-A to Type-F options (2003).
const EASY = [
  "Telling stimuli apart (discrimination)",
  "Integrating information",
  "Focusing attention",
  "Reporting on its own states",
  "Controlling behaviour",
];

type Camp = "A" | "B" | "C" | "D" | "E" | "F";
const CAMPS: Record<Camp, { name: string; family: string; says: string; mark: string }> = {
  A: { name: "Type-A materialism", family: "materialist", says: "There is no hard problem beyond the easy ones. Explain all the functions and nothing is left over. Chalmers puts Dennett here.", mark: "nothing left" },
  B: { name: "Type-B materialism", family: "materialist", says: "Experience cannot be derived from function, but it is identical to physical states anyway: a brute identity, not an explained one.", mark: "= brain states" },
  C: { name: "Type-C materialism", family: "materialist", says: "The gap is real for now, but it will close as science progresses.", mark: "solved later" },
  D: { name: "Type-D dualism", family: "adds something", says: "Interactionist dualism: experience is non-physical and acts on the physical world.", mark: "non-physical, causes things" },
  E: { name: "Type-E dualism", family: "adds something", says: "Epiphenomenalism: experience is non-physical, caused by the physical, and causes nothing.", mark: "non-physical, idle" },
  F: { name: "Type-F monism", family: "adds something", says: "Experience, or something like it, is built into the basic nature of matter.", mark: "built into matter" },
};

const W = 640;
const H = 250;

export function HardProblemExplainer() {
  const [done, setDone] = useState<boolean[]>(EASY.map(() => false));
  const [camp, setCamp] = useState<Camp | null>(null);
  const count = done.filter(Boolean).length;
  const all = count === EASY.length;
  const c = camp ? CAMPS[camp] : null;

  return (
    <Frame
      title="Explain every function. Does the question mark move?"
      caption="A diagram of Chalmers's argument, not data. The left column is the easy problems; the right is the hard problem. Only choosing a position changes the right column, and each position changes it differently."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${count} of ${EASY.length} easy problems explained. ${c ? `Position chosen: ${c.name}, which says the remaining question is: ${c.mark}.` : "The question of why it is felt is still open."}`}>
        <text x="20" y="20" fontSize="12" fill={C.soft}>
          EASY PROBLEMS: what the brain does
        </text>
        {EASY.map((e, i) => (
          <g key={e}>
            <rect x="20" y={32 + i * 42} width="300" height="34" rx="8" fill={done[i] ? "color-mix(in oklab, #059669 16%, transparent)" : "none"} stroke={done[i] ? C.good : C.grid} />
            <text x="34" y={54 + i * 42} fontSize="13" fill="currentColor">
              {e}
            </text>
            {done[i] && (
              <path d={`M292 ${49 + i * 42} l6 6 l10 -12`} fill="none" stroke={C.good} strokeWidth="3" />
            )}
          </g>
        ))}
        <text x="380" y="20" fontSize="12" fill={C.soft}>
          HARD PROBLEM: why is it felt?
        </text>
        <rect x="380" y="32" width="240" height="202" rx="10" fill="none" stroke={c ? (c.family === "materialist" ? C.a : C.b) : C.bad} strokeWidth="2" strokeDasharray={c?.mark === "nothing left" ? "6 6" : undefined} />
        {!c && (
          <text x="500" y="160" textAnchor="middle" fontSize="96" fontWeight="700" fill={C.bad}>
            ?
          </text>
        )}
        {c && (
          <>
            <text x="500" y="120" textAnchor="middle" fontSize="15" fontWeight="600" fill="currentColor">
              {c.name}
            </text>
            <text x="500" y="150" textAnchor="middle" fontSize="14" fill={c.family === "materialist" ? C.a : C.b}>
              {c.mark}
            </text>
            <text x="500" y="200" textAnchor="middle" fontSize="11" fill={C.soft}>
              {c.family === "materialist" ? "keeps the physical picture as it is" : "adds something to the physical picture"}
            </text>
          </>
        )}
        <text x="20" y="246" fontSize="11" fill={C.soft}>
          Explained: {count} of {EASY.length}
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap gap-2">
        {EASY.map((e, i) => (
          <button
            key={e}
            type="button"
            aria-pressed={done[i]}
            onClick={() => setDone((d) => d.map((x, j) => (j === i ? !x : x)))}
            className={`rounded-full border px-3 py-1 text-xs ${done[i] ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {done[i] ? "Explained: " : "Explain: "}
            {e.split(" (")[0].toLowerCase()}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-lg bg-foreground/5 p-4 text-sm" aria-live="polite">
        {!all && !camp && <p className="text-muted">Explain the functions one by one. Watch the right-hand column.</p>}
        {all && !camp && (
          <p>
            Every function is explained, and the question mark has not moved. That is Chalmers&apos;s point: explaining what the brain does does not seem, by itself, to explain why it is felt. Now choose what you would say about the question mark.
          </p>
        )}
        {c && (
          <p>
            <strong>{c.name}.</strong> {c.says}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(CAMPS) as Camp[]).map((k) => (
            <Pill key={k} active={camp === k} onClick={() => setCamp(camp === k ? null : k)}>
              Type-{k}
            </Pill>
          ))}
        </div>
      </div>
    </Frame>
  );
}
