"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative simulation, not data. 120 people each have a true level of the trait we want.
// The questionnaire picks up some mix of that trait and something else, plus random error,
// and is given twice. Test-retest reliability is the correlation between the two sittings;
// the correlation with the true trait stands in for validity.
const N = 120;

function corr(a: number[], b: number[]) {
  const ma = a.reduce((s, v) => s + v, 0) / a.length;
  const mb = b.reduce((s, v) => s + v, 0) / b.length;
  let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < a.length; i++) {
    sab += (a[i] - ma) * (b[i] - mb);
    saa += (a[i] - ma) ** 2;
    sbb += (b[i] - mb) ** 2;
  }
  return sab / Math.sqrt(saa * sbb);
}

const W = 320;
const PAD = 30;

export function TestRetest() {
  const [noise, setNoise] = useState(0.4);
  const [target, setTarget] = useState<"intended" | "other">("intended");
  const data = useMemo(() => {
    const r = rng(11);
    const w = target === "intended" ? 1 : 0.3;
    const t1: number[] = [], t2: number[] = [], truth: number[] = [];
    for (let i = 0; i < N; i++) {
      const t = gauss(r);
      const o = gauss(r);
      const content = w * t + Math.sqrt(1 - w * w) * o;
      truth.push(t);
      t1.push(content + noise * gauss(r));
      t2.push(content + noise * gauss(r));
    }
    return { t1, t2, truth };
  }, [noise, target]);

  const rel = corr(data.t1, data.t2);
  const val = corr(data.t1, data.truth);
  const lim = 3.5;
  const p = (v: number) => PAD + ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (W - 2 * PAD);

  return (
    <Frame
      title="Try it: give the same questionnaire twice"
      caption="A simulation, not real data. Each dot is one person's score at the first and second sitting. Random error loosens the cloud and lowers test-retest reliability. Switch the questionnaire to one that mostly measures something else: the cloud stays tight, so it is still reliable, but it no longer tracks the trait you wanted."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={target === "intended"} onClick={() => setTarget("intended")}>
          Items measure the intended trait
        </Pill>
        <Pill active={target === "other"} onClick={() => setTarget("other")}>
          Items mostly measure something else
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Random error in each sitting" value={noise} min={0} max={1.5} step={0.05} onChange={setNoise} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_auto]">
        <svg
          viewBox={`0 0 ${W} ${W}`}
          className="mx-auto w-full max-w-xs"
          role="img"
          aria-label={`Scatter of first versus second sitting for ${N} people. Test-retest correlation ${rel.toFixed(2)}; correlation with the true trait ${val.toFixed(2)}.`}
        >
          <rect x={PAD} y={PAD} width={W - 2 * PAD} height={W - 2 * PAD} fill="none" stroke={C.grid} />
          <text x={W / 2} y={W - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
            score at first sitting
          </text>
          <text x={12} y={W / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${W / 2})`}>
            score at second sitting
          </text>
          {data.t1.map((v, i) => (
            <circle key={i} cx={p(v)} cy={W - p(data.t2[i])} r={3} fill={C.a} opacity={0.7} />
          ))}
        </svg>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-muted">Test-retest reliability (r between sittings)</dt>
            <dd className="text-2xl font-semibold tabular-nums">{rel.toFixed(2)}</dd>
          </div>
          <div>
            <dt className="text-muted">Correlation with the trait you wanted</dt>
            <dd className="text-2xl font-semibold tabular-nums" style={{ color: val < 0.5 ? C.bad : undefined }}>
              {val.toFixed(2)}
            </dd>
          </div>
        </dl>
      </div>
    </Frame>
  );
}
