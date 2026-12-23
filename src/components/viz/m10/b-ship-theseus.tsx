"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The Ship of Theseus. The learner replaces planks one at a time; each removed plank goes to a
// second ship in the yard. At the end they pick which ship is the original and see which
// feature (matter, form, continuous history) their choice gave most weight to.

const N = 10;
const W = 640;
const H = 220;

type Pick = "a" | "b" | "both" | "neither" | null;

const VERDICT: Record<Exclude<Pick, null>, string> = {
  a: "You followed continuous history. Ship A stayed in use the whole time, keeping its form while its matter was swapped bit by bit. On this view, gradual replacement does not break identity.",
  b: "You followed the original matter. Ship B is made of exactly the planks Theseus sailed in, and has the same form. On this view, the ship was slowly moved, plank by plank, to the yard.",
  both: "Tempting, but numerical identity cannot work this way. A and B are two ships, side by side. If both were one and the same as the original, they would have to be one and the same as each other, and they are not.",
  neither: "You may think the question has no deep answer: once matter and history come apart, \"the original\" stops having a clear meaning. That is a real position, and it returns in the next lesson.",
};

function Ship({ x0, planks, label, newColour }: { x0: number; planks: ("old" | "new" | "empty")[]; label: string; newColour: string }) {
  const pw = 24;
  const top = 70;
  return (
    <g>
      {/* mast and sail */}
      <line x1={x0 + (N * pw) / 2} x2={x0 + (N * pw) / 2} y1={10} y2={top} stroke={C.soft} strokeWidth={2} />
      {planks.some((p) => p !== "empty") && <path d={`M ${x0 + (N * pw) / 2 + 3} 14 L ${x0 + (N * pw) / 2 + 60} ${top - 8} L ${x0 + (N * pw) / 2 + 3} ${top - 8} Z`} fill={C.grid} stroke={C.soft} />}
      {planks.map((p, i) => (
        <rect
          key={i}
          x={x0 + i * pw}
          y={top + (i === 0 || i === N - 1 ? 0 : 6)}
          width={pw - 2}
          height={i === 0 || i === N - 1 ? 46 : 40}
          rx={3}
          fill={p === "old" ? "#a0703c" : p === "new" ? newColour : "none"}
          fillOpacity={p === "empty" ? 0 : 0.85}
          stroke={p === "empty" ? C.grid : C.soft}
          strokeDasharray={p === "empty" ? "3 3" : undefined}
        />
      ))}
      <text x={x0 + (N * pw) / 2} y={top + 70} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={600}>
        {label}
      </text>
    </g>
  );
}

export function ShipOfTheseus() {
  const [replaced, setReplaced] = useState(0);
  const [pick, setPick] = useState<Pick>(null);
  const shipA = Array.from({ length: N }, (_, i) => (i < replaced ? "new" : "old") as "old" | "new");
  const shipB = Array.from({ length: N }, (_, i) => (i < replaced ? "old" : "empty") as "old" | "empty");

  return (
    <Frame
      title="Try it: rebuild the Ship of Theseus"
      caption="A thought experiment. Brown planks are the original timber; blue planks are new. Replace planks one at a time and watch the old ones collect in the yard."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Ship A in the harbour has ${replaced} new planks and ${N - replaced} original planks. Ship B in the yard has been rebuilt from ${replaced} of the ${N} original planks.`}
      >
        <Ship x0={20} planks={shipA} label={`Ship A, in service: ${replaced} of ${N} planks new`} newColour={C.a} />
        <Ship x0={340} planks={shipB} label={`Ship B, in the yard: ${replaced} of ${N} original planks`} newColour={C.a} />
        <line x1={10} x2={290} y1={190} y2={190} stroke={C.a} strokeOpacity={0.4} strokeWidth={3} />
        <text x={150} y={208} textAnchor="middle" fontSize="11" fill={C.soft}>
          harbour
        </text>
        <line x1={330} x2={630} y1={190} y2={190} stroke={C.soft} strokeWidth={3} />
        <text x={480} y={208} textAnchor="middle" fontSize="11" fill={C.soft}>
          shipyard
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-sm">
        <button
          type="button"
          className="rounded border border-line px-3 py-1 disabled:opacity-40"
          disabled={replaced >= N}
          onClick={() => setReplaced((r) => r + 1)}
        >
          Replace one plank
        </button>
        <button type="button" className="rounded border border-line px-3 py-1 disabled:opacity-40" disabled={replaced >= N} onClick={() => setReplaced(N)}>
          Replace them all
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setReplaced(0);
            setPick(null);
          }}
        >
          Start again
        </button>
      </div>

      {replaced === N ? (
        <div className="mt-4 rounded-lg border border-line p-4 text-sm">
          <p className="font-medium">Every plank has been replaced, and Ship B is complete. Which ship is the one Theseus sailed?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill active={pick === "a"} onClick={() => setPick("a")}>Ship A</Pill>
            <Pill active={pick === "b"} onClick={() => setPick("b")}>Ship B</Pill>
            <Pill active={pick === "both"} onClick={() => setPick("both")}>Both</Pill>
            <Pill active={pick === "neither"} onClick={() => setPick("neither")}>No clear answer</Pill>
          </div>
          {pick && (
            <p className="mt-3" aria-live="polite">
              {VERDICT[pick]}
            </p>
          )}
          <table className="mt-3 w-full text-left text-xs">
            <thead>
              <tr className="text-muted">
                <th className="py-1 font-normal">Feature</th>
                <th className="py-1 font-normal">Ship A</th>
                <th className="py-1 font-normal">Ship B</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="py-1">Original matter</td><td>No</td><td>Yes</td></tr>
              <tr><td className="py-1">Same form</td><td>Yes</td><td>Yes</td></tr>
              <tr><td className="py-1">Continuous history</td><td>Yes</td><td>No (it was assembled later)</td></tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">Replace all {N} planks to answer the question.</p>
      )}
    </Frame>
  );
}
