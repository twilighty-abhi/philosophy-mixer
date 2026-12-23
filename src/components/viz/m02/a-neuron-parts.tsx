"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

type Part = "dendrites" | "spines" | "soma" | "ais" | "axon" | "terminals";
type CellType = "pyramidal" | "purkinje" | "granule";

const W = 640;
const H = 300;

const PARTS: { id: Part; label: string; job: string }[] = [
  { id: "dendrites", label: "Dendrites", job: "Branching receivers. Most incoming signals from other neurons land here." },
  { id: "spines", label: "Spines", job: "Tiny bumps on the dendrites where most individual inputs arrive." },
  { id: "soma", label: "Soma (cell body)", job: "Holds the nucleus and keeps the cell alive." },
  { id: "ais", label: "Axon initial segment", job: "The start of the axon, where inputs are summed and the cell decides whether to fire." },
  { id: "axon", label: "Axon", job: "The long output cable that carries the signal away from the cell body." },
  { id: "terminals", label: "Axon terminals", job: "The far ends of the axon, which release chemical messengers onto the next cell." },
];

const TYPES: Record<CellType, { label: string; note: string }> = {
  pyramidal: { label: "Pyramidal cell (cortex)", note: "A triangular cell body, one long dendrite rising upward, a skirt of shorter ones below, and an axon that projects to other areas. Most cortical neurons are of this kind." },
  purkinje: { label: "Purkinje cell (cerebellum)", note: "A huge, flat, fan-shaped dendritic tree spreading out from a round cell body." },
  granule: { label: "Granule cell (cerebellum)", note: "A tiny cell with a few short dendrites and a thin axon." },
};

type Seg = [number, number, number, number];

// Recursive branching. Returns segments; leaf segments are collected separately for spines.
function grow(x: number, y: number, ang: number, len: number, depth: number, spread: number, rand: () => number, segs: Seg[], leaves: Seg[]) {
  const x2 = x + Math.cos(ang) * len;
  const y2 = y + Math.sin(ang) * len;
  const s: Seg = [x, y, x2, y2];
  segs.push(s);
  if (depth <= 0) {
    leaves.push(s);
    return;
  }
  const n = 2;
  for (let i = 0; i < n; i++) {
    const a = ang + (i === 0 ? -1 : 1) * spread * (0.6 + 0.6 * rand());
    grow(x2, y2, a, len * (0.68 + 0.15 * rand()), depth - 1, spread * 0.9, rand, segs, leaves);
  }
}

function buildCell(type: CellType) {
  const rand = rng(type === "pyramidal" ? 7 : type === "purkinje" ? 11 : 5);
  const dend: Seg[] = [];
  const leaves: Seg[] = [];
  let soma: { kind: "tri" | "circle"; x: number; y: number; r: number };
  let axonStart: [number, number];
  let terminalsAt: [number, number];
  let axonPath: string;
  let thin = false;
  if (type === "pyramidal") {
    soma = { kind: "tri", x: 170, y: 175, r: 20 };
    // apical dendrite: a trunk then branches
    dend.push([170, 158, 170, 95]);
    grow(170, 95, -Math.PI / 2, 32, 3, 0.55, rand, dend, leaves);
    for (const a of [0.75, 0.95, 0.2, 0.05].map((t) => Math.PI * t)) grow(170, 188, a, 26, 2, 0.5, rand, dend, leaves);
    axonStart = [190, 188];
    terminalsAt = [540, 200];
    axonPath = "M190 188 C 260 200, 360 205, 540 200";
  } else if (type === "purkinje") {
    soma = { kind: "circle", x: 170, y: 210, r: 15 };
    dend.push([170, 196, 170, 175]);
    grow(170, 175, -Math.PI / 2, 30, 5, 0.42, rand, dend, leaves);
    axonStart = [183, 218];
    terminalsAt = [540, 230];
    axonPath = "M183 218 C 260 232, 380 235, 540 230";
  } else {
    soma = { kind: "circle", x: 170, y: 190, r: 7 };
    for (const a of [-0.8, -0.35, 0.35, 0.8].map((t) => Math.PI * t + Math.PI)) grow(170, 190, a, 18, 1, 0.5, rand, dend, leaves);
    axonStart = [177, 190];
    terminalsAt = [540, 120];
    axonPath = "M177 190 C 220 190, 230 120, 300 120 L 540 120";
    thin = true;
  }
  const spines = leaves.flatMap(([x1, y1, x2, y2]) => [0.35, 0.7].map((t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t] as [number, number]));
  return { dend, spines, soma, axonStart, terminalsAt, axonPath, thin };
}

