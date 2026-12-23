"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model, not data. Each dart is one measurement. The bullseye is the true value.
// "Bias" moves every dart the same way (a validity problem); "noise" scatters them (a reliability problem).
const PRESETS = [
  { key: "both", label: "Reliable and valid", bias: 0, noise: 0.07 },
  { key: "rel", label: "Reliable, not valid", bias: 0.5, noise: 0.07 },
  { key: "unrel", label: "Not reliable", bias: 0, noise: 0.35 },
  { key: "neither", label: "Neither", bias: 0.5, noise: 0.35 },
];

const S = 300;
const R = 130;

export function ReliabilityTarget() {
  const [bias, setBias] = useState(0.5);
  const [noise, setNoise] = useState(0.07);
  const [seed, setSeed] = useState(4);
  const [preset, setPreset] = useState("rel");

  const darts = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: 20 }, () => {
      const dx = gauss(r);
      const dy = gauss(r);
      return [bias * 0.7 + noise * dx, -bias * 0.7 + noise * dy] as [number, number];
    });
  }, [bias, noise, seed]);

  const mx = darts.reduce((a, d) => a + d[0], 0) / darts.length;
  const my = darts.reduce((a, d) => a + d[1], 0) / darts.length;
  const centreMiss = Math.hypot(mx, my);
  const spread = Math.sqrt(darts.reduce((a, d) => a + (d[0] - mx) ** 2 + (d[1] - my) ** 2, 0) / darts.length);
  const word = (v: number, lo: number, hi: number) => (v < lo ? "small" : v < hi ? "moderate" : "large");

  const px = (v: number) => Math.min(S - 5, Math.max(5, S / 2 + v * R));

  return (
    <Frame
      title="Try it: reliability and validity on a target"
      caption="An illustrative model, not data. Each dart is one measurement of the same person; the bullseye is their true value. Noise scatters the darts, so the measure is unreliable. Bias shifts them all the same way, so the measure is consistent but wrong: reliable, not valid."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.key}
            active={preset === p.key}
            onClick={() => {
              setBias(p.bias);
              setNoise(p.noise);
              setPreset(p.key);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Bias (same error every time)" value={bias} min={0} max={0.8} step={0.05} onChange={(v) => { setBias(v); setPreset(""); }} format={(v) => v.toFixed(2)} />
        <Slider label="Noise (random error)" value={noise} min={0.02} max={0.5} step={0.01} onChange={(v) => { setNoise(v); setPreset(""); }} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${S} ${S}`}
        className="mx-auto mt-3 w-full max-w-sm"
        role="img"
        aria-label={`Target with 20 darts. The centre of the darts misses the bullseye by a ${word(centreMiss, 0.12, 0.3)} amount, and the darts have a ${word(spread, 0.12, 0.3)} spread.`}
      >
        {[1, 0.75, 0.5, 0.25].map((f, i) => (
          <circle key={f} cx={S / 2} cy={S / 2} r={R * f} fill={i % 2 ? "transparent" : C.grid} stroke={C.soft} strokeWidth="1" />
        ))}
        <circle cx={S / 2} cy={S / 2} r={5} fill={C.good} />
        {darts.map(([x, y], i) => (
          <circle key={i} cx={px(x)} cy={px(y)} r={4.5} fill={C.a} stroke="white" strokeWidth="1" />
        ))}
        <line x1={px(mx) - 8} x2={px(mx) + 8} y1={px(my)} y2={px(my)} stroke={C.b} strokeWidth="2.5" />
        <line x1={px(mx)} x2={px(mx)} y1={px(my) - 8} y2={px(my) + 8} stroke={C.b} strokeWidth="2.5" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          <span style={{ color: C.b }}>+</span> average of the darts. Miss from bullseye: <strong>{word(centreMiss, 0.12, 0.3)}</strong>
          <span className="text-muted"> (validity problem)</span>. Spread: <strong>{word(spread, 0.12, 0.3)}</strong>
          <span className="text-muted"> (reliability problem)</span>.
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Throw again
        </button>
      </div>
    </Frame>
  );
}
