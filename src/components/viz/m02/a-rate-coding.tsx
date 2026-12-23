"use client";

import { useMemo, useRef, useState } from "react";
import { C, Frame, Slider, rng } from "../shared";

const W = 640;
const TRIALS = 8;
const WINDOW = 1; // seconds shown
const MAX_RATE = 80; // spikes per second at full intensity, illustrative
const BASE = 2; // spontaneous rate, illustrative
const REFRACT = 0.003; // seconds

// Illustrative model: firing rate rises with stimulus intensity and levels off.
// Spike times are random (Poisson-like with a short refractory gap), so trials differ.
function rateFor(intensity: number) {
  return BASE + (MAX_RATE - BASE) * (1 - Math.exp(-3 * intensity));
}

function trains(intensity: number) {
  const rate = rateFor(intensity);
  return Array.from({ length: TRIALS }, (_, k) => {
    const r = rng(100 + k);
    const out: number[] = [];
    let t = 0;
    for (;;) {
      const u = Math.max(1e-9, r());
      t += REFRACT + -Math.log(u) / rate;
      if (t > WINDOW) break;
      out.push(t);
    }
    return out;
  });
}

export function RateCodingRaster() {
  const [intensity, setIntensity] = useState(0.3);
  const data = useMemo(() => trains(intensity), [intensity]);
  const audio = useRef<AudioContext | null>(null);
  const counts = data.map((d) => d.length);
  const mean = counts.reduce((a, b) => a + b, 0) / TRIALS;
  const lo = Math.min(...counts);
  const hi = Math.max(...counts);
  const X0 = 70;
  const X1 = W - 14;
  const x = (t: number) => X0 + (t / WINDOW) * (X1 - X0);
  const rowH = 22;

  function listen() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audio.current) audio.current = new Ctx();
    const ctx = audio.current;
    const start = ctx.currentTime + 0.05;
    for (const t of data[0]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, start + t);
      g.gain.exponentialRampToValueAtTime(0.25, start + t + 0.001);
      g.gain.exponentialRampToValueAtTime(0.0001, start + t + 0.006);
      osc.connect(g).connect(ctx.destination);
      osc.start(start + t);
      osc.stop(start + t + 0.01);
    }
  }

  return (
    <Frame
      title="Try it: how a fixed-size spike carries 'how much'"
      caption="An illustrative model, not recordings. Rates here are made up to show the pattern: a stronger stimulus gives more spikes per second, every spike is the same size, and repeated trials of the same stimulus never match exactly."
    >
      <Slider label="Stimulus intensity" value={intensity} min={0} max={1} step={0.01} onChange={setIntensity} format={(v) => `${Math.round(v * 100)}%`} />
      <svg
        viewBox={`0 0 ${W} ${TRIALS * rowH + 40}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Spike raster for ${TRIALS} repeats of a stimulus at ${Math.round(intensity * 100)}% intensity. Average ${mean.toFixed(0)} spikes per second; individual trials range from ${lo} to ${hi}.`}
      >
        {data.map((train, k) => {
          const y = 10 + k * rowH;
          return (
            <g key={k}>
              <text x={X0 - 10} y={y + 13} textAnchor="end" fontSize="11" fill={C.soft}>
                trial {k + 1}
              </text>
              <line x1={X0} x2={X1} y1={y + 18} y2={y + 18} stroke={C.grid} />
              {train.map((t, i) => (
                <line key={i} x1={x(t)} x2={x(t)} y1={y + 2} y2={y + 17} stroke={k === 0 ? C.b : C.a} strokeWidth="1.6" />
              ))}
            </g>
          );
        })}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={t} x={x(t)} y={TRIALS * rowH + 30} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t === 0 ? "stimulus on" : `${t * 1000} ms`}
          </text>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Average rate: <strong className="tabular-nums">{mean.toFixed(0)} spikes per second</strong>
          <span className="text-muted">
            {" "}
            · trials ranged from {lo} to {hi}
          </span>
        </p>
        <button type="button" className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40" onClick={listen}>
          Listen to trial 1
        </button>
      </div>
    </Frame>
  );
}
