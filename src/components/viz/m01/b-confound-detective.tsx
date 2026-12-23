"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

// Illustrative simulation, not data. A hidden variable (drinking the night before) makes people
// more likely both to fall asleep in their shoes and to wake with a headache. Shoes themselves
// have whatever true effect the learner sets, zero by default.
type Mode = "observe" | "experiment";

function simulate(n: number, strength: number, effect: number, mode: Mode, seed: number) {
  const r = rng(seed);
  const g = {
    on: { n: 0, head: 0, drink: 0 },
    off: { n: 0, head: 0, drink: 0 },
  };
  for (let i = 0; i < n; i++) {
    const drank = r() < 0.3;
    const pShoes = 0.1 + (drank ? 0.7 * strength : 0);
    const shoes = mode === "experiment" ? r() < 0.5 : r() < pShoes;
    const pHead = 0.15 + (drank ? 0.6 * strength : 0) + (shoes ? effect : 0);
    const head = r() < pHead;
    const k = shoes ? g.on : g.off;
    k.n++;
    if (head) k.head++;
    if (drank) k.drink++;
  }
  const rate = (a: number, b: number) => (b ? a / b : 0);
  return {
    on: { n: g.on.n, head: rate(g.on.head, g.on.n), drink: rate(g.on.drink, g.on.n) },
    off: { n: g.off.n, head: rate(g.off.head, g.off.n), drink: rate(g.off.drink, g.off.n) },
  };
}

const W = 640;
const H = 230;
const PAD = { l: 44, r: 12, t: 14, b: 44 };

export function ConfoundDetective() {
  const [mode, setMode] = useState<Mode>("observe");
  const [n, setN] = useState(400);
  const [strength, setStrength] = useState(0.8);
  const [effect, setEffect] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [seed, setSeed] = useState(3);
  const res = useMemo(() => simulate(n, strength, effect, mode, seed), [n, strength, effect, mode, seed]);
  const gap = res.on.head - res.off.head;

  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const groups = [
    { label: `Shoes on (${res.on.n} people)`, d: res.on },
    { label: `Shoes off (${res.off.n} people)`, d: res.off },
  ];
  const gw = (W - PAD.l - PAD.r) / 2;
  const bw = 70;

  return (
    <Frame
      title="Confound detective: do shoes cause morning headaches?"
      caption="A simulation, not real data. Hidden in the data is a third variable: whether each person drank alcohol the night before. In the observational version, drinkers are more likely to sleep in their shoes and more likely to wake with a headache, so shoes look harmful. Random assignment breaks the link between drinking and shoes, so the remaining gap reflects only the true effect you set, plus chance."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "observe"} onClick={() => setMode("observe")}>
          Observe: people choose
        </Pill>
        <Pill active={mode === "experiment"} onClick={() => setMode("experiment")}>
          Experiment: a coin flip decides
        </Pill>
        <Pill active={reveal} onClick={() => setReveal((v) => !v)}>
          {reveal ? "Hide" : "Reveal"} the hidden variable
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="People in the study" value={n} min={20} max={2000} step={20} onChange={setN} />
        <Slider label="How strongly drinking affects both" value={strength} min={0} max={1} step={0.05} onChange={setStrength} format={(v) => v.toFixed(2)} />
        <Slider label="True effect of shoes on headaches" value={effect} min={0} max={0.3} step={0.01} onChange={setEffect} format={(v) => `+${pct(v)}`} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Woke with a headache
        </span>
        {reveal && (
          <span className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
            Drank the night before (hidden variable)
          </span>
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`${mode === "observe" ? "Observational study" : "Randomised experiment"} with ${n} people. Headaches: ${pct(res.on.head)} with shoes on, ${pct(res.off.head)} with shoes off.${reveal ? ` Drinkers: ${pct(res.on.drink)} of the shoes-on group, ${pct(res.off.drink)} of the shoes-off group.` : ""}`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(t)}
            </text>
          </g>
        ))}
        {groups.map((g, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          const bars = reveal ? [{ v: g.d.head, c: C.a }, { v: g.d.drink, c: C.b }] : [{ v: g.d.head, c: C.a }];
          return (
            <g key={g.label}>
              {bars.map((b, j) => {
                const x0 = cx - (bars.length * bw) / 2 + j * bw + 4;
                return (
                  <g key={j}>
                    <rect x={x0} y={y(b.v)} width={bw - 8} height={H - PAD.b - y(b.v)} rx={3} fill={b.c} />
                    <text x={x0 + (bw - 8) / 2} y={y(b.v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                      {pct(b.v)}
                    </text>
                  </g>
                );
              })}
              <text x={cx} y={H - 18} textAnchor="middle" fontSize="12" fill="currentColor">
                {g.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Headache gap (shoes on minus shoes off): <strong className="tabular-nums">{gap >= 0 ? "+" : ""}{pct(gap)}</strong>
          <span className="text-muted"> · true effect set to +{pct(effect)}</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run again with new people
        </button>
      </div>
    </Frame>
  );
}
