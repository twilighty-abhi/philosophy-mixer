"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model. Each dot is one case judged by k independent judges whose verdicts are averaged.
// Every judge shares the same bias (a fixed offset) and adds independent noise. Averaging shrinks the
// noise by the square root of k; the shared bias is untouched.

const CASES = 40;
const MAX_JUDGES = 25;
const S = 300;
const R = 130;

const PRESETS = [
  { key: "bias", label: "A: biased, tight", bias: 1.2, noise: 0.25 },
  { key: "noise", label: "B: unbiased, noisy", bias: 0, noise: 1 },
  { key: "both", label: "C: biased and noisy", bias: 1.2, noise: 1 },
  { key: "neither", label: "D: neither", bias: 0, noise: 0.25 },
];

export function NoiseTarget() {
  const [bias, setBias] = useState(0);
  const [noise, setNoise] = useState(1);
  const [judges, setJudges] = useState(1);

  // Fixed random draws so that moving a slider changes the picture smoothly rather than reshuffling it.
  const draws = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: CASES }, () => Array.from({ length: MAX_JUDGES }, () => [gauss(r), gauss(r)] as [number, number]));
  }, []);

  const unit = R / 2.5;
  const angle = -Math.PI / 4;
  const bx = bias * Math.cos(angle);
  const by = bias * Math.sin(angle);

  const points = draws.map((d) => {
    let sx = 0;
    let sy = 0;
    for (let j = 0; j < judges; j++) {
      sx += d[j][0];
      sy += d[j][1];
    }
    return [bx + (noise * sx) / judges, by + (noise * sy) / judges] as [number, number];
  });

  const mse = points.reduce((s, [x, y]) => s + x * x + y * y, 0) / CASES;
  const biasSq = bias * bias;
  const noiseSq = Math.max(0, mse - biasSq);
  const preset = PRESETS.find((p) => p.bias === bias && p.noise === noise)?.key;
  const toPx = (v: number) => S / 2 + v * unit;

  return (
    <Frame
      title="Bias and noise on a target"
      caption="A model, not data. The centre of the target is the right answer. Bias moves every shot the same way; noise scatters them. Averaging more independent judges pulls the dots together, but it cannot move them back to the centre."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.key}
            active={preset === p.key}
            onClick={() => {
              setBias(p.bias);
              setNoise(p.noise);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        <Slider label="Bias (shared offset)" value={bias} min={0} max={2} step={0.05} onChange={setBias} format={(v) => v.toFixed(2)} />
        <Slider label="Noise (scatter)" value={noise} min={0} max={2} step={0.05} onChange={setNoise} format={(v) => v.toFixed(2)} />
        <Slider label="Judges averaged per case" value={judges} min={1} max={MAX_JUDGES} step={1} onChange={setJudges} />
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,20rem)_1fr] sm:items-center">
        <svg
          viewBox={`0 0 ${S} ${S}`}
          className="w-full"
          role="img"
          aria-label={`Target with ${CASES} judgments, each the average of ${judges} judge${judges > 1 ? "s" : ""}. Bias ${bias.toFixed(2)}, noise ${noise.toFixed(2)}. Mean squared error ${mse.toFixed(2)}.`}
        >
          {[1, 0.75, 0.5, 0.25].map((f, i) => (
            <circle key={f} cx={S / 2} cy={S / 2} r={R * f} fill={i % 2 ? "transparent" : C.grid} stroke={C.soft} strokeOpacity={0.4} />
          ))}
          <circle cx={S / 2} cy={S / 2} r={4} fill={C.bad} />
          {points.map(([x, y], i) => (
            <circle key={i} cx={toPx(x)} cy={toPx(y)} r={4.5} fill={C.a} fillOpacity={0.75} stroke="white" strokeWidth={0.8} />
          ))}
          {bias > 0 && <line x1={S / 2} y1={S / 2} x2={toPx(bx)} y2={toPx(by)} stroke={C.b} strokeWidth={2} strokeDasharray="4 3" />}
        </svg>
        <div className="space-y-3 text-sm" aria-live="polite">
          <p>
            Average squared miss: <strong className="tabular-nums">{mse.toFixed(2)}</strong>
          </p>
          <div>
            <svg viewBox="0 0 300 26" className="w-full" aria-hidden="true">
              <rect x={0} y={4} width={300} height={18} rx={4} fill={C.grid} />
              <rect x={0} y={4} width={mse > 0 ? (300 * biasSq) / mse : 0} height={18} rx={4} fill={C.b} />
              <rect x={mse > 0 ? (300 * biasSq) / mse : 0} y={4} width={mse > 0 ? (300 * Math.min(noiseSq, mse)) / mse : 0} height={18} fill={C.a} />
            </svg>
            <p className="mt-1 flex flex-wrap gap-4 text-muted">
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> from bias: {biasSq.toFixed(2)}
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> from noise: {noiseSq.toFixed(2)}
              </span>
            </p>
          </div>
          <p className="text-muted">
            Total error = bias squared + noise squared. Raise the number of judges: the noise part shrinks towards zero, and whatever bias there is stays.
          </p>
        </div>
      </div>
    </Frame>
  );
}
