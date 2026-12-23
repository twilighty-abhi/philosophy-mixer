"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model, not real data. 100 made-up people, each with a distress score and an
// impairment score from 0 to 10. The two scores are related but not identical, as in real life.
// The learner chooses a rule and a cut-off and sees who counts as a "case".

type Rule = "distress" | "impairment" | "both" | "either";

const RULES: Record<Rule, string> = {
  distress: "Distress only",
  impairment: "Impairment only",
  both: "Both needed",
  either: "Either one",
};

const W = 640;
const H = 320;
const PAD = { l: 44, r: 14, t: 12, b: 40 };
const clamp = (v: number) => Math.max(0.1, Math.min(9.9, v));

function makePeople() {
  const r = rng(9);
  return Array.from({ length: 100 }, () => {
    const shared = gauss(r);
    const distress = clamp(4.3 + 1.7 * (0.75 * shared + 0.66 * gauss(r)));
    const impairment = clamp(4 + 1.7 * (0.75 * shared + 0.66 * gauss(r)));
    return { distress, impairment };
  });
}

function isCase(p: { distress: number; impairment: number }, rule: Rule, cut: number) {
  const d = p.distress >= cut;
  const i = p.impairment >= cut;
  if (rule === "distress") return d;
  if (rule === "impairment") return i;
  if (rule === "both") return d && i;
  return d || i;
}

const PEOPLE = makePeople();

export function DisorderThreshold() {
  const people = PEOPLE;
  const [rule, setRule] = useState<Rule>("both");
  const [cut, setCut] = useState(6.5);

  const x = (v: number) => PAD.l + (v / 10) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 10) * (H - PAD.t - PAD.b);

  const cases = people.filter((p) => isCase(p, rule, cut)).length;
  const looser = people.filter((p) => isCase(p, rule, cut - 1)).length;
  const borderline = people.filter((p) => isCase(p, rule, cut - 0.5) !== isCase(p, rule, cut + 0.5)).length;

  // Shaded "case" region for the chosen rule.
  const xc = x(cut);
  const yc = y(cut);
  const regions: { x: number; y: number; w: number; h: number }[] = [];
  if (rule === "distress" || rule === "either") regions.push({ x: xc, y: PAD.t, w: W - PAD.r - xc, h: H - PAD.b - PAD.t });
  if (rule === "impairment" || rule === "either") regions.push({ x: PAD.l, y: PAD.t, w: W - PAD.r - PAD.l, h: yc - PAD.t });
  if (rule === "both") regions.push({ x: xc, y: PAD.t, w: W - PAD.r - xc, h: yc - PAD.t });

  return (
    <Frame
      title="Try it: where would you draw the line?"
      caption="An illustrative model with 100 made-up people, not real data. Real diagnosis uses many symptoms and clinical judgement, not two scores. The point is that the count of 'cases' depends on the rule and the cut-off someone chooses, and that many people sit close to any line."
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Count someone as a case when:</span>
        {(Object.keys(RULES) as Rule[]).map((k) => (
          <Pill key={k} active={rule === k} onClick={() => setRule(k)}>
            {RULES[k]}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Cut-off score (0 to 10)" value={cut} min={3} max={9} step={0.5} onChange={setCut} format={(v) => v.toFixed(1)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Scatter of 100 made-up people by distress and impairment. Rule: ${RULES[rule]}, cut-off ${cut.toFixed(1)}. ${cases} of 100 count as cases.`}
      >
        {regions.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={Math.max(0, r.w)} height={Math.max(0, r.h)} fill={C.bad} opacity={0.08} />
        ))}
        {[0, 2, 4, 6, 8, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="12" fill={C.soft}>
          Distress (how much the person suffers)
        </text>
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>
          Impairment (how much daily life is disrupted)
        </text>
        {(rule === "distress" || rule === "either" || rule === "both") && (
          <line x1={xc} x2={xc} y1={PAD.t}y2={rule === "both" ? yc : H - PAD.b} stroke={C.bad} strokeDasharray="5 4" strokeWidth="1.5" />
        )}
        {(rule === "impairment" || rule === "either" || rule === "both") && (
          <line x1={rule === "both" ? xc : PAD.l} x2={W - PAD.r} y1={yc} y2={yc} stroke={C.bad} strokeDasharray="5 4" strokeWidth="1.5" />
        )}
        {people.map((p, i) => {
          const c = isCase(p, rule, cut);
          return <circle key={i} cx={x(p.distress)} cy={y(p.impairment)} r={c ? 5.5 : 4.5} fill={c ? C.bad : "none"} stroke={c ? C.bad : C.soft} strokeWidth="1.3" />;
        })}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          Counted as cases: <strong className="tabular-nums">{cases} of 100</strong>
        </p>
        <p>
          Lower the cut-off by 1 point: <strong className="tabular-nums">{looser} of 100</strong>
        </p>
        <p>
          Within half a point of the line: <strong className="tabular-nums">{borderline}</strong>
        </p>
      </div>
    </Frame>
  );
}
