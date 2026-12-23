"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

type Msg = "none" | "descriptive" | "both";
const MSGS: Record<Msg, string> = {
  none: "Before any message",
  descriptive: "Tell them the neighbourhood average",
  both: "Average plus approval for low users",
};
const N = 24;
const W = 640;
const H = 250;
const PAD = { l: 20, r: 20, t: 34, b: 40 };
const AVG = 50;

// Illustrative only. The directions follow the Schultz et al. (2007) abstract: savings among
// above-average users, a rise (boomerang) among below-average users given only the average,
// and no boomerang when an approval message was added. All sizes are invented.
export function NormBoomerang() {
  const [msg, setMsg] = useState<Msg>("none");
  const homes = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: N }, (_, i) => {
      const above = i % 2 === 0;
      const base = above ? AVG + 6 + r() * 34 : AVG - 6 - r() * 34;
      return { above, base, row: Math.floor(i / 2) % 6 };
    });
  }, []);
  const after = (h: { above: boolean; base: number }) => {
    if (msg === "none") return h.base;
    if (h.above) return h.base - (h.base - AVG) * 0.35;
    if (msg === "descriptive") return h.base + (AVG - h.base) * 0.35;
    return h.base;
  };
  const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);
  const rowY = (r: number) => PAD.t + 14 + r * 28;
  const moved = homes.map((h) => after(h) - h.base);
  const aboveChange = moved.filter((_, i) => homes[i].above).reduce((s, v) => s + v, 0) / (N / 2);
  const belowChange = moved.filter((_, i) => !homes[i].above).reduce((s, v) => s + v, 0) / (N / 2);
  const word = (v: number) => (Math.abs(v) < 0.05 ? "no change" : v < 0 ? "use falls" : "use rises");

  return (
    <Frame
      title="Try it: the boomerang effect of telling people the average"
      caption="An illustration, not data. The directions of change follow the published abstract of a household energy field experiment (Schultz and colleagues 2007). The sizes of the shifts are invented."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MSGS) as Msg[]).map((m) => (
          <Pill key={m} active={msg === m} onClick={() => setMsg(m)}>
            {MSGS[m]}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${MSGS[msg]}. Households above the average: ${word(aboveChange)}. Households below the average: ${word(belowChange)}.`}
      >
        <rect x={x(AVG)} y={PAD.t - 6} width={x(100) - x(AVG)} height={H - PAD.t - PAD.b + 12} fill={C.b} opacity={0.06} />
        <line x1={x(AVG)} x2={x(AVG)} y1={PAD.t - 10} y2={H - PAD.b + 6} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={x(AVG)} y={PAD.t - 16} textAnchor="middle" fontSize="12" fill="currentColor">
          neighbourhood average
        </text>
        <text x={x(2)} y={H - 12} fontSize="11" fill={C.soft}>
          less energy
        </text>
        <text x={x(98)} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          more energy
        </text>
        {homes.map((h, i) => {
          const a = after(h);
          const cy = rowY(h.row);
          return (
            <g key={i}>
              {msg !== "none" && Math.abs(a - h.base) > 0.05 && (
                <line x1={x(h.base)} x2={x(a)} y1={cy} y2={cy} stroke={h.above ? C.good : C.bad} strokeWidth="2" opacity={0.6} />
              )}
              <circle cx={x(h.base)} cy={cy} r={4} fill="none" stroke={C.soft} />
              <g style={{ transform: `translate(${x(a)}px, ${cy}px)`, transition: "transform 0.7s ease" }}>
                <circle r={7} fill={h.above ? C.b : C.a} />
                {msg === "both" && !h.above && (
                  <text y={4} textAnchor="middle" fontSize="10" fill="#fff">
                    ✓
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.b }} />
          Above-average households: <strong>{word(aboveChange)}</strong>
        </p>
        <p>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.a }} />
          Below-average households: <strong>{word(belowChange)}</strong>
          {msg === "descriptive" && <span className="text-muted"> (the boomerang)</span>}
        </p>
      </div>
      <p className="mt-1 text-sm text-muted">Hollow circles mark where each household started. A tick marks a household that was also sent a message of approval.</p>
    </Frame>
  );
}
