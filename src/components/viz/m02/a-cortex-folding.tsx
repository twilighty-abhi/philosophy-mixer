"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider } from "../shared";

const W = 640;
const H = 300;
const CX = 170;
const CY = 150;
const SKULL = 130;
const FOLDS = 22;

// Illustrative geometry only: a closed sheet squeezed inside a fixed circle.
// Folding deeper makes a longer sheet fit in the same space.
function sheet(depth: number) {
  const r0 = SKULL - 8 - depth;
  const pts: [number, number][] = [];
  let len = 0;
  let prev: [number, number] | null = null;
  const N = 1400;
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * Math.PI * 2;
    // sharpen the folds a little so they look like gyri and sulci
    const s = Math.sin(FOLDS * th);
    const r = r0 + depth * Math.sign(s) * Math.pow(Math.abs(s), 0.6);
    const p: [number, number] = [CX + r * Math.cos(th), CY + r * Math.sin(th)];
    if (prev) len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    prev = p;
    pts.push(p);
  }
  return { pts, len, smooth: 2 * Math.PI * (SKULL - 8) };
}

export function CortexFolding() {
  const [depth, setDepth] = useState(0);
  const { pts, len, smooth } = useMemo(() => sheet(depth), [depth]);
  const ratio = len / smooth;
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + "Z";
  const barMax = 260;

  return (
    <Frame
      title="Try it: why the cortex is folded"
      caption="Illustrative geometry, not a real brain. A slice through a closed sheet is squeezed into a fixed circle. The real cortex folds in three dimensions, so the gain in surface area is not the number shown here; the point is the principle."
    >
      <Slider label="Depth of the folds" value={depth} min={0} max={40} step={1} onChange={setDepth} format={(v) => (v === 0 ? "smooth" : `${v}`)} />
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`A folded sheet inside a fixed skull outline. Fold depth ${depth}. The sheet is ${ratio.toFixed(1)} times as long as a smooth sheet that fits the same space.`}>
        <circle cx={CX} cy={CY} r={SKULL} fill="none" stroke={C.soft} strokeWidth="3" />
        <path d={path} fill={C.grid} stroke={C.b} strokeWidth="5" strokeLinejoin="round" />
        <text x={CX} y={CY + 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          white matter
        </text>
        <text x={CX} y={CY - SKULL - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          skull (fixed size)
        </text>
        <g transform="translate(340 90)">
          <text x="0" y="0" fontSize="13" fontWeight="600" fill="currentColor">
            Length of the sheet
          </text>
          <text x="0" y="30" fontSize="11" fill={C.soft}>
            smooth
          </text>
          <rect x="60" y="20" width={barMax / 3} height="14" rx="3" fill={C.soft} />
          <text x="0" y="60" fontSize="11" fill={C.soft}>
            folded
          </text>
          <rect x="60" y="50" width={Math.min(barMax, (barMax / 3) * ratio)} height="14" rx="3" fill={C.b} />
          <text x="0" y="100" fontSize="22" fontWeight="600" fill="currentColor">
            {ratio.toFixed(1)} times
          </text>
          <text x="0" y="122" fontSize="11" fill={C.soft}>
            as much sheet in the same skull
          </text>
          <text x="0" y="160" fontSize="11" fill={C.soft}>
            <tspan x="0" dy="0">Ridges are gyri; grooves are sulci.</tspan>
            <tspan x="0" dy="16">The sheet keeps the same thickness.</tspan>
          </text>
        </g>
      </svg>
    </Frame>
  );
}
