"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type View = "regions" | "claim" | "glia";

const W = 640;
const H = 300;
const CELL = 22;
const GAP = 4;
const GX = 20;
const GY = 30;

const VIEWS: Record<View, string> = {
  regions: "Where the neurons are",
  claim: "100 billion versus the count",
  glia: "Glia per neuron",
};

function sq(i: number) {
  const r = Math.floor(i / 10);
  const c = i % 10;
  return { x: GX + c * (CELL + GAP), y: GY + r * (CELL + GAP) };
}

export function NeuronCountGrid() {
  const [view, setView] = useState<View>("regions");
  const rightX = GX + 10 * (CELL + GAP) + 30;

  let label = "";
  if (view === "regions") label = "100 squares, each about 1 percent of the brain's neurons: about 80 in the cerebellum, about 19 in the cerebral cortex, about 1 in the rest of the brain. The cerebellum is only about 10 percent of brain mass.";
  if (view === "claim") label = "100 squares, each 1 billion neurons. The old round claim fills all 100; the measured average is about 86 billion, with brains differing by about 8 billion either way.";
  if (view === "glia") label = "The old claim of 10 glial cells per neuron compared with the measured ratio of about 1 non-neuronal cell per neuron.";

  return (
    <Frame
      title="Counting the brain's cells"
      caption="Real figures from Azevedo and colleagues (2009): four male brains, counted by the same laboratory. Squares are rounded to whole percentages, so treat them as a picture of proportions, not exact counts."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VIEWS) as View[]).map((v) => (
          <Pill key={v} active={view === v} onClick={() => setView(v)}>
            {VIEWS[v]}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        {view !== "glia" &&
          Array.from({ length: 100 }, (_, i) => {
            const { x, y } = sq(i);
            let fill: string = C.grid;
            let stroke = "none";
            let opacity = 1;
            if (view === "regions") fill = i < 80 ? C.a : i < 99 ? C.b : C.good;
            if (view === "claim") {
              if (i < 86) fill = C.a;
              else {
                fill = "none";
                stroke = C.soft;
              }
              if (i >= 78 && i < 94) opacity = i < 86 ? 0.55 : 1;
            }
            return <rect key={i} x={x} y={y} width={CELL} height={CELL} rx="3" fill={fill} stroke={stroke} strokeDasharray={stroke === "none" ? undefined : "3 3"} opacity={opacity} />;
          })}

        {view === "regions" && (
          <g fontSize="13" fill="currentColor">
            <rect x={rightX} y={GY} width="14" height="14" rx="2" fill={C.a} />
            <text x={rightX + 22} y={GY + 12}>Cerebellum: about 69 billion (about 80%)</text>
            <rect x={rightX} y={GY + 26} width="14" height="14" rx="2" fill={C.b} />
            <text x={rightX + 22} y={GY + 38}>Cerebral cortex: about 16 billion (19%)</text>
            <rect x={rightX} y={GY + 52} width="14" height="14" rx="2" fill={C.good} />
            <text x={rightX + 22} y={GY + 64}>Everything else: about 1%</text>
            <text x={rightX} y={GY + 112} fill={C.soft} fontSize="12">Share of brain mass</text>
            <rect x={rightX} y={GY + 120} width="300" height="22" rx="3" fill={C.grid} />
            <rect x={rightX} y={GY + 120} width="30" height="22" rx="3" fill={C.a} />
            <text x={rightX + 36} y={GY + 136} fontSize="12">cerebellum about 10% (154 g of about 1.5 kg)</text>
            <text x={rightX} y={GY + 170} fill={C.soft} fontSize="12">Share of neurons</text>
            <rect x={rightX} y={GY + 178} width="300" height="22" rx="3" fill={C.grid} />
            <rect x={rightX} y={GY + 178} width="240" height="22" rx="3" fill={C.a} />
            <text x={rightX + 8} y={GY + 194} fontSize="12" fill="white">cerebellum about 80%</text>
          </g>
        )}

        {view === "claim" && (
          <g fontSize="13" fill="currentColor">
            <rect x={rightX} y={GY} width="14" height="14" rx="2" fill={C.a} />
            <text x={rightX + 22} y={GY + 12}>Measured average: 86.1 billion</text>
            <rect x={rightX} y={GY + 26} width="14" height="14" rx="2" fill="none" stroke={C.soft} strokeDasharray="3 3" />
            <text x={rightX + 22} y={GY + 38}>The gap to the old 100 billion</text>
            <rect x={rightX} y={GY + 52} width="14" height="14" rx="2" fill={C.a} opacity="0.55" />
            <text x={rightX + 22} y={GY + 64}>Brains differed by about 8 billion</text>
            <text x={rightX} y={GY + 110} fontSize="12" fill={C.soft}>
              <tspan x={rightX} dy="0">The round figure circulated for decades.</tspan>
              <tspan x={rightX} dy="17">The count dissolved four brains into a soup</tspan>
              <tspan x={rightX} dy="17">of cell nuclei and counted samples of it.</tspan>
            </text>
          </g>
        )}

        {view === "glia" && (
          <g fontSize="13" fill="currentColor">
            <text x={GX} y={GY + 6} fontWeight="600">The old claim: 10 glia per neuron</text>
            <circle cx={GX + 14} cy={GY + 40} r="11" fill={C.a} />
            {Array.from({ length: 10 }, (_, i) => (
              <circle key={i} cx={GX + 50 + i * 26} cy={GY + 40} r="8" fill={C.b} />
            ))}
            <text x={GX} y={GY + 78} fill={C.soft} fontSize="12">Repeated in textbooks without a traceable source.</text>
            <text x={GX} y={GY + 130} fontWeight="600">The count: about 1 per neuron</text>
            <circle cx={GX + 14} cy={GY + 164} r="11" fill={C.a} />
            <circle cx={GX + 50} cy={GY + 164} r="8" fill={C.b} />
            <text x={GX} y={GY + 202} fill={C.soft} fontSize="12">About 86 billion neurons and about 85 billion non-neuronal cells.</text>
            <text x={GX} y={GY + 220} fill={C.soft} fontSize="12">The ratio varies by region: the cerebellum has many neurons and few glia; the cortex the reverse.</text>
            <circle cx={W - 150} cy={GY + 4} r="7" fill={C.a} />
            <text x={W - 138} y={GY + 9} fontSize="12">neuron</text>
            <circle cx={W - 80} cy={GY + 4} r="6" fill={C.b} />
            <text x={W - 68} y={GY + 9} fontSize="12">glial cell</text>
          </g>
        )}
      </svg>
    </Frame>
  );
}