export function NeuronPartsExplorer() {
  const [type, setType] = useState<CellType>("pyramidal");
  const [part, setPart] = useState<Part>("dendrites");
  const cell = useMemo(() => buildCell(type), [type]);
  const info = PARTS.find((p) => p.id === part)!;
  const col = (p: Part) => (p === part ? C.b : "currentColor");
  const op = (p: Part) => (p === part ? 1 : 0.45);
  const [tx, ty] = cell.terminalsAt;
  const [ax, ay] = cell.axonStart;

  return (
    <Frame
      title="Explore a neuron: parts and shapes"
      caption="A simplified drawing, not to scale. Real axons can be thousands of times longer than the cell body is wide. Pick a part to see its job, then switch cell type to see how shape varies."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(TYPES) as CellType[]).map((t) => (
          <Pill key={t} active={type === t} onClick={() => setType(t)}>
            {TYPES[t].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`${TYPES[type].label}, with the ${info.label.toLowerCase()} highlighted. ${info.job}`}>
        <g stroke={col("dendrites")} opacity={op("dendrites")} strokeLinecap="round">
          {cell.dend.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={type === "granule" ? 2 : 2.4} />
          ))}
        </g>
        <g fill={col("spines")} opacity={op("spines")}>
          {cell.spines.map(([x, y], i) => (
            <circle key={i} cx={x + 2.5} cy={y} r={type === "granule" ? 1.6 : 2.2} />
          ))}
        </g>
        <path d={cell.axonPath} fill="none" stroke={col("axon")} opacity={op("axon")} strokeWidth={cell.thin ? 2 : 3} />
        {/* axon initial segment drawn over the first part of the axon */}
        <line x1={ax} y1={ay} x2={ax + 34} y2={ay + (cell.thin ? 0 : 4)} stroke={part === "ais" ? C.b : C.a} strokeWidth={part === "ais" ? 6 : 4} opacity={part === "ais" ? 1 : 0.7} strokeLinecap="round" />
        <g stroke={col("terminals")} fill={col("terminals")} opacity={op("terminals")}>
          {[-24, -8, 8, 24].map((dy, i) => (
            <g key={i}>
              <line x1={tx} y1={ty} x2={tx + 40} y2={ty + dy} strokeWidth="2" />
              <circle cx={tx + 43} cy={ty + dy} r="4.5" stroke="none" />
            </g>
          ))}
        </g>
        <g fill={part === "soma" ? C.b : C.a} opacity={part === "soma" ? 1 : 0.8}>
          {cell.soma.kind === "tri" ? (
            <polygon points={`${cell.soma.x},${cell.soma.y - 24} ${cell.soma.x - 20},${cell.soma.y + 14} ${cell.soma.x + 20},${cell.soma.y + 14}`} />
          ) : (
            <circle cx={cell.soma.x} cy={cell.soma.y} r={cell.soma.r} />
          )}
        </g>
        <circle cx={cell.soma.x} cy={cell.soma.kind === "tri" ? cell.soma.y + 2 : cell.soma.y} r={cell.soma.kind === "tri" ? 6 : Math.max(2.5, cell.soma.r * 0.4)} fill="var(--card)" opacity="0.85" />
        <text x={W - 12} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          signal flows left to right: dendrites, soma, axon, terminals
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {PARTS.map((p) => (
          <Pill key={p.id} active={part === p.id} onClick={() => setPart(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm">
        <strong>{info.label}:</strong> {info.job}
      </p>
      <p className="mt-1 text-sm text-muted">{TYPES[type].note}</p>
    </Frame>
  );
}
