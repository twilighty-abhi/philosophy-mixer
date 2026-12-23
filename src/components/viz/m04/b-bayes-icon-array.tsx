"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const COLS = 40;
const ROWS = 25;
const N = COLS * ROWS; // 1,000 people
const CELL = 15;
const W = COLS * CELL;
const H = ROWS * CELL;

type Preset = { label: string; prevalence: number; sensitivity: number; falsePositive: number };

function counts(prevalence: number, sensitivity: number, falsePositive: number) {
  const sick = Math.round(N * prevalence);
  const tp = Math.round(sick * sensitivity);
  const fn = sick - tp;
  const healthy = N - sick;
  const fp = Math.round(healthy * falsePositive);
  const tn = healthy - fp;
  return { sick, healthy, tp, fn, fp, tn };
}

const fmt = (v: number) => `${(v * 100).toFixed(1).replace(/\.0$/, "")}%`;

/**
 * Icon array of 1,000 people for a screening test. Each person is one dot, coloured by
 * whether they have the condition and whether they test positive. Arithmetic only: the
 * counts follow directly from the three rates the learner sets.
 */
export function BayesIconArray({
  title = "Try it: 1,000 people take a test",
  caption,
  prevalence = 0.01,
  sensitivity = 0.9,
  falsePositive = 0.091,
  presets,
  conditionLabel = "the condition",
}: {
  title?: string;
  caption?: string;
  prevalence?: number;
  sensitivity?: number;
  falsePositive?: number;
  presets?: Preset[];
  conditionLabel?: string;
}) {
  const [prev, setPrev] = useState(prevalence);
  const [sens, setSens] = useState(sensitivity);
  const [fpr, setFpr] = useState(falsePositive);
  const [onlyPositive, setOnlyPositive] = useState(false);
  const { sick, healthy, tp, fn, fp, tn } = counts(prev, sens, fpr);
  const positives = tp + fp;
  const posterior = positives ? tp / positives : 0;

  // Order the dots: true positives, missed cases, false alarms, then everyone else.
  const kinds: ("tp" | "fn" | "fp" | "tn")[] = [];
  for (let i = 0; i < tp; i++) kinds.push("tp");
  for (let i = 0; i < fn; i++) kinds.push("fn");
  for (let i = 0; i < fp; i++) kinds.push("fp");
  for (let i = 0; i < tn; i++) kinds.push("tn");

  const fill = { tp: C.a, fn: "none", fp: C.b, tn: C.grid };
  const stroke = { tp: C.a, fn: C.a, fp: C.b, tn: "none" };
  const isPositive = (k: string) => k === "tp" || k === "fp";

  const legend: { key: "tp" | "fn" | "fp" | "tn"; label: string; n: number }[] = [
    { key: "tp", label: `Has ${conditionLabel}, tests positive`, n: tp },
    { key: "fn", label: `Has ${conditionLabel}, test misses it`, n: fn },
    { key: "fp", label: `No ${conditionLabel}, tests positive (false alarm)`, n: fp },
    { key: "tn", label: `No ${conditionLabel}, tests negative`, n: tn },
  ];

  const defaultPresets: Preset[] = [
    { label: "Rare: 1 in 100", prevalence: 0.01, sensitivity: 0.9, falsePositive: 0.091 },
    { label: "Very rare: 1 in 1,000", prevalence: 0.001, sensitivity: 0.9, falsePositive: 0.091 },
    { label: "Common: 1 in 5", prevalence: 0.2, sensitivity: 0.9, falsePositive: 0.091 },
  ];
  const list = presets ?? defaultPresets;

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "Each dot is one person. The counts follow directly from the three rates you set. Watch the orange false alarms: when the condition is rare, they outnumber the real cases among the positives."
      }
    >
      <div className="flex flex-wrap gap-2">
        {list.map((p) => (
          <Pill
            key={p.label}
            active={prev === p.prevalence && sens === p.sensitivity && fpr === p.falsePositive}
            onClick={() => {
              setPrev(p.prevalence);
              setSens(p.sensitivity);
              setFpr(p.falsePositive);
            }}
          >
            {p.label}
          </Pill>
        ))}
        <Pill active={onlyPositive} onClick={() => setOnlyPositive((v) => !v)}>
          {onlyPositive ? "Show everyone" : "Show only positive tests"}
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label={`How many have ${conditionLabel}`} value={prev} min={0.001} max={0.5} step={0.001} onChange={setPrev} format={fmt} />
        <Slider label="Test catches (sensitivity)" value={sens} min={0.5} max={1} step={0.01} onChange={setSens} format={fmt} />
        <Slider label="False-alarm rate" value={fpr} min={0} max={0.3} step={0.001} onChange={setFpr} format={fmt} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Icon array of 1,000 people. ${sick} have ${conditionLabel}, ${tp} of them test positive. ${fp} of the ${healthy} without it also test positive. Of ${positives} positive tests, ${tp} are real cases, which is ${fmt(posterior)}.`}
      >
        {kinds.map((k, i) => {
          const cx = (i % COLS) * CELL + CELL / 2;
          const cy = Math.floor(i / COLS) * CELL + CELL / 2;
          const dim = onlyPositive && !isPositive(k);
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={5}
              fill={fill[k]}
              stroke={stroke[k]}
              strokeWidth={1.5}
              opacity={dim ? 0.15 : 1}
            />
          );
        })}
      </svg>
      <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
        {legend.map((l) => (
          <li key={l.key} className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill={fill[l.key]} stroke={stroke[l.key] === "none" ? C.soft : stroke[l.key]} strokeWidth="1.5" />
            </svg>
            <span>
              {l.label}: <strong className="tabular-nums">{l.n}</strong>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm">
        Positive tests: <strong className="tabular-nums">{positives}</strong>. Of these, <strong className="tabular-nums">{tp}</strong> really have {conditionLabel}.
        Chance that a positive result is real: <strong className="tabular-nums">{tp} of {positives}</strong>
        {positives > 0 && <span className="tabular-nums"> = {fmt(posterior)}</span>}.
      </p>
    </Frame>
  );
}
