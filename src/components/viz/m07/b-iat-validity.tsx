"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, rng } from "../shared";

// Simulated scatter plots whose sample correlation is set exactly to a published meta-analytic
// average. The dots are invented; only the r values come from the papers.
const N = 160;

function makeCloud(r: number, seed: number): [number, number][] {
  const rand = rng(seed);
  const xs = Array.from({ length: N }, () => gauss(rand));
  const es = Array.from({ length: N }, () => gauss(rand));
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const mx = mean(xs);
  const x0 = xs.map((v) => v - mx);
  const sx = Math.sqrt(x0.reduce((s, v) => s + v * v, 0));
  const xz = x0.map((v) => v / sx);
  const me = mean(es);
  let e0 = es.map((v) => v - me);
  const dot = e0.reduce((s, v, i) => s + v * xz[i], 0);
  e0 = e0.map((v, i) => v - dot * xz[i]);
  const se = Math.sqrt(e0.reduce((s, v) => s + v * v, 0));
  const ez = e0.map((v) => v / se);
  const k = Math.sqrt(N - 1);
  return xz.map((v, i) => [v * k, (r * v + Math.sqrt(1 - r * r) * ez[i]) * k]);
}

type Panel = { who: string; what: string; r: number; note?: string };

const VIEWS: { key: string; label: string; panels: [Panel, Panel]; caption: string }[] = [
  {
    key: "bw",
    label: "Black-White IATs: the two meta-analyses",
    panels: [
      { who: "Greenwald and colleagues 2009", what: "Black-White IAT and behaviour", r: 0.236 },
      { who: "Oswald and colleagues 2013", what: "Black-White IAT and behaviour", r: 0.148, note: "figure as reported by Greenwald, Banaji and Nosek 2015" },
    ],
    caption: "Same kind of test, same kind of question, two different averages. Greenwald, Banaji and Nosek (2015) say most of the gap comes from which correlations each team chose to include.",
  },
  {
    key: "all",
    label: "Greenwald 2009, all topics: IAT against self-report",
    panels: [
      { who: "Greenwald and colleagues 2009", what: "IAT and behaviour, all topics", r: 0.274 },
      { who: "Greenwald and colleagues 2009", what: "Self-report and behaviour, all topics", r: 0.361 },
    ],
    caption: "Across all topics, plain self-report questionnaires predicted behaviour better than the IAT. The same paper found the IAT did better on Black-White behaviour, where self-report was weaker.",
  },
];

const W = 300;
const H = 260;
const PAD = 18;

function Scatter({ p, seed }: { p: Panel; seed: number }) {
  const pts = useMemo(() => makeCloud(p.r, seed), [p.r, seed]);
  const lim = 3.2;
  const sx = (v: number) => PAD + ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (W - 2 * PAD);
  const sy = (v: number) => H - PAD - ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (H - 2 * PAD);
  return (
    <div>
      <p className="text-sm font-semibold">{p.who}</p>
      <p className="text-sm text-muted">{p.what}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 w-full" role="img" aria-label={`Simulated scatter of ${N} people with correlation r = ${p.r.toFixed(3)}, which accounts for ${(p.r * p.r * 100).toFixed(1)}% of the variation in behaviour. ${p.who}, ${p.what}.`}>
        <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} fill="none" stroke={C.grid} />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={sx(x)} cy={sy(y)} r={2.6} fill={C.a} opacity={0.55} />
        ))}
        <line x1={sx(-lim)} y1={sy(-lim * p.r)} x2={sx(lim)} y2={sy(lim * p.r)} stroke={C.b} strokeWidth={2.5} />
        <text x={W / 2} y={H - 3} textAnchor="middle" fontSize="11" fill={C.soft}>
          test score →
        </text>
        <text x={8} y={H / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 8 ${H / 2})`}>
          behaviour →
        </text>
      </svg>
      <p className="text-sm">
        r = <strong className="tabular-nums">{p.r.toFixed(3)}</strong>
        <span className="text-muted"> · accounts for {(p.r * p.r * 100).toFixed(1)}% of the variation</span>
      </p>
      {p.note && <p className="text-xs text-muted">{p.note}</p>}
    </div>
  );
}

export function IatValidityCompare() {
  const [view, setView] = useState("bw");
  const [seed, setSeed] = useState(7);
  const v = VIEWS.find((x) => x.key === view) ?? VIEWS[0];
  return (
    <Frame
      title="What do these correlations look like?"
      caption={
        <>
          {v.caption} Each dot is an invented person: only the correlations come from the papers. &quot;Accounts for&quot; is r squared, the share of differences in behaviour that line up with differences in the score.
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        {VIEWS.map((x) => (
          <Pill key={x.key} active={view === x.key} onClick={() => setView(x.key)}>
            {x.label}
          </Pill>
        ))}
        <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          New random people
        </button>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <Scatter p={v.panels[0]} seed={seed} />
        <Scatter p={v.panels[1]} seed={seed + 100} />
      </div>
    </Frame>
  );
}
