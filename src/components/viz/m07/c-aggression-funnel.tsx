"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const K = 100;
const W = 640;
const H = 300;
const PAD = { l: 48, r: 16, t: 14, b: 40 };
const XMIN = -0.4;
const XMAX = 0.6;
const NMAX = 420;

type Study = { n: number; r: number; published: boolean };

// Illustrative simulation, not data. Each study estimates a small true correlation with
// noise that shrinks as the sample grows (Fisher z, standard error 1 / sqrt(n - 3)).
// A study that finds a significant positive result is always published; one that does
// not is published only sometimes, set by the "bias" slider.
function runStudies(trueR: number, bias: number): Study[] {
  const rand = rng(23);
  const zTrue = Math.atanh(trueR);
  const out: Study[] = [];
  for (let i = 0; i < K; i++) {
    const n = Math.round(20 + Math.pow(rand(), 2) * 380);
    const se = 1 / Math.sqrt(n - 3);
    const z = zTrue + gauss(rand) * se;
    const sig = z / se > 1.96;
    const lottery = rand();
    const published = sig || lottery > bias;
    out.push({ n, r: Math.tanh(z), published });
  }
  return out;
}

function pooled(studies: Study[]) {
  let num = 0;
  let den = 0;
  for (const s of studies) {
    num += (s.n - 3) * Math.atanh(s.r);
    den += s.n - 3;
  }
  return den ? Math.tanh(num / den) : 0;
}

export function AggressionFunnelPlot() {
  const [trueR, setTrueR] = useState(0.05);
  const [bias, setBias] = useState(0.9);
  const [show, setShow] = useState<"published" | "all">("published");
  const studies = useMemo(() => runStudies(trueR, bias), [trueR, bias]);
  const pub = studies.filter((s) => s.published);
  const estPub = pooled(pub);
  const estAll = pooled(studies);
  const visible = show === "all" ? studies : pub;

  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (n: number) => PAD.t + (1 - n / NMAX) * (H - PAD.t - PAD.b);
  const fmt = (v: number) => (v < 0 ? "-" : "") + Math.abs(v).toFixed(2).replace(/^0/, "");

  return (
    <Frame
      title="Try it: how missing studies inflate a meta-analysis"
      caption="A simulation, not real data. Each dot is an imaginary study. Small studies scatter widely by chance; if the studies that find nothing tend to stay in the drawer, the published average drifts above the true value. Hilgard and colleagues used several statistical methods for detecting this kind of bias when they re-analysed the violent game data."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={show === "published"} onClick={() => setShow("published")}>
          Published studies only
        </Pill>
        <Pill active={show === "all"} onClick={() => setShow("all")}>
          Every study that was run
        </Pill>
      </div>
      <div className="mt-3 grid gap-2">
        <Slider label="True correlation" value={trueR} min={0} max={0.3} step={0.01} onChange={setTrueR} format={(v) => v.toFixed(2)} />
        <Slider label="Chance a study without a significant result stays unpublished" value={bias} min={0} max={1} step={0.05} onChange={setBias} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Funnel plot of ${visible.length} simulated studies. True correlation ${fmt(trueR)}. Average of published studies ${fmt(estPub)}; average of all ${K} studies ${fmt(estAll)}.`}
      >
        {[-0.4, -0.2, 0, 0.2, 0.4, 0.6].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {fmt(g)}
            </text>
          </g>
        ))}
        {[100, 200, 300, 400].map((n) => (
          <text key={n} x={PAD.l - 8} y={y(n) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
            {n}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          correlation found by the study
        </text>
        <text x={12} y={PAD.t + 4} fontSize="11" fill={C.soft}>
          people
        </text>
        {visible.map((s, i) => (
          <circle
            key={i}
            cx={x(Math.max(XMIN, Math.min(XMAX, s.r)))}
            cy={y(s.n)}
            r={4}
            fill={s.published ? C.a : "none"}
            stroke={C.a}
            strokeWidth="1.5"
            opacity={0.8}
          />
        ))}
        <line x1={x(trueR)} x2={x(trueR)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={x(estPub)} x2={x(estPub)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeWidth="2.5" />
      </svg>
      <div className="mt-2 grid gap-1 text-sm">
        <p>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.b }} />
          Average of the {pub.length} published studies: <strong className="tabular-nums">{fmt(estPub)}</strong>
        </p>
        <p>
          <span className="mr-1 inline-block h-0 w-4 border-t-2 border-dashed border-current align-middle" /> True value: <strong className="tabular-nums">{fmt(trueR)}</strong>
          <span className="text-muted"> · average of all {K} studies run: {fmt(estAll)}</span>
        </p>
        {show === "all" && <p className="text-muted">Hollow dots are studies that were run but never published.</p>}
      </div>
    </Frame>
  );
}
