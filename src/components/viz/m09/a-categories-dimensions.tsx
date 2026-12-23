"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model, not real data. 240 made-up people with a symptom score from 0 to 10,
// spread smoothly with no natural gap. Three marked people show what a cut-off does:
// A and B are almost identical but get different labels; B and C are very different but
// get the same label. In the dimension view, each person keeps their score.

const W = 640;
const H = 230;
const PAD = { l: 20, r: 20, t: 16, b: 44 };
const BIN = 0.25;

function makeScores() {
  const r = rng(31);
  const out: number[] = [];
  while (out.length < 240) {
    const v = 3.6 + 1.9 * gauss(r);
    if (v > 0.05 && v < 9.95) out.push(v);
  }
  return out;
}

const SCORES = makeScores();

export function CategoriesDimensions() {
  const scores = SCORES;
  const [view, setView] = useState<"category" | "dimension">("category");
  const [cut, setCut] = useState(6.5);

  const x = (v: number) => PAD.l + (v / 10) * (W - PAD.l - PAD.r);
  // Stack dots into columns by bin.
  const bins = new Map<number, number>();
  const dots = scores
    .slice()
    .sort((a, b) => a - b)
    .map((s) => {
      const b = Math.floor(s / BIN);
      const k = bins.get(b) ?? 0;
      bins.set(b, k + 1);
      return { s, cx: x((b + 0.5) * BIN), row: k };
    });
  const dy = 7.2;
  const base = H - PAD.b - 5;

  const A = cut - 0.1;
  const B = cut + 0.1;
  const Cc = 9.6;
  const marks = [
    { id: "A", v: A },
    { id: "B", v: B },
    { id: "C", v: Cc },
  ];
  const cases = scores.filter((s) => s >= cut).length;

  const shade = (s: number) => `color-mix(in oklab, ${C.bad} ${Math.round(12 + (s / 10) * 88)}%, transparent)`;
  const label = (v: number) => (v >= cut ? "case" : "not a case");

  return (
    <Frame
      title="Boxes or a scale? The same people seen two ways"
      caption="An illustrative model with 240 made-up people, not real data. Symptom scores in the population are spread smoothly, with no natural gap. A category view needs a cut-off and treats everyone on each side alike. A dimension view keeps each person's score, but a cut-off is still needed when deciding who gets help."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "category"} onClick={() => setView("category")}>
          As categories
        </Pill>
        <Pill active={view === "dimension"} onClick={() => setView("dimension")}>
          As a dimension
        </Pill>
      </div>
      {view === "category" && (
        <div className="mt-3">
          <Slider label="Cut-off score" value={cut} min={4} max={9} step={0.25} onChange={setCut} format={(v) => v.toFixed(2)} />
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          view === "category"
            ? `240 made-up people by symptom score with a cut-off at ${cut.toFixed(2)}. ${cases} count as cases. Person A at ${A.toFixed(2)} is not a case, person B at ${B.toFixed(2)} is a case, person C at ${Cc} is a case.`
            : `240 made-up people by symptom score, shaded from light to dark as the score rises, with no cut-off.`
        }
      >
        {dots.map((d, i) => {
          const fill = view === "dimension" ? shade(d.s) : d.s >= cut ? C.bad : "none";
          const stroke = view === "dimension" ? "none" : d.s >= cut ? C.bad : C.soft;
          return <circle key={i} cx={d.cx} cy={base - d.row * dy} r={3.2} fill={fill} stroke={stroke} strokeWidth="1" />;
        })}
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.soft} />
        {[0, 2, 4, 6, 8, 10].map((g) => (
          <text key={g} x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" fontSize="12" fill={C.soft}>
          Symptom score (higher = more symptoms)
        </text>
        {view === "category" && (
          <>
            <line x1={x(cut)} x2={x(cut)} y1={PAD.t} y2={H - PAD.b} stroke={C.bad} strokeDasharray="5 4" strokeWidth="1.5" />
            <text x={x(cut) - 6} y={PAD.t + 10} textAnchor="end" fontSize="12" fill={C.bad}>
              cut-off
            </text>
            {marks.map((m, i) => (
              <g key={m.id}>
                <line x1={x(m.v)} x2={x(m.v)} y1={PAD.t + 12 + i * 22} y2={H - PAD.b} stroke="currentColor" strokeWidth="1" opacity={0.5} />
                <circle cx={x(m.v)} cy={PAD.t + 12 + i * 22} r={9} fill="var(--card)" stroke="currentColor" strokeWidth="1.5" />
                <text x={x(m.v)} y={PAD.t + 16 + i * 22} textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">
                  {m.id}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>
      {view === "category" ? (
        <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-3">
          {marks.map((m) => (
            <li key={m.id}>
              <strong>{m.id}</strong> scores <span className="tabular-nums">{m.v.toFixed(2)}</span>: {label(m.v)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm">Each person keeps their own score. Nobody is in or out, but somebody still has to decide where help starts.</p>
      )}
      {view === "category" && (
        <p className="mt-1 text-sm text-muted">
          A and B differ by 0.2 points but get different labels. B and C differ by {(Cc - B).toFixed(2)} points but get the same one. {cases} of 240 count as cases.
        </p>
      )}
    </Frame>
  );
}
