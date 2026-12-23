"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 50, r: 16, t: 14, b: 40 };
const DMIN = -0.6;
const DMAX = 1.4;
const COUNT = 160;

// Illustrative model, not data. Each simulated study has a sample size per group
// between 10 and 400. Its observed effect is the true effect plus sampling noise with
// standard error sqrt(2 / n). A study is "significant" if its effect is more than
// 1.96 standard errors above zero. With the filter on, only significant studies and
// a small share (10%) of the rest get published.
function simulate(trueD: number, seed: number) {
  const rand = rng(seed);
  return Array.from({ length: COUNT }, () => {
    const n = Math.round(10 * Math.pow(40, rand()));
    const se = Math.sqrt(2 / n);
    const d = trueD + se * gauss(rand);
    const sig = d / se > 1.96;
    const lucky = rand() < 0.1;
    return { n, se, d, sig, lucky };
  });
}

export function NudgePublicationFunnel() {
  const [trueD, setTrueD] = useState(0.1);
  const [filter, setFilter] = useState(true);
  const [seed, setSeed] = useState(5);
  const studies = useMemo(() => simulate(trueD, seed), [trueD, seed]);
  const published = studies.filter((s) => !filter || s.sig || s.lucky);
  const mean = (arr: typeof studies) => arr.reduce((a, s) => a + s.d / (s.se * s.se), 0) / arr.reduce((a, s) => a + 1 / (s.se * s.se), 0);
  const simple = (arr: typeof studies) => arr.reduce((a, s) => a + s.d, 0) / arr.length;
  const pubMean = simple(published);
  const allMean = mean(studies);

  const x = (d: number) => PAD.l + ((Math.max(DMIN, Math.min(DMAX, d)) - DMIN) / (DMAX - DMIN)) * (W - PAD.l - PAD.r);
  const maxSe = Math.sqrt(2 / 10);
  const y = (se: number) => PAD.t + (se / maxSe) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Try it: how publication bias inflates an average"
      caption="An illustrative model, not the real nudge literature. Each dot is a simulated study. Big studies sit near the top and scatter little; small studies sit lower and scatter widely. When only significant results tend to be published, the small studies that got lucky survive, and the published average drifts above the truth."
    >
      <div className="space-y-2">
        <Slider label="True effect (d)" value={trueD} min={0} max={0.6} step={0.05} onChange={setTrueD} format={(v) => v.toFixed(2)} />
        <div className="flex flex-wrap gap-2">
          <Pill active={filter} onClick={() => setFilter(true)}>
            Journals favour significant results
          </Pill>
          <Pill active={!filter} onClick={() => setFilter(false)}>
            Everything gets published
          </Pill>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Funnel plot of ${COUNT} simulated studies with a true effect of ${trueD.toFixed(2)}. ${published.length} are published, with a simple average of ${pubMean.toFixed(2)}.`}
      >
        {[-0.5, 0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 0 ? C.soft : C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          observed effect (d)
        </text>
        <text x={14} y={PAD.t + 8} fontSize="11" fill={C.soft}>
          big
        </text>
        <text x={14} y={H - PAD.b} fontSize="11" fill={C.soft}>
          small
        </text>
        {/* significance boundary: d = 1.96 * se */}
        <polyline
          fill="none"
          stroke={C.soft}
          strokeDasharray="3 3"
          points={Array.from({ length: 21 }, (_, i) => {
            const se = Math.sqrt(2 / 400) + (i / 20) * (maxSe - Math.sqrt(2 / 400));
            return `${x(1.96 * se)},${y(se)}`;
          }).join(" ")}
        />
        {studies.map((s, i) => {
          const pub = !filter || s.sig || s.lucky;
          return <circle key={i} cx={x(s.d)} cy={y(s.se)} r="3.5" fill={pub ? C.a : "none"} stroke={pub ? "none" : C.soft} opacity={pub ? 0.85 : 0.5} />;
        })}
        <line x1={x(trueD)} x2={x(trueD)} y1={PAD.t} y2={H - PAD.b} stroke={C.good} strokeWidth="2.5" />
        <line x1={x(pubMean)} x2={x(pubMean)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeWidth="2.5" strokeDasharray="6 3" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          <span style={{ color: C.good }}>True effect {trueD.toFixed(2)}</span> ·{" "}
          <span style={{ color: C.b }}>
            published average {pubMean.toFixed(2)} ({published.length} of {COUNT} studies)
          </span>
          <span className="text-muted"> · all studies, weighted: {allMean.toFixed(2)}</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          New set of studies
        </button>
      </div>
      <p className="mt-1 text-xs text-muted">Filled dots are published; hollow dots stay in the file drawer. The dashed curve marks where results become significant.</p>
    </Frame>
  );
}
