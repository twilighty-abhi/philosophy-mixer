"use client";

import { useMemo, useState } from "react";
import { GroupedBars } from "../bars";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const N = 160;
const LIM = 3.2;

function pearson(xs: number[], ys: number[]) {
  const n = xs.length;
  if (n < 3) return NaN;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

type Mode = "r" | "hidden";

// Simulated data, not a real dataset. Fixed random draws so the picture only changes when a slider moves.
export function CorrelationHiddenVariable() {
  const [mode, setMode] = useState<Mode>("r");
  const [r, setR] = useState(0.3);
  const [s, setS] = useState(0.85);
  const [reveal, setReveal] = useState(false);
  const [hold, setHold] = useState(false);
  const [band, setBand] = useState(0);

  const noise = useMemo(() => {
    const rand = rng(11);
    return Array.from({ length: N }, () => ({ h: gauss(rand), e1: gauss(rand), e2: gauss(rand) }));
  }, []);

  const pts = useMemo(() => {
    if (mode === "r") {
      const k = Math.sqrt(1 - r * r);
      return noise.map((p) => ({ x: p.e1, y: r * p.e1 + k * p.e2, h: 0 }));
    }
    const k = Math.sqrt(1 - s * s);
    return noise.map((p) => ({ x: s * p.h + k * p.e1, y: s * p.h + k * p.e2, h: p.h }));
  }, [mode, r, s, noise]);

  const inBand = (h: number) => Math.abs(h - band) <= 0.3;
  const shown = mode === "hidden" && hold ? pts.filter((p) => inBand(p.h)) : pts;
  const rAll = pearson(pts.map((p) => p.x), pts.map((p) => p.y));
  const rBand = pearson(shown.map((p) => p.x), shown.map((p) => p.y));

  const W = 420;
  const H = 360;
  const PAD = { l: 40, r: 12, t: 12, b: 40 };
  const x = (v: number) => PAD.l + ((Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (H - PAD.t - PAD.b);
  const heatColour = (h: number) => {
    const t = Math.round(Math.max(0, Math.min(1, (h + 2) / 4)) * 100);
    return `color-mix(in oklab, ${C.bad} ${t}%, ${C.a})`;
  };

  const xLabel = mode === "r" ? "Measure A" : "Ice cream sold";
  const yLabel = mode === "r" ? "Measure B" : "Drownings";
  const fmt = (v: number) => (Number.isNaN(v) ? "n/a" : v.toFixed(2));
  const aria =
    mode === "r"
      ? `Scatterplot of ${N} simulated points with a correlation of about ${fmt(rAll)}.`
      : `Scatterplot of ${N} simulated days: ice cream sold against drownings, correlation ${fmt(rAll)}.${reveal ? " Points are coloured by temperature." : ""}${hold ? ` Only days of similar temperature shown: correlation ${fmt(rBand)}.` : ""}`;

  return (
    <Frame
      title="Try it: correlation, and the variable you cannot see"
      caption="Simulated data, not a real dataset. In the second panel, temperature drives both measures and ice cream has no effect on drowning at all: every bit of the link comes from the hidden variable."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "r"} onClick={() => setMode("r")}>
          1. What r looks like
        </Pill>
        <Pill active={mode === "hidden"} onClick={() => setMode("hidden")}>
          2. The hidden variable
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        {mode === "r" ? (
          <Slider label="Correlation (r)" value={r} min={-1} max={1} step={0.05} onChange={setR} format={(v) => v.toFixed(2)} />
        ) : (
          <>
            <Slider label="How strongly heat drives both" value={s} min={0} max={0.95} step={0.05} onChange={setS} format={(v) => v.toFixed(2)} />
            <div className="flex flex-wrap gap-2">
              <Pill active={reveal} onClick={() => setReveal((v) => !v)}>
                {reveal ? "Hide temperature" : "Reveal temperature"}
              </Pill>
              <Pill active={hold} onClick={() => setHold((v) => !v)}>
                {hold ? "Show all days" : "Compare only days of similar temperature"}
              </Pill>
            </div>
            {hold && <Slider label="Which temperature" value={band} min={-1.5} max={1.5} step={0.1} onChange={setBand} format={(v) => (v < -0.5 ? "cool" : v > 0.5 ? "hot" : "mild")} />}
          </>
        )}
      </div>
      <div className="mt-3 grid items-center gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={aria}>
          <rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} fill="none" stroke={C.grid} />
          <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
          <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
          <text x={(PAD.l + W - PAD.r) / 2} y={H - 12} textAnchor="middle" fontSize="12" fill={C.soft}>
            {xLabel} (low to high)
          </text>
          <text x={14} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`}>
            {yLabel} (low to high)
          </text>
          {pts.map((p, i) => {
            const faded = mode === "hidden" && hold && !inBand(p.h);
            const fill = mode === "hidden" && (reveal || hold) ? heatColour(p.h) : C.a;
            return <circle key={i} cx={x(p.x)} cy={y(p.y)} r={4} fill={fill} opacity={faded ? 0.08 : 0.75} style={{ transition: "cx 300ms, cy 300ms, opacity 300ms" }} />;
          })}
        </svg>
        <div className="space-y-2 text-sm">
          <div className="rounded-lg border border-line p-3">
            <p className="text-muted">Correlation, all {mode === "r" ? "points" : "days"}</p>
            <p className="text-2xl font-semibold tabular-nums">r = {fmt(rAll)}</p>
          </div>
          {mode === "hidden" && hold && (
            <div className="rounded-lg border border-line p-3">
              <p className="text-muted">Correlation, only days of similar temperature ({shown.length} days)</p>
              <p className="text-2xl font-semibold tabular-nums">r = {fmt(rBand)}</p>
            </div>
          )}
          {mode === "hidden" && reveal && (
            <p className="text-muted">
              <span style={{ color: C.a }}>Blue</span> = cool days, <span style={{ color: C.bad }}>red</span> = hot days.
            </p>
          )}
          <p className="text-muted">
            {mode === "r"
              ? "Try r = 0.3, a correlation many psychology studies would call sizeable. Can you see the trend by eye?"
              : hold
                ? "Holding temperature steady removes most of the link. What is left is chance."
                : "Ice cream and drownings rise together. Now reveal temperature, then compare like with like."}
          </p>
        </div>
      </div>
    </Frame>
  );
}

// Invented numbers that show the arithmetic of Simpson's paradox. Not the Berkeley data.
const DEPTS = [
  { name: "Department X (easy to enter)", men: [80, 100], women: [18, 20] },
  { name: "Department Y (hard to enter)", men: [4, 20], women: [25, 100] },
];

export function SimpsonParadoxToggle() {
  const [view, setView] = useState<"combined" | "split">("combined");
  const tot = (k: "men" | "women") => DEPTS.reduce((a, d) => [a[0] + d[k][0], a[1] + d[k][1]], [0, 0]);
  const m = tot("men");
  const w = tot("women");
  const rate = ([a, b]: number[]) => Math.round((a / b) * 100);
  const groups =
    view === "combined"
      ? [{ label: "Both departments combined", values: [rate(m), rate(w)] }]
      : DEPTS.map((d) => ({ label: d.name, values: [rate(d.men), rate(d.women)] }));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "combined"} onClick={() => setView("combined")}>
          Combined
        </Pill>
        <Pill active={view === "split"} onClick={() => setView("split")}>
          Department by department
        </Pill>
      </div>
      <GroupedBars
        title="Admission rates in an invented university"
        series={["Men", "Women"]}
        groups={groups}
        caption={
          view === "combined"
            ? "Invented numbers, not the Berkeley data. Combined, men are admitted at about twice the rate of women."
            : "Invented numbers. Department by department, women are admitted at a higher rate in both. The combined figure flipped because most women applied to the hard department."
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="mb-1 text-left text-muted">Who applied where (admitted / applied)</caption>
          <thead>
            <tr className="text-left">
              <th className="py-1 pr-3 font-semibold"> </th>
              <th className="py-1 pr-3 font-semibold">Men</th>
              <th className="py-1 font-semibold">Women</th>
            </tr>
          </thead>
          <tbody>
            {DEPTS.map((d) => (
              <tr key={d.name} className="border-t border-line">
                <td className="py-1 pr-3">{d.name}</td>
                <td className="py-1 pr-3 tabular-nums">
                  {d.men[0]} / {d.men[1]}
                </td>
                <td className="py-1 tabular-nums">
                  {d.women[0]} / {d.women[1]}
                </td>
              </tr>
            ))}
            <tr className="border-t border-line font-semibold">
              <td className="py-1 pr-3">Combined</td>
              <td className="py-1 pr-3 tabular-nums">
                {m[0]} / {m[1]}
              </td>
              <td className="py-1 tabular-nums">
                {w[0]} / {w[1]}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
