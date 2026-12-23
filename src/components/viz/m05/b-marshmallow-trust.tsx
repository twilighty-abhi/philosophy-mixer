"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Illustrative decision model, not data. One marshmallow now, or two later if the
// adult keeps their promise. Waiting is worth it when (chance promise kept) x 2 > 1.
const HISTORY = {
  reliable: { label: "Earlier, the adult kept a promise", start: 0.9 },
  unreliable: { label: "Earlier, the adult broke a promise", start: 0.3 },
};
type Hist = keyof typeof HISTORY;

export function MarshmallowTrust() {
  const [hist, setHist] = useState<Hist>("reliable");
  const [trust, setTrust] = useState(HISTORY.reliable.start);
  const waitValue = trust * 2;
  const tie = Math.abs(waitValue - 1) < 1e-9;
  const wait = waitValue > 1 && !tie;
  const W = 640;
  const H = 130;
  const L = 180;
  const sx = (v: number) => L + (v / 2) * (W - L - 40);

  return (
    <Frame
      title="Try it: is waiting the smart choice?"
      caption="An illustrative decision model, not real data. It shows the logic behind Kidd and colleagues' 2013 result: if you have reason to doubt the second marshmallow will arrive, eating now can be the sensible choice, whatever your self-control."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(HISTORY) as Hist[]).map((k) => (
          <Pill
            key={k}
            active={hist === k}
            onClick={() => {
              setHist(k);
              setTrust(HISTORY[k].start);
            }}
          >
            {HISTORY[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Chance the promise is kept" value={trust} min={0} max={1} step={0.05} onChange={setTrust} format={(v) => pct(v)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Eat now is worth 1 marshmallow. Waiting is worth ${waitValue.toFixed(1)} marshmallows on average. ${wait ? "Waiting is the better bet." : "Eating now is the better bet."}`}
      >
        {[0, 0.5, 1, 1.5, 2].map((g) => (
          <g key={g}>
            <line x1={sx(g)} x2={sx(g)} y1={10} y2={H - 28} stroke={C.grid} />
            <text x={sx(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={L - 10} y={36} textAnchor="end" fontSize="13" fill="currentColor">
          Eat now
        </text>
        <rect x={L} y={20} width={sx(1) - L} height={26} rx={4} fill={wait ? C.soft : C.b} />
        <text x={L - 10} y={82} textAnchor="end" fontSize="13" fill="currentColor">
          Wait (on average)
        </text>
        <rect x={L} y={66} width={Math.max(sx(waitValue) - L, 1)} height={26} rx={4} fill={wait ? C.a : C.soft} style={{ transition: "width 300ms ease" }} />
        <text x={Math.max(sx(waitValue), L) + 6} y={84} fontSize="12" fill="currentColor">
          {waitValue.toFixed(1)}
        </text>
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {wait
          ? "Waiting is the better bet: on average it pays more than eating now."
          : tie
            ? "It is a toss-up: waiting and eating now are worth the same on average."
            : "Eating now is the better bet: the promise is too unreliable for waiting to pay off."}
      </p>
    </Frame>
  );
}
