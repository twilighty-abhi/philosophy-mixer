"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Three-circle picture of the correlations among dark triad scores in Paulhus and Williams (2002):
// psychopathy-narcissism .50, psychopathy-Machiavellianism .31, narcissism-Machiavellianism .25
// (245 undergraduates, self-report). Each pair's overlap area is drawn as a share of a circle equal to
// r squared, the variance two scores share. A teaching convention, not a map of people.
const PAPER = { pn: 0.5, pm: 0.31, nm: 0.25 };
const R = 76;
const W = 640;
const H = 300;

function overlapFraction(d: number) {
  if (d >= 2 * R) return 0;
  const a = 2 * R * R * Math.acos(d / (2 * R)) - (d / 2) * Math.sqrt(4 * R * R - d * d);
  return a / (Math.PI * R * R);
}

// Distance between centres that gives an overlap of the target fraction (bisection; overlap falls as d grows).
function distanceFor(frac: number) {
  if (frac <= 0) return 2 * R;
  let lo = 0;
  let hi = 2 * R;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (overlapFraction(mid) > frac) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function layout(pn: number, pm: number, nm: number) {
  const dPN = distanceFor(pn * pn);
  const dPM = distanceFor(pm * pm);
  const dNM = distanceFor(nm * nm);
  const P = { x: 0, y: 0 };
  const N = { x: dPN, y: 0 };
  const mx = (dPM * dPM - dNM * dNM + dPN * dPN) / (2 * dPN);
  const M = { x: mx, y: Math.sqrt(Math.max(0, dPM * dPM - mx * mx)) };
  const cx = (Math.min(P.x, N.x, M.x) + Math.max(P.x, N.x, M.x)) / 2;
  const cy = (Math.min(P.y, N.y, M.y) + Math.max(P.y, N.y, M.y)) / 2;
  const shift = (p: { x: number; y: number }) => ({ x: W / 2 + p.x - cx, y: H / 2 + p.y - cy });
  return { P: shift(P), N: shift(N), M: shift(M) };
}

export function DarkTriadOverlap() {
  const [mode, setMode] = useState<"paper" | "whatif">("paper");
  const [r, setR] = useState(0.3);
  const rs = mode === "paper" ? PAPER : { pn: r, pm: r, nm: r };
  const pos = useMemo(() => layout(rs.pn, rs.pm, rs.nm), [rs.pn, rs.pm, rs.nm]);

  const circles = [
    { key: "P", label: "Psychopathy", at: pos.P, col: C.bad },
    { key: "N", label: "Narcissism", at: pos.N, col: C.a },
    { key: "M", label: "Machiavellianism", at: pos.M, col: C.b },
  ];
  const pairs = [
    { a: pos.P, b: pos.N, r: rs.pn, name: "Psychopathy and narcissism" },
    { a: pos.P, b: pos.M, r: rs.pm, name: "Psychopathy and Machiavellianism" },
    { a: pos.N, b: pos.M, r: rs.nm, name: "Narcissism and Machiavellianism" },
  ];
  const pc = (v: number) => `${Math.round(v * v * 100)}%`;

  return (
    <Frame
      title="How much do the dark triad scores overlap?"
      caption="The first view uses the correlations from Paulhus and Williams (2002): 245 undergraduates answering self-report questionnaires. Each overlap is drawn as r squared, the share of variation two scores have in common. This is a way of picturing correlations between test scores, not a way of sorting people. The what-if view is a model for comparison, not data."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "paper"} onClick={() => setMode("paper")}>
          Paulhus and Williams 2002
        </Pill>
        <Pill active={mode === "whatif"} onClick={() => setMode("whatif")}>
          What if all three correlated equally?
        </Pill>
      </div>
      {mode === "whatif" && (
        <div className="mt-3">
          <Slider label="Correlation for every pair" value={r} min={0} max={0.9} step={0.05} onChange={setR} format={(v) => v.toFixed(2)} />
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Three overlapping circles. ${pairs.map((p) => `${p.name}: r = ${p.r.toFixed(2)}, shared variation about ${pc(p.r)}`).join(". ")}.`}
      >
        {circles.map((c) => (
          <circle key={c.key} cx={c.at.x} cy={c.at.y} r={R} fill={c.col} fillOpacity="0.18" stroke={c.col} strokeWidth="2" />
        ))}
        {pairs.map((p, i) => {
          const mx = (p.a.x + p.b.x) / 2;
          const my = (p.a.y + p.b.y) / 2;
          return (
            <text key={i} x={mx} y={my + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
              r = {p.r.toFixed(2)}
            </text>
          );
        })}
        {circles.map((c) => {
          const dx = c.at.x - W / 2;
          const dy = c.at.y - H / 2;
          const len = Math.hypot(dx, dy) || 1;
          const lx = c.at.x + (dx / len) * (R * 0.55);
          const ly = c.at.y + (dy / len) * (R * 0.55);
          return (
            <text key={c.key} x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fill="currentColor">
              {c.label}
            </text>
          );
        })}
      </svg>
      <ul className="mt-2 space-y-1 text-sm" aria-live="polite">
        {pairs.map((p) => (
          <li key={p.name}>
            {p.name}: r = <strong className="tabular-nums">{p.r.toFixed(2)}</strong>
            <span className="text-muted"> · shared variation about {pc(p.r)}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
