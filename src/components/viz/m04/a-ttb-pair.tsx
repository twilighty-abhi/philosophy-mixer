"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Take-the-best versus a weighted sum on one pair of invented cities. Cues are listed in order of
// (invented) validity. Take-the-best checks them in order and stops at the first that tells the cities
// apart; the weighted sum adds up every cue's weight for each city.

const CUES = [
  { name: "Is a national capital", weight: 3 },
  { name: "Has a top-league football team", weight: 2.5 },
  { name: "Has an international airport", weight: 2 },
  { name: "Has a large university", weight: 1.5 },
  { name: "Is on the coast", weight: 1 },
];

type Pair = [boolean, boolean][];

const PRESETS: Record<string, { label: string; pair: Pair }> = {
  agree: {
    label: "They agree",
    pair: [
      [false, false],
      [true, false],
      [true, true],
      [true, false],
      [false, true],
    ],
  },
  disagree: {
    label: "They disagree",
    pair: [
      [true, false],
      [false, true],
      [false, true],
      [false, true],
      [false, false],
    ],
  },
};

export function TtbPair() {
  const [pair, setPair] = useState<Pair>(PRESETS.disagree.pair);

  let stopAt = -1;
  for (let i = 0; i < CUES.length; i++) {
    if (pair[i][0] !== pair[i][1]) {
      stopAt = i;
      break;
    }
  }
  const ttb = stopAt === -1 ? null : pair[stopAt][0] ? 0 : 1;
  const scores = [0, 1].map((k) => CUES.reduce((s, c, i) => s + (pair[i][k] ? c.weight : 0), 0));
  const ws = scores[0] === scores[1] ? null : scores[0] > scores[1] ? 0 : 1;
  const name = (k: number | null) => (k === null ? "a guess (tie)" : k === 0 ? "City A" : "City B");

  function toggle(i: number, k: number) {
    setPair((p) => p.map((row, j) => (j === i ? (row.map((v, m) => (m === k ? !v : v)) as [boolean, boolean]) : row)));
  }

  return (
    <Frame
      title="Take-the-best against a weighted sum"
      caption="Invented cities, cues and weights, to show how the two rules work. Click any yes or no to change it. Take-the-best is non-compensatory: once one cue decides, nothing below it can change the answer."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill key={k} onClick={() => setPair(p.pair)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="py-1 pr-2 font-normal">Cue (most valid first)</th>
              <th className="py-1 pr-2 font-normal">Weight</th>
              <th className="py-1 pr-2 font-normal">City A</th>
              <th className="py-1 pr-2 font-normal">City B</th>
              <th className="py-1 font-normal">Take-the-best</th>
            </tr>
          </thead>
          <tbody>
            {CUES.map((c, i) => {
              const checked = stopAt === -1 || i <= stopAt;
              const decides = i === stopAt;
              return (
                <tr
                  key={c.name}
                  className="border-t border-line"
                  style={{ opacity: checked ? 1 : 0.45, background: decides ? "color-mix(in oklab, #059669 14%, transparent)" : undefined }}
                >
                  <td className="py-1.5 pr-2">{c.name}</td>
                  <td className="py-1.5 pr-2 font-mono tabular-nums">{c.weight}</td>
                  {[0, 1].map((k) => (
                    <td key={k} className="py-1.5 pr-2">
                      <button
                        type="button"
                        aria-pressed={pair[i][k]}
                        aria-label={`${k === 0 ? "City A" : "City B"}: ${c.name}`}
                        onClick={() => toggle(i, k)}
                        className="w-12 rounded-md border border-line px-2 py-0.5"
                        style={{ color: pair[i][k] ? C.good : C.soft, fontWeight: pair[i][k] ? 600 : 400 }}
                      >
                        {pair[i][k] ? "yes" : "no"}
                      </button>
                    </td>
                  ))}
                  <td className="py-1.5 text-muted">
                    {stopAt === -1 ? "same" : i < stopAt ? "same, keep going" : decides ? `differs: stop, choose ${name(ttb)}` : "never looked at"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2" aria-live="polite">
        <p className="rounded-lg border border-line p-3">
          <span className="text-muted">Take-the-best:</span> <strong>{name(ttb)}</strong>
          <br />
          <span className="text-muted">
            Looked at {stopAt === -1 ? CUES.length : stopAt + 1} of {CUES.length} cues.
          </span>
        </p>
        <p className="rounded-lg border border-line p-3">
          <span className="text-muted">Weighted sum:</span> <strong>{name(ws)}</strong>
          <br />
          <span className="text-muted">
            A scores {scores[0]}, B scores {scores[1]}. Used all {CUES.length} cues.
          </span>
        </p>
      </div>
      <p className="mt-2 text-sm">
        {ttb === ws
          ? "Here the two rules agree, but take-the-best got there with less information."
          : "Here they disagree: several weaker cues together outweigh the one that take-the-best stopped at."}
      </p>
    </Frame>
  );
}
