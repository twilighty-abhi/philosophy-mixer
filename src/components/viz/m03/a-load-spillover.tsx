"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const CAP = 6;
const W = 640;
const H = 230;

// Cartoon of load theory, not fitted to data. Perception has 6 units of capacity.
// The main task uses `load` units; whatever is left spills over to the distractor.
// Working memory load weakens control, so more of the processed distractor turns into interference.
function interference(load: number, wmHigh: boolean) {
  const spare = Math.max(0, CAP - load);
  const processed = Math.min(1, spare / 3);
  return processed * (wmHigh ? 1 : 0.55);
}

export function PerceptualLoadSpillover() {
  const [load, setLoad] = useState(1);
  const [wmHigh, setWmHigh] = useState(false);
  const now = interference(load, wmHigh);

  const px = (l: number) => 360 + ((l - 1) / (CAP - 1)) * 250;
  const py = (v: number) => 190 - v * 150;
  const line = (wm: boolean) =>
    Array.from({ length: 51 }, (_, i) => 1 + (i / 50) * (CAP - 1))
      .map((l) => `${px(l)},${py(interference(l, wm))}`)
      .join(" ");

  return (
    <Frame
      title="Try it: does a harder task let in more distraction, or less?"
      caption="An illustrative model of Lavie's load theory, not real data. It shows the direction of the effects the theory predicts, not their size."
    >
      <Slider label="Perceptual load of the main task" value={load} min={1} max={CAP} step={1} onChange={setLoad} format={(v) => (v <= 2 ? "low" : v >= 5 ? "high" : "medium")} />
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={!wmHigh} onClick={() => setWmHigh(false)}>
          Nothing to hold in mind
        </Pill>
        <Pill active={wmHigh} onClick={() => setWmHigh(true)}>
          Also holding a list in working memory
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Perceptual load ${load} of ${CAP}, ${wmHigh ? "with" : "without"} working memory load. Spare capacity ${CAP - load} units. Predicted distractor interference ${Math.round(now * 100)} on a 0 to 100 scale.`}
      >
        <text x={20} y={26} fontSize="12" fill={C.soft}>Perceptual capacity</text>
        {Array.from({ length: CAP }, (_, i) => (
          <g key={i}>
            <rect x={20 + i * 50} y={40} width={44} height={44} rx={6} fill={i < load ? C.a : C.b} opacity={i < load ? 0.9 : 0.35} />
          </g>
        ))}
        <text x={20} y={104} fontSize="12" fill="currentColor">
          <tspan fill={C.a} fontWeight={700}>{load}</tspan> used by the main task, <tspan fill={C.b} fontWeight={700}>{CAP - load}</tspan> spill over to the distractor
        </text>
        <text x={20} y={140} fontSize="12" fill={C.soft}>Predicted distractor interference</text>
        <rect x={20} y={150} width={300} height={20} rx={4} fill="none" stroke={C.grid} />
        <rect x={20} y={150} width={300 * now} height={20} rx={4} fill={C.bad} opacity={0.8} />

        <line x1={360} x2={610} y1={190} y2={190} stroke={C.grid} />
        <line x1={360} x2={360} y1={30} y2={190} stroke={C.grid} />
        <text x={360} y={22} fontSize="11" fill={C.soft}>Interference</text>
        <text x={360} y={206} fontSize="11" fill={C.soft}>low load</text>
        <text x={610} y={206} fontSize="11" fill={C.soft} textAnchor="end">high load</text>
        <polyline fill="none" stroke={C.soft} strokeWidth={2} strokeDasharray="5 4" points={line(true)} />
        <polyline fill="none" stroke={C.a} strokeWidth={2.5} points={line(false)} />
        <text x={500} y={py(interference(3, true)) - 8} fontSize="11" fill={C.soft}>holding a list</text>
        <text x={372} y={py(0.55) + 18} fontSize="11" fill={C.a}>nothing held</text>
        <circle cx={px(load)} cy={py(now)} r={6} fill={C.bad} />
      </svg>
    </Frame>
  );
}
