"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Estimates from lesson brief w6-l3. The Anderson figure is a range from his own summary
// (APA Monitor, secondary); Ferguson's is from the 2015 abstract. Hilgard and colleagues give
// no single figure in the brief, so it is shown as a label, not a point.
const EST = [
  { key: "anderson", label: "Anderson et al. 2010", lo: 0.17, hi: 0.2 },
  { key: "ferguson", label: "Ferguson 2015", lo: 0.06, hi: 0.06 },
];

const W = 640;
const EH = 170;
const SW = 300;
const SH = 300;
const N = 300;

function people(r: number) {
  const rand = rng(11);
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const a = gauss(rand);
    const b = gauss(rand);
    pts.push([a, r * a + Math.sqrt(1 - r * r) * b]);
  }
  return pts;
}

export function AggressionEffectEstimates() {
  const [r, setR] = useState(0.2);
  const pts = useMemo(() => people(r), [r]);
  const ex = (v: number) => 40 + (v / 0.5) * (W - 80);
  const sx = (v: number) => SW / 2 + v * 42;
  const sy = (v: number) => SH / 2 - v * 42;
  const presets: { label: string; v: number }[] = [
    { label: "r = .20", v: 0.2 },
    { label: "r = .17", v: 0.17 },
    { label: "r = .06", v: 0.06 },
    { label: "r = 0", v: 0 },
    { label: "r = .50, for contrast", v: 0.5 },
  ];

  return (
    <Frame
      title="How big is the violent video game effect, and what would that look like?"
      caption="Top: published estimates, as given in this lesson. They come from different sets of studies and are not exactly like for like. Bottom: 300 simulated people, not real data, drawn so that game playing and aggression correlate at the value you choose."
    >
      <svg viewBox={`0 0 ${W} ${EH}`} className="w-full" role="img" aria-label="Estimates on a correlation scale from 0 to .5: Anderson et al. 2010 about .17 to .20; Ferguson 2015 .06; Hilgard and colleagues 2017 found the experimental effect on aggressive behaviour very small after adjusting for publication bias, with no single figure given here.">
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((g) => (
          <g key={g}>
            <line x1={ex(g)} x2={ex(g)} y1={10} y2={EH - 30} stroke={C.grid} />
            <text x={ex(g)} y={EH - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g === 0 ? "0" : g.toFixed(1).replace("0.", ".")}
            </text>
          </g>
        ))}
        <text x={W - 40} y={EH - 1} textAnchor="end" fontSize="11" fill={C.soft}>
          correlation (r)
        </text>
        {EST.map((e, i) => {
          const yy = 28 + i * 34;
          return (
            <g key={e.key}>
              {e.hi > e.lo ? (
                <rect x={ex(e.lo)} y={yy - 6} width={ex(e.hi) - ex(e.lo)} height={12} rx={6} fill={C.b} />
              ) : (
                <circle cx={ex(e.lo)} cy={yy} r={6} fill={C.a} />
              )}
              <text x={ex(e.hi) + 12} y={yy + 4} fontSize="12" fill="currentColor">
                {e.label}: {e.hi > e.lo ? "about .17 to .20" : "r = .06"}
              </text>
            </g>
          );
        })}
        <text x={ex(0) + 6} y={28 + 2 * 34 - 4} fontSize="12" fill="currentColor">
          Hilgard et al. 2017: after adjusting for publication bias, the experimental
        </text>
        <text x={ex(0) + 6} y={28 + 2 * 34 + 12} fontSize="12" fill="currentColor">
          effect on aggressive behaviour was &quot;very small&quot; (no single figure given here)
        </text>
      </svg>
      <div className="mt-4 flex flex-wrap gap-2">
        {presets.map((p) => (
          <Pill key={p.label} active={Math.abs(r - p.v) < 1e-9} onClick={() => setR(p.v)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2">
        <Slider label="Correlation to simulate" value={r} min={0} max={0.8} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <svg
          viewBox={`0 0 ${SW} ${SH}`}
          className="w-full max-w-xs"
          role="img"
          aria-label={`Scatter of ${N} simulated people with a correlation of ${r.toFixed(2)} between game playing and aggression. That correlation accounts for ${(r * r * 100).toFixed(1)}% of the differences in aggression.`}
        >
          <line x1={10} x2={SW - 10} y1={SH / 2} y2={SH / 2} stroke={C.grid} />
          <line x1={SW / 2} x2={SW / 2} y1={10} y2={SH - 10} stroke={C.grid} />
          {pts.map(([a, b], i) => (
            <circle key={i} cx={sx(a)} cy={sy(b)} r={2.6} fill={C.a} opacity={0.55} />
          ))}
          <line x1={sx(-3.2)} y1={sy(-3.2 * r)} x2={sx(3.2)} y2={sy(3.2 * r)} stroke={C.b} strokeWidth="2.5" />
          <text x={SW - 12} y={SH / 2 - 6} textAnchor="end" fontSize="11" fill={C.soft}>
            more gaming
          </text>
          <text x={SW / 2 + 6} y={20} fontSize="11" fill={C.soft}>
            more aggression
          </text>
        </svg>
        <div className="min-w-48 flex-1 text-sm">
          <p>
            Correlation: <strong className="tabular-nums">{r.toFixed(2)}</strong>
          </p>
          <p className="mt-1">
            Share of the differences in aggression it accounts for (r squared): <strong className="tabular-nums">{(r * r * 100).toFixed(1)}%</strong>
          </p>
          <p className="mt-2 text-muted">A correlation also says nothing on its own about which way the influence runs.</p>
        </div>
      </div>
    </Frame>
  );
}
