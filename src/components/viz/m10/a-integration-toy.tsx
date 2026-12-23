"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill } from "../shared";

// A toy stand-in for integration, not phi. Score = the fewest links you would have to cut to split
// the network into two parts that no longer affect each other (the weakest split).
const NODES = ["A", "B", "C", "D", "E", "F"];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [0, 3], [1, 4], [2, 5],
  [0, 2], [3, 5],
];
const key = (e: [number, number]) => `${NODES[e[0]]}–${NODES[e[1]]}`;

const PRESETS: Record<string, { label: string; on: string[] }> = {
  split: { label: "Two separate groups", on: ["A–B", "B–C", "A–C", "D–E", "E–F", "D–F"] },
  chain: { label: "A chain", on: ["A–B", "B–C", "C–D", "D–E", "E–F"] },
  ring: { label: "A ring", on: ["A–B", "B–C", "C–D", "D–E", "E–F", "F–A"] },
  rich: { label: "Richly connected", on: ["A–B", "B–C", "C–D", "D–E", "E–F", "F–A", "A–D", "B–E", "C–F"] },
};

function weakestSplit(on: Set<string>) {
  let best = Infinity;
  let bestMask = 1;
  // Node A is always on side 0; try every non-empty other side.
  for (let mask = 1; mask < 1 << (NODES.length - 1); mask++) {
    const side = (i: number) => (i === 0 ? 0 : (mask >> (i - 1)) & 1);
    let cut = 0;
    for (const e of EDGES) if (on.has(key(e)) && side(e[0]) !== side(e[1])) cut++;
    if (cut < best) {
      best = cut;
      bestMask = mask;
    }
  }
  return { score: best, side: (i: number) => (i === 0 ? 0 : (bestMask >> (i - 1)) & 1) };
}

const W = 360;
const H = 300;
const pos = NODES.map((_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI * 2) / NODES.length;
  return [W / 2 + 115 * Math.cos(a), H / 2 + 115 * Math.sin(a)] as const;
});

export function IntegrationToy() {
  const [on, setOn] = useState<Set<string>>(new Set(PRESETS.ring.on));
  const [preset, setPreset] = useState("ring");
  const { score, side } = useMemo(() => weakestSplit(on), [on]);

  function toggle(k: string) {
    setOn((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
    setPreset("custom");
  }

  return (
    <Frame
      title="Toy model: when does a network act as one whole?"
      caption="A toy stand-in, not phi. The score only counts how many links you would have to cut to split the network into two independent parts. Real phi asks how much a whole system constrains its own past and future beyond what its parts do, and it is almost impossible to compute for real brains."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setOn(new Set(p.on));
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-start gap-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm" role="img" aria-label={`Network with ${on.size} links. Toy integration score ${score}. ${score === 0 ? "The network splits into independent parts." : `The weakest split needs ${score} cuts.`}`}>
          {EDGES.map((e) => {
            const k = key(e);
            const active = on.has(k);
            const crosses = active && side(e[0]) !== side(e[1]);
            return (
              <line
                key={k}
                x1={pos[e[0]][0]}
                y1={pos[e[0]][1]}
                x2={pos[e[1]][0]}
                y2={pos[e[1]][1]}
                stroke={active ? (crosses ? C.bad : C.soft) : C.grid}
                strokeWidth={active ? 3 : 1}
                strokeDasharray={active ? undefined : "3 5"}
              />
            );
          })}
          {NODES.map((n, i) => (
            <g key={n}>
              <circle cx={pos[i][0]} cy={pos[i][1]} r="20" fill={side(i) === 0 ? C.a : C.b} />
              <text x={pos[i][0]} y={pos[i][1] + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff">
                {n}
              </text>
            </g>
          ))}
        </svg>
        <div className="min-w-48 flex-1 text-sm">
          <p className="text-3xl font-semibold tabular-nums" aria-live="polite">{score}</p>
          <p className="text-muted">toy integration score</p>
          <p className="mt-3">
            {score === 0
              ? "Zero. The network falls apart into pieces that do not affect each other at all. On IIT's view, a system like this is not one conscious whole."
              : `The weakest way to split the network (blue against orange) cuts ${score} link${score === 1 ? "" : "s"}, shown in red. The harder it is to split, the more the whole does beyond its parts.`}
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Turn links on or off</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {EDGES.map((e) => {
              const k = key(e);
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={on.has(k)}
                  onClick={() => toggle(k)}
                  className={`rounded border px-2 py-0.5 font-mono text-xs ${on.has(k) ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {k}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Frame>
  );
}
