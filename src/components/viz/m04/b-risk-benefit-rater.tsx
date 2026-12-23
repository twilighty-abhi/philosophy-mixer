"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

const ITEMS = ["Nuclear power", "Car travel", "Air travel", "Alcohol", "Medical X-rays", "Pesticides", "Swimming pools", "Food preservatives", "Mobile phones"];

const W = 360;
const H = 300;
const PAD = { l: 40, r: 14, t: 14, b: 40 };

function pearson(xs: number[], ys: number[]) {
  const n = xs.length;
  if (n < 3) return null;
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
  if (sxx === 0 || syy === 0) return null;
  return sxy / Math.sqrt(sxx * syy);
}

/** The learner rates each item for risk and benefit; the chart plots their own ratings and the correlation. */
export function RiskBenefitRater({ title = "Try it: rate the risks and the benefits" }: { title?: string }) {
  const [risk, setRisk] = useState<number[]>(ITEMS.map(() => 5));
  const [benefit, setBenefit] = useState<number[]>(ITEMS.map(() => 5));
  const [touched, setTouched] = useState<boolean[]>(ITEMS.map(() => false));

  const idx = ITEMS.map((_, i) => i).filter((i) => touched[i]);
  const r = pearson(
    idx.map((i) => risk[i]),
    idx.map((i) => benefit[i]),
  );

  const x = (v: number) => PAD.l + (v / 10) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 10) * (H - PAD.t - PAD.b);

  const set = (which: "risk" | "benefit", i: number, v: number) => {
    (which === "risk" ? setRisk : setBenefit)((arr) => arr.map((a, j) => (j === i ? v : a)));
    setTouched((t) => t.map((a, j) => (j === i ? true : a)));
  };

  let message = "Rate at least three items (move either slider on a row) to see the pattern in your own ratings.";
  if (r !== null) {
    const rs = r.toFixed(2);
    if (r <= -0.3) message = `In your ratings, risk and benefit go in opposite directions (correlation ${rs}). Things you rated as more beneficial, you also rated as safer. That is the pattern the affect heuristic predicts.`;
    else if (r >= 0.3) message = `In your ratings, risk and benefit go together (correlation ${rs}). That is unusual: most people's ratings show the opposite pattern.`;
    else message = `In your ratings, risk and benefit are only weakly related (correlation ${rs}).`;
  }

  return (
    <Frame
      title={title}
      caption="Your own ratings, not study data. In the world, risky activities are often the ones that bring large benefits, so risk and benefit tend to go together. In people's judgements they usually go the other way."
    >
      <div className="grid gap-4 md:grid-cols-[1fr_minmax(0,360px)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="py-1 font-normal">Item</th>
              <th className="py-1 font-normal">Risk to society</th>
              <th className="py-1 font-normal">Benefit to society</th>
            </tr>
          </thead>
          <tbody>
            {ITEMS.map((name, i) => (
              <tr key={name}>
                <td className="py-1 pr-2">{name}</td>
                <td className="py-1 pr-2">
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={risk[i]}
                    aria-label={`Risk of ${name}, 0 to 10`}
                    onChange={(e) => set("risk", i, Number(e.target.value))}
                    className="w-full accent-[#e07b39]"
                  />
                </td>
                <td className="py-1">
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={benefit[i]}
                    aria-label={`Benefit of ${name}, 0 to 10`}
                    onChange={(e) => set("benefit", i, Number(e.target.value))}
                    className="w-full accent-[#2f7ed8]"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Scatter plot of your ratings for ${idx.length} items: benefit on the horizontal axis, risk on the vertical axis. ${r === null ? "Not enough ratings for a correlation yet." : `Correlation ${r.toFixed(2)}.`}`}
        >
          {[0, 5, 10].map((g) => (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
              <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
              <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                {g}
              </text>
              <text x={x(g)} y={H - PAD.b + 14} textAnchor="middle" fontSize="11" fill={C.soft}>
                {g}
              </text>
            </g>
          ))}
          <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
            benefit you gave
          </text>
          <text x={12} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${(H - PAD.b + PAD.t) / 2})`}>
            risk you gave
          </text>
          {idx.map((i) => (
            <g key={i}>
              <circle cx={x(benefit[i])} cy={y(risk[i])} r="5" fill={C.a} />
              <text x={x(benefit[i]) + 7} y={y(risk[i]) - 6} fontSize="10" fill={C.soft}>
                {ITEMS[i]}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-3 text-sm">{message}</p>
      <button
        type="button"
        className="mt-2 text-sm text-accent underline underline-offset-2"
        onClick={() => {
          setRisk(ITEMS.map(() => 5));
          setBenefit(ITEMS.map(() => 5));
          setTouched(ITEMS.map(() => false));
        }}
      >
        Reset
      </button>
    </Frame>
  );
}
