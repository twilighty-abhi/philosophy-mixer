"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, rng } from "../shared";

type Band = "delta" | "theta" | "alpha" | "beta" | "gamma";
type State = "closed" | "open" | "sleep";

const BANDS: { id: Band; label: string; range: string; hz: number[] }[] = [
  { id: "delta", label: "Delta", range: "about 1-4 Hz", hz: [1.5, 2.5, 3.2] },
  { id: "theta", label: "Theta", range: "about 4-8 Hz", hz: [5, 6.5] },
  { id: "alpha", label: "Alpha", range: "about 8-12 Hz", hz: [9.5, 10.5] },
  { id: "beta", label: "Beta", range: "about 13-30 Hz", hz: [16, 21, 26] },
  { id: "gamma", label: "Gamma", range: "above about 30 Hz", hz: [36, 42] },
];

// Invented amplitudes (microvolts) for each state, chosen only to show the textbook pattern:
// alpha prominent with relaxed closed eyes, beta with active alert thinking, delta in deep sleep.
const AMP: Record<State, Record<Band, number>> = {
  closed: { delta: 3, theta: 3, alpha: 14, beta: 3, gamma: 1 },
  open: { delta: 3, theta: 3, alpha: 3.5, beta: 6, gamma: 1.5 },
  sleep: { delta: 22, theta: 5, alpha: 1.5, beta: 1.5, gamma: 0.6 },
};
const STATES: { id: State; label: string }[] = [
  { id: "closed", label: "Relaxed, eyes closed" },
  { id: "open", label: "Eyes open, thinking hard" },
  { id: "sleep", label: "Deep sleep" },
];

const FS = 250;
const SECS = 2;
const N = FS * SECS;
const W = 640;
const H = 200;
const PAD = { l: 10, r: 10, t: 10, b: 24 };

export function EegBands() {
  const [state, setState] = useState<State>("closed");
  const [band, setBand] = useState<Band | "all">("all");

  const parts = useMemo(() => {
    const r = rng(42);
    const phases = BANDS.map((b) => b.hz.map(() => r() * Math.PI * 2));
    const noise = Array.from({ length: N }, () => gauss(r) * 1.2);
    const comp: Record<Band, number[]> = { delta: [], theta: [], alpha: [], beta: [], gamma: [] };
    BANDS.forEach((b, bi) => {
      const a = AMP[state][b.id] / Math.sqrt(b.hz.length);
      for (let i = 0; i < N; i++) {
        const t = i / FS;
        // a slow waxing and waning envelope makes the rhythm look more like real recordings
        const env = 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.6 * t + bi);
        comp[b.id].push(b.hz.reduce((s, f, k) => s + a * env * Math.sin(2 * Math.PI * f * t + phases[bi][k]), 0));
      }
    });
    const raw = Array.from({ length: N }, (_, i) => BANDS.reduce((s, b) => s + comp[b.id][i], 0) + noise[i]);
    return { comp, raw };
  }, [state]);

  const trace = band === "all" ? parts.raw : parts.comp[band];
  const lim = 40;
  const x = (i: number) => PAD.l + (i / (N - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((lim - Math.max(-lim, Math.min(lim, v))) / (2 * lim)) * (H - PAD.t - PAD.b);
  const power = BANDS.map((b) => AMP[state][b.id] ** 2);
  const maxP = Math.max(...power);
  const top = BANDS[power.indexOf(maxP)];

  return (
    <Frame
      title="Brain rhythms: one recording, several bands"
      caption="A synthetic signal, not a real recording. It is built from rhythms in each band with invented sizes, to show the textbook pattern. Real links between bands and mental states are loose, and band cut-offs differ between studies."
    >
      <div className="flex flex-wrap gap-2">
        {STATES.map((s) => (
          <Pill key={s.id} active={state === s.id} onClick={() => setState(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={band === "all"} onClick={() => setBand("all")}>
          Raw signal
        </Pill>
        {BANDS.map((b) => (
          <Pill key={b.id} active={band === b.id} onClick={() => setBand(b.id)}>
            {b.label}
          </Pill>
        ))}
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[2fr_1fr]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Two seconds of simulated EEG, state ${STATES.find((s) => s.id === state)!.label}, showing ${band === "all" ? "the raw signal" : `the ${band} band only`}.`}
        >
          <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
          <polyline fill="none" stroke={band === "all" ? "currentColor" : C.a} strokeWidth="1.4" points={trace.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
          <text x={PAD.l} y={H - 6} fontSize="11" fill={C.soft}>0 s</text>
          <text x={W / 2} y={H - 6} fontSize="11" fill={C.soft} textAnchor="middle">1 s</text>
          <text x={W - PAD.r} y={H - 6} fontSize="11" fill={C.soft} textAnchor="end">2 s</text>
        </svg>

        <svg viewBox="0 0 220 200" className="w-full" role="img" aria-label={`Relative power by band. Largest: ${top.label}.`}>
          <text x="4" y="12" fontSize="11" fill={C.soft}>Relative power in each band</text>
          {BANDS.map((b, i) => {
            const len = (power[i] / maxP) * 120;
            return (
              <g key={b.id}>
                <text x="4" y={40 + i * 32} fontSize="11" fill="currentColor">{b.label}</text>
                <rect x="56" y={30 + i * 32} width={Math.max(1, len)} height="14" fill={band === b.id ? C.b : C.a} fillOpacity="0.8" />
                <text x="56" y={56 + i * 32} fontSize="9" fill={C.soft}>{b.range}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {state === "closed" && "With relaxed, closed eyes, the alpha rhythm dominates. Open the eyes and it shrinks."}
        {state === "open" && "Eyes open and busy: alpha shrinks and faster beta activity is more visible."}
        {state === "sleep" && "Deep sleep: big, slow delta waves dominate."}
      </p>
    </Frame>
  );
}
