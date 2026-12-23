"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const SIZES = [1, 2, 3, 4, 5, 6];
const W = 640;
const H = 250;
const PAD = { l: 44, r: 12, t: 14, b: 40 };

// Illustrative model only, with invented loss rates. Each extra person adds a fixed percentage
// loss from poor coordination (in a real group) and a fixed percentage loss of effort (in any
// group where people believe others are working too). The middle series is one person who only
// believes others are performing, as in Latane, Williams and Harkins (1979), so it shows effort
// loss without coordination loss. Making each person's contribution identifiable is modelled as
// removing the effort loss, following the direction reported by Karau and Williams (1993).
export function LoafingModel() {
  const [coord, setCoord] = useState(6);
  const [effort, setEffort] = useState(8);
  const [identifiable, setIdentifiable] = useState(false);
  const eff = identifiable ? 0 : effort;

  const perPerson = (n: number, withCoord: boolean) => {
    const e = Math.max(0, 1 - (eff / 100) * (n - 1));
    const c = withCoord ? Math.max(0, 1 - (coord / 100) * (n - 1)) : 1;
    return e * c;
  };

  const gw = (W - PAD.l - PAD.r) / SIZES.length;
  const bw = Math.min(26, (gw - 16) / 3);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const series = [
    { label: "Working alone (potential)", colour: C.soft, f: () => 1 },
    { label: "Only believes others are working: effort loss only", colour: C.a, f: (n: number) => perPerson(n, false) },
    { label: "Real group: effort and coordination loss", colour: C.b, f: (n: number) => perPerson(n, true) },
  ];
  const six = perPerson(6, true);

  return (
    <Frame
      title="Model: where the missing effort goes in a group"
      caption="An illustrative model with invented loss rates, not data from any study. It shows the logic of Latane, Williams and Harkins (1979): comparing real groups with people who only believe others are working alongside them separates loss of effort from loss of coordination. The 'identifiable' switch follows the direction Karau and Williams (1993) report, not a measured size."
    >
      <div className="space-y-2">
        <Slider label="Coordination loss per extra person" value={coord} min={0} max={15} step={1} onChange={setCoord} format={(v) => `${v}%`} />
        <Slider label="Effort loss per extra person" value={effort} min={0} max={15} step={1} onChange={setEffort} format={(v) => `${v}%`} />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Individual contributions:</span>
          <Pill active={!identifiable} onClick={() => setIdentifiable(false)}>
            Pooled, anonymous
          </Pill>
          <Pill active={identifiable} onClick={() => setIdentifiable(true)}>
            Identifiable
          </Pill>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        {series.map((s) => (
          <span key={s.label} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: s.colour }} />
            {s.label}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Model output per person by group size. In a real group of 6, each person produces ${Math.round(six * 100)}% of what they would alone.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        {SIZES.map((n, gi) => {
          const cx = PAD.l + gw * gi + gw / 2;
          const x0 = cx - (bw * series.length) / 2;
          return (
            <g key={n}>
              {series.map((s, i) => {
                const v = s.f(n);
                return <rect key={s.label} x={x0 + i * bw + 2} y={y(v)} width={bw - 4} height={H - PAD.b - y(v)} rx="2" fill={s.colour} />;
              })}
              <text x={cx} y={H - PAD.b + 16} textAnchor="middle" fontSize="12" fill="currentColor">
                {n === 1 ? "alone" : `${n} people`}
              </text>
            </g>
          );
        })}
        <text x={(W + PAD.l) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          output per person, as a share of what that person produces alone
        </text>
      </svg>
      <p className="mt-2 text-sm">
        In this model, each person in a real group of six produces <strong className="tabular-nums">{Math.round(six * 100)}%</strong> of their solo output.{" "}
        {identifiable ? "With contributions identifiable, only the coordination loss is left." : "Switch to identifiable contributions and watch the effort loss disappear."}
      </p>
    </Frame>
  );
}
