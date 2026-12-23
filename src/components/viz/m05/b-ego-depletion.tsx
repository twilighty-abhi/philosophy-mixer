"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Figures from the abstracts and papers summarised in the research brief.
// Where no number is given, none is drawn.
type Step = {
  year: string;
  who: string;
  kind: string;
  n: number | null;
  nLabel: string;
  verdict: string;
  d?: number;
  ci?: [number, number];
};

const STEPS: Step[] = [
  { year: "1998", who: "Baumeister and colleagues", kind: "Original experiments", n: 67, nLabel: "67 students (experiment 1)", verdict: "Radish-eaters gave up sooner on an unsolvable puzzle. The strength model is born." },
  { year: "2010", who: "Hagger and colleagues", kind: "Meta-analysis of 83 studies", n: null, nLabel: "83 studies pooled", verdict: "A significant effect, later described as medium-sized. No figure for it is plotted here." },
  { year: "2015", who: "Carter and colleagues", kind: "Focused meta-analytic tests", n: null, nLabel: "re-analysis of earlier studies", verdict: "Very little evidence for a real effect with the typical laboratory methods." },
  { year: "2016", who: "Hagger and colleagues", kind: "Preregistered replication, 23 labs", n: 2141, nLabel: "2,141 people", verdict: "Effect small and consistent with zero.", d: 0.04, ci: [-0.07, 0.15] },
  { year: "2021", who: "Vohs and colleagues", kind: "Preregistered test, 36 labs", n: 3531, nLabel: "3,531 people", verdict: "No significant effect in the preregistered analyses. The data were about four times more likely if there were no effect.", d: 0.06 },
];

export function EgoDepletionEvidence() {
  const [shown, setShown] = useState(1);
  const [exploratory, setExploratory] = useState(false);
  const visible = STEPS.slice(0, shown);
  const latest = visible[visible.length - 1];

  const W = 640;
  // Sample-size panel
  const nMax = 3600;
  const bx = (n: number) => 190 + (n / nMax) * (W - 230);
  // Effect-size panel
  const ex = (d: number) => 190 + ((d + 0.15) / 0.4) * 250;
  const plotted = visible.filter((s) => s.d !== undefined);
  const rows = [...plotted.map((s) => ({ label: `${s.who.split(" ")[0]} ${s.year}`, d: s.d!, ci: s.ci, note: s.ci ? "95% interval shown" : "no interval in sources" }))];
  if (exploratory && shown >= 5) rows.push({ label: "Vohs 2021, exploratory", d: 0.08, ci: undefined, note: "no exclusions, exploratory" });
  const eH = 40 + Math.max(rows.length, 1) * 34;

  return (
    <Frame
      title="Ego depletion: how the evidence changed as studies got bigger"
      caption="Real figures from the sources in this lesson. Only the two large preregistered studies report an effect size (d) in the abstracts read, so only they are plotted. The earlier 'medium' meta-analytic effect is described in words because no number for it was checked."
    >
      <div className="flex flex-wrap gap-2">
        {STEPS.map((s, i) => (
          <Pill key={s.year + s.who} active={shown === i + 1} onClick={() => setShown(i + 1)}>
            {s.year}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong>
          {latest.year}, {latest.who}.
        </strong>{" "}
        <span className="text-muted">{latest.kind}.</span> {latest.verdict}
      </p>

      <p className="mt-4 text-sm font-semibold">How many people took part</p>
      <svg
        viewBox={`0 0 ${W} ${30 + visible.length * 30}`}
        className="mt-1 w-full"
        role="img"
        aria-label={`Sample sizes so far: ${visible.map((s) => `${s.year} ${s.nLabel}`).join("; ")}.`}
      >
        {visible.map((s, i) => {
          const y = 10 + i * 30;
          return (
            <g key={s.year + s.who}>
              <text x={180} y={y + 15} textAnchor="end" fontSize="12" fill="currentColor">
                {s.who.split(" ")[0]} {s.year}
              </text>
              {s.n !== null ? (
                <>
                  <rect x={190} y={y + 3} width={Math.max(bx(s.n) - 190, 2)} height={18} rx={3} fill={s.year >= "2016" ? C.a : C.b} />
                  <text x={Math.max(bx(s.n), 192) + 6} y={y + 16} fontSize="12" fill="currentColor">
                    {s.nLabel}
                  </text>
                </>
              ) : (
                <text x={194} y={y + 16} fontSize="12" fill={C.soft}>
                  {s.nLabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Effect size (d) in the large replications</p>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={exploratory} onChange={(e) => setExploratory(e.target.checked)} disabled={shown < 5} />
          Show the 2021 exploratory analysis
        </label>
      </div>
      <svg
        viewBox={`0 0 ${W} ${eH}`}
        className="mt-1 w-full"
        role="img"
        aria-label={rows.length ? `Effect sizes: ${rows.map((r) => `${r.label} d = ${r.d}${r.ci ? `, interval ${r.ci[0]} to ${r.ci[1]}` : ""}`).join("; ")}. Zero means no effect.` : "No effect sizes yet: step forward to 2016."}
      >
        {[-0.1, 0, 0.1, 0.2].map((g) => (
          <g key={g}>
            <line x1={ex(g)} x2={ex(g)} y1={8} y2={eH - 22} stroke={g === 0 ? "currentColor" : C.grid} strokeWidth={g === 0 ? 1.5 : 1} />
            <text x={ex(g)} y={eH - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g === 0 ? "0" : g.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={ex(0)} y={eH - 22 + 0} dy={-4} textAnchor="middle" fontSize="10" fill={C.soft}>
          no effect
        </text>
        {rows.length === 0 && (
          <text x={ex(0.05)} y={34} textAnchor="middle" fontSize="12" fill={C.soft}>
            No effect sizes plotted yet. Step forward to 2016.
          </text>
        )}
        {rows.map((r, i) => {
          const y = 26 + i * 34;
          return (
            <g key={r.label}>
              <text x={180} y={y + 4} textAnchor="end" fontSize="12" fill="currentColor">
                {r.label}
              </text>
              {r.ci && <line x1={ex(r.ci[0])} x2={ex(r.ci[1])} y1={y} y2={y} stroke={C.a} strokeWidth="2.5" />}
              <circle cx={ex(r.d)} cy={y} r={6} fill={r.label.includes("exploratory") ? C.b : C.a} />
              <text x={ex(0.25) + 6} y={y + 4} fontSize="11" fill={C.soft}>
                d = {r.d.toFixed(2)} · {r.note}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
