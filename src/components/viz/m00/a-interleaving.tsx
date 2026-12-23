"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real data: Kornell and Bjork (2008), experiment 1a (120 undergraduates, each studied
// some artists massed and some interleaved). Figures from the module 0 research brief.
type View = "scores" | "who" | "belief";

const VIEWS: Record<View, { label: string; text: string }> = {
  scores: {
    label: "1. Test scores",
    text: "Naming the artist of new paintings: 61% correct for artists studied mixed, 35% for artists studied in blocks.",
  },
  who: {
    label: "2. Who did better with mixing",
    text: "78 in every 100 people scored higher on the artists they had studied mixed.",
  },
  belief: {
    label: "3. What people believed",
    text: "78 in every 100 people said that blocks (massing) had worked as well as or better than mixing.",
  },
};

export function InterleavingFeltVsActual() {
  const [view, setView] = useState<View>("scores");
  const W = 640;
  const H = 250;

  const cell = 19;
  const gx = 190;
  const gy = 22;
  const dots = Array.from({ length: 100 }, (_, i) => i);
  const coloured = 78;
  const dotColour = view === "who" ? C.good : C.b;

  const barMax = 100;
  const by = (v: number) => 30 + (1 - v / barMax) * 180;

  const aria =
    view === "scores"
      ? "Bar chart: 61% correct for interleaved artists, 35% for massed artists."
      : view === "who"
        ? "Grid of 100 dots: 78 did better with interleaving, 22 did not."
        : "Grid of 100 dots: 78 said massing was as good or better, 22 said interleaving was better.";

  return (
    <Frame
      title="What worked, and what people thought worked (Kornell and Bjork 2008, experiment 1a)"
      caption="Real data from 120 undergraduates. The dot grids show percentages as 100 people; panels 2 and 3 are separate questions, so the two sets of 78 are not necessarily the same people."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VIEWS) as View[]).map((k) => (
          <Pill key={k} active={view === k} onClick={() => setView(k)}>
            {VIEWS[k].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={aria}>
        {view === "scores" ? (
          <g>
            {[0, 25, 50, 75, 100].map((g) => (
              <g key={g}>
                <line x1={150} x2={490} y1={by(g)} y2={by(g)} stroke={C.grid} />
                <text x={142} y={by(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {[
              { label: "Studied in blocks", v: 35, c: C.a, x: 210 },
              { label: "Studied mixed", v: 61, c: C.good, x: 350 },
            ].map((b) => (
              <g key={b.label}>
                <rect x={b.x} y={by(b.v)} width={80} height={by(0) - by(b.v)} fill={b.c} rx="3" style={{ transition: "all 400ms" }} />
                <text x={b.x + 40} y={by(b.v) - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                  {b.v}%
                </text>
                <text x={b.x + 40} y={by(0) + 18} textAnchor="middle" fontSize="12" fill="currentColor">
                  {b.label}
                </text>
              </g>
            ))}
          </g>
        ) : (
          <g>
            {dots.map((i) => {
              const r = Math.floor(i / 10);
              const c = i % 10;
              const on = i < coloured;
              return (
                <circle
                  key={i}
                  cx={gx + c * cell + cell / 2}
                  cy={gy + r * cell + cell / 2}
                  r={7}
                  fill={on ? dotColour : C.grid}
                  style={{ transition: "fill 400ms" }}
                />
              );
            })}
            <g transform={`translate(${gx + 10 * cell + 24}, ${gy + 30})`} fontSize="12" fill="currentColor">
              <circle cx={6} cy={0} r={6} fill={dotColour} />
              <text x={18} y={4}>
                {view === "who" ? "78: did better with mixing" : "78: said blocks were as good or better"}
              </text>
              <circle cx={6} cy={26} r={6} fill={C.grid} />
              <text x={18} y={30}>
                {view === "who" ? "22: did not" : "22: said mixing was better"}
              </text>
            </g>
          </g>
        )}
      </svg>
      <p className="mt-2 text-sm">{VIEWS[view].text}</p>
      {view === "belief" && (
        <p className="mt-1 text-sm text-muted">Compare with panel 2: most people learned more from mixing, and most people believed the opposite.</p>
      )}
    </Frame>
  );
}

// Real data: Brunmair and Richter (2019) meta-analysis, Hedges' g by material.
const MATERIALS = [
  { label: "All studies (average)", g: 0.42, note: "Across 59 studies, 238 effect sizes and 158 samples, mixing had a moderate average advantage." },
  { label: "Paintings", g: 0.67, note: "The largest effect. Paintings by different artists look alike, so learning to tell them apart benefits most from side-by-side comparison." },
  { label: "Maths problems", g: 0.34, note: "A smaller but positive effect. Mixing forces you to decide which method each problem needs." },
  { label: "Word learning", g: -0.39, note: "Reversed: blocking did better. Learning words does not mainly require telling similar categories apart." },
];

export function InterleavingByMaterial() {
  const [sel, setSel] = useState(0);
  const W = 640;
  const H = 210;
  const PAD = { l: 170, r: 30, t: 14, b: 30 };
  const lo = -0.6;
  const hi = 0.8;
  const x = (g: number) => PAD.l + ((g - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const rowH = (H - PAD.t - PAD.b) / MATERIALS.length;
  const m = MATERIALS[sel];

  return (
    <Frame
      title="How much interleaving helps depends on the material (Brunmair and Richter 2019)"
      caption="Real data from a meta-analysis. Bars to the right of zero favour mixing; bars to the left favour blocking. Hedges' g is an effect size, explained in week 2."
    >
      <div className="flex flex-wrap gap-2">
        {MATERIALS.map((r, i) => (
          <Pill key={r.label} active={sel === i} onClick={() => setSel(i)}>
            {r.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Effect of interleaving by material: ${MATERIALS.map((r) => `${r.label} g = ${r.g}`).join(", ")}. Selected: ${m.label}.`}
      >
        {[-0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={t === 0 ? "currentColor" : C.grid} strokeOpacity={t === 0 ? 0.6 : 1} />
            <text x={x(t)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={x(-0.3)} y={H - 2} textAnchor="middle" fontSize="11" fill={C.soft}>
          blocking better
        </text>
        <text x={x(0.5)} y={H - 2} textAnchor="middle" fontSize="11" fill={C.soft}>
          mixing better
        </text>
        {MATERIALS.map((r, i) => {
          const cy = PAD.t + rowH * i + rowH / 2;
          const x0 = Math.min(x(0), x(r.g));
          const w = Math.abs(x(r.g) - x(0));
          const colour = r.g < 0 ? C.bad : i === 0 ? C.a : C.good;
          return (
            <g key={r.label} opacity={sel === i ? 1 : 0.45} style={{ transition: "opacity 300ms" }}>
              <text x={PAD.l - 10} y={cy + 4} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              <rect x={x0} y={cy - rowH * 0.3} width={w} height={rowH * 0.6} fill={colour} rx="3" />
              <text x={r.g < 0 ? x0 - 6 : x0 + w + 6} y={cy + 4} textAnchor={r.g < 0 ? "end" : "start"} fontSize="12" fill="currentColor">
                {r.g.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">
        <strong>{m.label}:</strong> {m.note}
      </p>
    </Frame>
  );
}
