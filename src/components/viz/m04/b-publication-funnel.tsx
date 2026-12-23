"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const K = 240;
const W = 640;
const H = 300;
const PAD = { l: 48, r: 14, t: 14, b: 40 };
const XMIN = -0.8;
const XMAX = 1.4;

// Illustrative model, not data. Each study has a random size; its observed effect is the true
// effect plus sampling noise (bigger in small studies). Significant positive results are always
// published; the rest are published only some of the time.
function simulate(trueD: number, publishNull: number, seed: number) {
  const rand = rng(seed);
  const studies = [];
  for (let i = 0; i < K; i++) {
    const n = Math.round(Math.exp(Math.log(15) + rand() * (Math.log(400) - Math.log(15))));
    const se = Math.sqrt(2 / n);
    const d = trueD + se * gauss(rand);
    const significant = d / se > 1.96;
    const published = significant || rand() < publishNull;
    studies.push({ n, se, d, significant, published });
  }
  return studies;
}

function weightedMean(xs: { d: number; se: number }[]) {
  let sw = 0;
  let s = 0;
  for (const x of xs) {
    const w = 1 / (x.se * x.se);
    sw += w;
    s += w * x.d;
  }
  return sw ? s / sw : 0;
}

export function PublicationFunnel({ title = "Try it: how publication bias inflates an average" }: { title?: string }) {
  const [trueD, setTrueD] = useState(0.05);
  const [pubNull, setPubNull] = useState(0.1);
  const [seed, setSeed] = useState(3);
  const [showHidden, setShowHidden] = useState(true);

  const studies = useMemo(() => simulate(trueD, pubNull, seed), [trueD, pubNull, seed]);
  const pub = studies.filter((s) => s.published);
  const all = weightedMean(studies);
  const published = weightedMean(pub);
  const simple = pub.reduce((a, s) => a + s.d, 0) / Math.max(1, pub.length);

  const maxPrec = Math.sqrt(400 / 2) * 1.05;
  const x = (d: number) => PAD.l + ((Math.max(XMIN, Math.min(XMAX, d)) - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (prec: number) => PAD.t + (1 - prec / maxPrec) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title={title}
      caption="A simulation, not real data. Each dot is one study: further right means a bigger effect, higher up means a larger, more precise study. Small studies scatter widely by chance. If mostly the significant ones get published, the published average lands well above the truth."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={showHidden} onClick={() => setShowHidden((v) => !v)}>
          {showHidden ? "Hide unpublished studies" : "Show unpublished studies"}
        </Pill>
        <Pill onClick={() => setSeed((s) => s + 1)}>Run a new set of studies</Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="True effect (d)" value={trueD} min={0} max={0.6} step={0.01} onChange={setTrueD} format={(v) => v.toFixed(2)} />
        <Slider label="Non-significant studies that get published" value={pubNull} min={0} max={1} step={0.05} onChange={setPubNull} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Funnel plot of ${K} simulated studies with a true effect of ${trueD.toFixed(2)}. ${pub.length} are published. The average of all studies is ${all.toFixed(2)}; the average of published studies is ${published.toFixed(2)}.`}
      >
        {[-0.5, 0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 0 ? C.soft : C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          effect found in each study (d)
        </text>
        <text x={14} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(H - PAD.b + PAD.t) / 2})`}>
          study precision
        </text>
        {/* Boundary of significance: d = 1.96 * se, i.e. precision = 1.96 / d */}
        <polyline
          fill="none"
          stroke={C.bad}
          strokeDasharray="4 4"
          points={Array.from({ length: 60 }, (_, i) => {
            const prec = 2 + (i / 59) * (maxPrec - 2);
            return `${x(1.96 / prec)},${y(prec)}`;
          }).join(" ")}
        />
        {studies.map((s, i) =>
          s.published ? (
            <circle key={i} cx={x(s.d)} cy={y(1 / s.se)} r="3.5" fill={s.significant ? C.a : C.b} />
          ) : showHidden ? (
            <circle key={i} cx={x(s.d)} cy={y(1 / s.se)} r="3.5" fill="none" stroke={C.soft} opacity="0.6" />
          ) : null,
        )}
        <line x1={x(trueD)} x2={x(trueD)} y1={PAD.t} y2={H - PAD.b} stroke={C.good} strokeWidth="2" />
        <line x1={x(published)} x2={x(published)} y1={PAD.t} y2={H - PAD.b} stroke={C.a} strokeWidth="2" strokeDasharray="6 3" />
      </svg>
      <ul className="mt-2 flex flex-wrap gap-4 text-sm">
        <li className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: C.a }} /> Published, significant
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: C.b }} /> Published, not significant
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full border" style={{ borderColor: C.soft }} /> Never published
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-5" style={{ background: C.good }} /> True effect
        </li>
        <li className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-5" style={{ background: C.a }} /> Average of published studies
        </li>
      </ul>
      <p className="mt-2 text-sm">
        True effect <strong className="tabular-nums">{trueD.toFixed(2)}</strong>. Average of all {K} studies{" "}
        <strong className="tabular-nums">{all.toFixed(2)}</strong>. Average of the <span className="tabular-nums">{pub.length}</span> published studies{" "}
        <strong className="tabular-nums">{published.toFixed(2)}</strong> (weighted by precision; a plain average gives{" "}
        <span className="tabular-nums">{simple.toFixed(2)}</span>). Studies to the right of the red line are significant.
      </p>
    </Frame>
  );
}
