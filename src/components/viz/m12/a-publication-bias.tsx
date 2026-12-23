"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, pct, rng } from "../shared";

const N_STUDIES = 120;
const W = 640;
const H = 280;
const PAD = { l: 48, r: 14, t: 14, b: 40 };
const DMIN = -0.6;
const DMAX = 1.4;

// Simulation: each study has two groups of size n. Its observed effect is the true effect
// plus sampling noise with standard error about sqrt(2/n). A study "succeeds" if its result is
// significant (observed d / SE > 1.96). Successful studies are always published; the others
// only with the chosen probability.
function simulate(trueD: number, seed: number) {
  const rand = rng(seed);
  return Array.from({ length: N_STUDIES }, () => {
    const n = Math.round(10 + Math.pow(rand(), 2) * 290);
    const se = Math.sqrt(2 / n);
    const d = trueD + se * gauss(rand);
    return { n, se, d, sig: d / se > 1.96, coin: rand() };
  });
}

export function PublicationBias() {
  const [trueD, setTrueD] = useState(0.1);
  const [pubNull, setPubNull] = useState(0.15);
  const [showHidden, setShowHidden] = useState(false);
  const [seed, setSeed] = useState(5);
  const studies = useMemo(() => simulate(trueD, seed), [trueD, seed]);
  const published = studies.filter((s) => s.sig || s.coin < pubNull);
  const mean = (xs: { d: number; se: number }[]) => {
    // inverse-variance weighted average, the usual meta-analytic estimate
    const w = xs.map((s) => 1 / (s.se * s.se));
    const sw = w.reduce((a, b) => a + b, 0);
    return sw ? xs.reduce((a, s, i) => a + s.d * w[i], 0) / sw : 0;
  };
  const pubMean = mean(published);
  const allMean = mean(studies);

  const x = (d: number) => PAD.l + ((Math.max(DMIN, Math.min(DMAX, d)) - DMIN) / (DMAX - DMIN)) * (W - PAD.l - PAD.r);
  const SEMAX = 0.45;
  const y = (se: number) => PAD.t + (Math.min(se, SEMAX) / SEMAX) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="How publication bias inflates an average"
      caption="A simulation, not the nudge data. Each dot is an imaginary study; small studies sit low (less precise), large ones high. Significant results always get published, the rest only sometimes. Compare the average of the published studies with the true effect. The 0.45 line marks the headline average from Mertens and colleagues (2022) for reference only."
    >
      <div className="space-y-2">
        <Slider label="True effect (d)" value={trueD} min={0} max={0.6} step={0.05} onChange={setTrueD} format={(v) => v.toFixed(2)} />
        <Slider label="Chance a non-significant study is published" value={pubNull} min={0} max={1} step={0.05} onChange={setPubNull} format={(v) => pct(v)} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={!showHidden} onClick={() => setShowHidden(false)}>
          What readers see (published only)
        </Pill>
        <Pill active={showHidden} onClick={() => setShowHidden(true)}>
          Show the unpublished studies too
        </Pill>
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40">
          New set of studies
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Funnel plot of ${published.length} published out of ${N_STUDIES} simulated studies. True effect ${trueD.toFixed(2)}; average of published studies ${pubMean.toFixed(2)}; average of all studies ${allMean.toFixed(2)}.`}
      >
        {[-0.5, 0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 14} textAnchor="middle" fontSize="10" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          Effect found by the study (d)
        </text>
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>
          larger study ↑ smaller study ↓
        </text>
        <polyline fill="none" stroke={C.soft} strokeDasharray="2 3" points={`${x(1.96 * SEMAX)},${y(SEMAX)} ${x(0)},${y(0)}`} />
        {studies.map((s, i) => {
          const pub = s.sig || s.coin < pubNull;
          if (!pub && !showHidden) return null;
          return <circle key={i} cx={x(s.d)} cy={y(s.se)} r={3.5} fill={pub ? C.a : "none"} stroke={pub ? "none" : C.soft} fillOpacity={0.75} />;
        })}
        <line x1={x(trueD)} x2={x(trueD)} y1={PAD.t} y2={H - PAD.b} stroke={C.good} strokeWidth="2" />
        <line x1={x(pubMean)} x2={x(pubMean)} y1={PAD.t} y2={H - PAD.b} stroke={C.bad} strokeWidth="2" strokeDasharray="6 3" />
        <line x1={x(0.45)} x2={x(0.45)} y1={PAD.t} y2={PAD.t + 16} stroke={C.b} strokeWidth="2" />
        <text x={x(0.45) + 4} y={PAD.t + 12} fontSize="10" fill={C.b}>
          0.45
        </text>
      </svg>
      <div className="mt-1 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          <span style={{ color: C.good }}>True effect:</span> <strong className="tabular-nums">{trueD.toFixed(2)}</strong>
        </p>
        <p>
          <span style={{ color: C.bad }}>Average of published:</span> <strong className="tabular-nums">{pubMean.toFixed(2)}</strong>
          <span className="text-muted"> ({published.length} studies)</span>
        </p>
        <p>
          Average of all {N_STUDIES}: <strong className="tabular-nums">{allMean.toFixed(2)}</strong>
        </p>
      </div>
      <p className="mt-1 text-xs text-muted">Dotted diagonal: to the right of it, a study is significant. Open circles are studies that stayed in the file drawer.</p>
    </Frame>
  );
}
