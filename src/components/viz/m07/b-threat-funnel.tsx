"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// Simulated literature: many studies of one true effect, with sample sizes from small to large.
// A publication filter keeps every significant result but only some non-significant ones.
// Not stereotype threat data: the shape is illustrative.
const K = 220;

function simulate(trueD: number, keepNull: number, seed: number) {
  const rand = rng(seed);
  const studies: { d: number; se: number; published: boolean }[] = [];
  for (let i = 0; i < K; i++) {
    const n = Math.round(Math.exp(Math.log(10) + rand() * (Math.log(200) - Math.log(10))));
    const se = Math.sqrt(2 / n + (trueD * trueD) / (4 * n));
    const d = trueD + gauss(rand) * se;
    const significant = d / se > 1.96;
    studies.push({ d, se, published: significant || rand() < keepNull });
  }
  const wmean = (xs: typeof studies) => {
    let sw = 0;
    let s = 0;
    for (const st of xs) {
      const w = 1 / (st.se * st.se);
      sw += w;
      s += w * st.d;
    }
    return sw ? s / sw : 0;
  };
  const pub = studies.filter((s) => s.published);
  const small = pub.filter((s) => s.se > 0.25);
  return { studies, all: wmean(studies), pub: wmean(pub), nPub: pub.length, smallMean: small.length ? small.reduce((a, s) => a + s.d, 0) / small.length : 0 };
}

const W = 640;
const H = 280;
const PAD = { l: 50, r: 14, t: 14, b: 40 };
const XMIN = -0.8;
const XMAX = 1.4;
const SEMAX = 0.47;

export function StereotypeThreatFunnel() {
  const [trueD, setTrueD] = useState(0.1);
  const [keep, setKeep] = useState(0.2);
  const [seed, setSeed] = useState(11);
  const sim = useMemo(() => simulate(trueD, keep, seed), [trueD, keep, seed]);
  const x = (v: number) => PAD.l + ((Math.max(XMIN, Math.min(XMAX, v)) - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (se: number) => PAD.t + (Math.min(se, SEMAX) / SEMAX) * (H - PAD.t - PAD.b);
  return (
    <Frame
      title="Try it: how a publication filter inflates an effect"
      caption="A simulation, not the stereotype threat studies themselves. Each dot is an invented study of the same true effect. Big studies (top) land close to the truth; small studies (bottom) scatter widely. If only some non-significant results get published, the hollow dots vanish from the record and the published average drifts upward."
    >
      <div className="grid gap-2">
        <Slider label="True effect (d)" value={trueD} min={0} max={0.5} step={0.01} onChange={setTrueD} format={(v) => v.toFixed(2)} />
        <Slider
          label="Non-significant results published"
          value={keep}
          min={0}
          max={1}
          step={0.05}
          onChange={setKeep}
          format={(v) => `${Math.round(v * 100)}%`}
        />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Funnel plot of ${K} simulated studies with a true effect of ${trueD.toFixed(2)}. ${sim.nPub} are published. The average of all studies is ${sim.all.toFixed(2)}; the average of published studies is ${sim.pub.toFixed(2)}.`}
      >
        {[0, 0.1, 0.2, 0.3, 0.4].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {[-0.5, 0, 0.5, 1].map((g) => (
          <text key={g} x={x(g)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          effect found in the study (d) →
        </text>
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>
          standard error (big studies at top)
        </text>
        {sim.studies.map((s, i) =>
          s.published ? (
            <circle key={i} cx={x(s.d)} cy={y(s.se)} r={3.2} fill={C.a} opacity={0.75} />
          ) : (
            <circle key={i} cx={x(s.d)} cy={y(s.se)} r={3.2} fill="none" stroke={C.soft} opacity={0.6} />
          ),
        )}
        <line x1={x(trueD)} x2={x(trueD)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeWidth={1.5} />
        <line x1={x(sim.pub)} x2={x(sim.pub)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeWidth={2.5} strokeDasharray="6 4" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          True effect <strong className="tabular-nums">{trueD.toFixed(2)}</strong>
          <span className="text-muted"> (solid line)</span> · published average{" "}
          <strong className="tabular-nums" style={{ color: C.b }}>
            {sim.pub.toFixed(2)}
          </strong>
          <span className="text-muted"> (dashed) · small published studies average {sim.smallMean.toFixed(2)}</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          New literature
        </button>
      </div>
    </Frame>
  );
}
