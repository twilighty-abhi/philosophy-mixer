"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Model of what each arm of a trial contains, following the definitions in the w7-l2 brief: placebo
// response = natural recovery and regression to the mean + reporting bias + the placebo effect proper.
// Arbitrary units, not data.
type Design = "hidden" | "open";

const PARTS = [
  { key: "r", label: "Natural recovery and regression to the mean", col: C.soft },
  { key: "b", label: "Reporting bias (knowing you got something)", col: C.bad },
  { key: "p", label: "Placebo effect proper", col: C.b },
  { key: "d", label: "Drug-specific effect", col: C.a },
] as const;

type Key = (typeof PARTS)[number]["key"];

const W = 640;
const H = 270;
const PAD = { l: 40, r: 190, t: 16, b: 40 };
const MAXV = 20;

export function PlaceboTrialDesigns() {
  const [design, setDesign] = useState<Design>("hidden");
  const [v, setV] = useState<Record<Key, number>>({ r: 5, b: 1.5, p: 2.5, d: 2 });

  const arms: { name: string; has: Key[] }[] =
    design === "hidden"
      ? [
          { name: "No treatment", has: ["r"] },
          { name: "Placebo (hidden)", has: ["r", "b", "p"] },
          { name: "Drug", has: ["r", "b", "p", "d"] },
        ]
      : [
          { name: "No treatment", has: ["r"] },
          { name: "Open-label placebo", has: ["r", "b", "p"] },
        ];

  const total = (a: { has: Key[] }) => a.has.reduce((s, k) => s + v[k], 0);
  const y = (val: number) => PAD.t + (1 - val / MAXV) * (H - PAD.t - PAD.b);
  const plotW = W - PAD.l - PAD.r;
  const bw = Math.min(110, plotW / arms.length - 40);
  const cx = (i: number) => PAD.l + (plotW / arms.length) * (i + 0.5);

  const comparisons =
    design === "hidden"
      ? [
          { text: "Drug minus placebo", value: v.d, means: "the drug effect a trial reports. Recovery, bias and the placebo effect cancel out." },
          { text: "Placebo minus no treatment", value: v.b + v.p, means: "placebo effect plus reporting bias, which this comparison cannot separate." },
          { text: "Drug group's total improvement", value: total(arms[2]), means: "what a patient on the drug experiences, most of it not caused by the drug." },
        ]
      : [
          {
            text: "Open-label placebo minus no treatment",
            value: v.b + v.p,
            means: "the reported benefit. Because participants know which group they are in and rate themselves, bias cannot be ruled out.",
          },
          { text: "Open-label group's total improvement", value: total(arms[1]), means: "includes recovery that would have happened anyway." },
        ];

  return (
    <Frame
      title="Try it: what is inside each arm of a trial?"
      caption="A model, not data, in arbitrary points of improvement. It follows the definitions in this lesson: the improvement in a placebo group is mostly natural recovery, regression to the mean and bias, plus a smaller placebo effect proper. Change the sliders and watch which comparisons each part cancels out of."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={design === "hidden"} onClick={() => setDesign("hidden")}>
          Hidden, double-blind design
        </Pill>
        <Pill active={design === "open"} onClick={() => setDesign("open")}>
          Open-label placebo design
        </Pill>
      </div>
      <div className="mt-3 space-y-1">
        {PARTS.filter((p) => design === "hidden" || p.key !== "d").map((p) => (
          <Slider key={p.key} label={p.label} value={v[p.key]} min={0} max={6} step={0.5} onChange={(n) => setV((s) => ({ ...s, [p.key]: n }))} />
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${design === "hidden" ? "Double-blind" : "Open-label"} design. ${arms.map((a) => `${a.name}: total improvement ${total(a)}`).join(". ")}. ${comparisons.map((c) => `${c.text}: ${c.value}`).join(". ")}.`}
      >
        {[0, 5, 10, 15, 20].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={PAD.l + plotW} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {arms.map((a, i) => {
          let acc = 0;
          return (
            <g key={a.name}>
              {PARTS.filter((p) => a.has.includes(p.key)).map((p) => {
                const y0 = y(acc + v[p.key]);
                const h = y(acc) - y0;
                acc += v[p.key];
                return <rect key={p.key} x={cx(i) - bw / 2} y={y0} width={bw} height={Math.max(0, h)} fill={p.col} fillOpacity={p.key === "r" ? 0.45 : 0.85} style={{ transition: "all 0.4s ease" }} />;
              })}
              <text x={cx(i)} y={y(acc) - 6} textAnchor="middle" fontSize="12" fill="currentColor">
                {acc}
              </text>
              <text x={cx(i)} y={H - 18} textAnchor="middle" fontSize="12" fill="currentColor">
                {a.name}
              </text>
            </g>
          );
        })}
        {PARTS.filter((p) => design === "hidden" || p.key !== "d").map((p, i) => (
          <g key={p.key}>
            <rect x={W - PAD.r + 14} y={PAD.t + i * 40} width={12} height={12} fill={p.col} fillOpacity={p.key === "r" ? 0.45 : 0.85} />
            <text x={W - PAD.r + 32} y={PAD.t + i * 40 + 10} fontSize="11" fill="currentColor">
              {p.label.split(" (")[0].split(" and ")[0]}
            </text>
            {p.label.includes(" and ") && (
              <text x={W - PAD.r + 32} y={PAD.t + i * 40 + 24} fontSize="11" fill="currentColor">
                and {p.label.split(" and ")[1]}
              </text>
            )}
          </g>
        ))}
      </svg>
      <ul className="mt-2 space-y-1 text-sm" aria-live="polite">
        {comparisons.map((c) => (
          <li key={c.text}>
            <strong>
              {c.text}: <span className="tabular-nums">{c.value}</span>
            </strong>{" "}
            <span className="text-muted">= {c.means}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
