"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, pct } from "../shared";

const MAXN = 10;
const W = 640;
const H = 260;
const PAD = { l: 44, r: 16, t: 14, b: 36 };

// Illustrative model, not fitted to data. Each person's chance of helping falls as
// the group grows: p(n) = p1 / (1 + d * (n - 1)). People decide independently, so the
// chance that at least one person helps is 1 - (1 - p(n))^n.
function curves(p1: number, d: number) {
  const each: number[] = [];
  const anyone: number[] = [];
  for (let n = 1; n <= MAXN; n++) {
    const p = p1 / (1 + d * (n - 1));
    each.push(p);
    anyone.push(1 - Math.pow(1 - p, n));
  }
  return { each, anyone };
}

export function BystanderAnyoneHelps() {
  const [p1, setP1] = useState(0.5);
  const [d, setD] = useState(0.4);
  const { each, anyone } = useMemo(() => curves(p1, d), [p1, d]);
  const x = (n: number) => PAD.l + ((n - 1) / (MAXN - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const line = (vals: number[]) => vals.map((v, i) => `${x(i + 1)},${y(v)}`).join(" ");
  const last = MAXN - 1;

  return (
    <Frame
      title="Try it: fewer helpers each, but more help overall?"
      caption="An illustrative model, not real data. It assumes people decide independently, which real bystanders do not. Its only point is arithmetic: a study that asks whether one person helped and a study that asks whether anyone helped can point in opposite directions."
    >
      <div className="grid gap-2">
        <Slider label="Chance one person helps when alone" value={p1} min={0.1} max={0.9} step={0.05} onChange={setP1} format={(v) => pct(v)} />
        <Slider label="How strongly others dilute each person's responsibility" value={d} min={0} max={1.5} step={0.05} onChange={setD} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Model with ${MAXN} bystanders: each person's chance of helping falls from ${pct(each[0])} to ${pct(each[last])}, while the chance that at least one person helps goes from ${pct(anyone[0])} to ${pct(anyone[last])}.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {Array.from({ length: MAXN }, (_, i) => (
          <text key={i} x={x(i + 1)} y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            {i + 1}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 3} textAnchor="middle" fontSize="11" fill={C.soft}>
          people present
        </text>
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={line(each)} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={line(anyone)} />
        {each.map((v, i) => (
          <circle key={`e${i}`} cx={x(i + 1)} cy={y(v)} r="3" fill={C.b} />
        ))}
        {anyone.map((v, i) => (
          <circle key={`a${i}`} cx={x(i + 1)} cy={y(v)} r="3" fill={C.a} />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.b }} />
          Each person&apos;s chance of helping: <strong className="tabular-nums">{pct(each[last])}</strong> with {MAXN} people
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.a }} />
          Chance that anyone helps: <strong className="tabular-nums">{pct(anyone[last])}</strong> with {MAXN} people
        </span>
      </div>
    </Frame>
  );
}
