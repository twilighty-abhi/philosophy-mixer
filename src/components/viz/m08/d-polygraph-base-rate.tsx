"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Base-rate arithmetic for a screening test. All accuracy values are hypothetical:
// the National Research Council (2003) found real polygraph accuracy unknown, above chance
// but well below perfection, and likely lower in screening than in the laboratory.
const N = 1000;
const COLS = 40;
const ROWS = N / COLS;

const PRESETS = {
  screen: { label: "Screening staff: 1 in 100 lying", liars: 10, sens: 80, spec: 80 },
  claim: { label: "Same, with a 90% accurate test", liars: 10, sens: 90, spec: 90 },
  incident: { label: "One crime, half the suspects lying", liars: 500, sens: 80, spec: 80 },
} as const;
type PresetKey = keyof typeof PRESETS | "custom";

export function PolygraphBaseRate() {
  const [liars, setLiars] = useState<number>(PRESETS.screen.liars);
  const [sens, setSens] = useState<number>(PRESETS.screen.sens);
  const [spec, setSpec] = useState<number>(PRESETS.screen.spec);
  const [preset, setPreset] = useState<PresetKey>("screen");

  const honest = N - liars;
  const tp = Math.round((liars * sens) / 100);
  const fn = liars - tp;
  const fp = Math.round((honest * (100 - spec)) / 100);
  const tn = honest - fp;
  const flagged = tp + fp;
  const shareInnocent = flagged ? fp / flagged : 0;

  // Dots ordered so each outcome forms a block: caught liars, missed liars, flagged innocents, cleared innocents.
  const colourAt = (i: number) => (i < tp ? C.a : i < tp + fn ? C.b : i < tp + fn + fp ? C.bad : C.grid);
  const cell = 16;
  const W = COLS * cell;
  const H = ROWS * cell;

  const set = (f: (v: number) => void) => (v: number) => {
    f(v);
    setPreset("custom");
  };

  return (
    <Frame
      title="Why a decent test flags many innocent people"
      caption="A model of the arithmetic, not real polygraph data. The accuracy values are hypothetical: the National Research Council (2003) found that real accuracy is unknown, well below perfect, and probably lower in screening than in laboratory studies. Reviewers call claims of 90% or better unfounded."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setLiars(PRESETS[k].liars);
              setSens(PRESETS[k].sens);
              setSpec(PRESETS[k].spec);
              setPreset(k);
            }}
          >
            {PRESETS[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="People lying, out of 1,000" value={liars} min={1} max={500} step={1} onChange={set(setLiars)} />
        <Slider label="Liars the test flags" value={sens} min={50} max={99} step={1} onChange={set(setSens)} format={(v) => `${v}%`} />
        <Slider label="Honest people it clears" value={spec} min={50} max={99} step={1} onChange={set(setSpec)} format={(v) => `${v}%`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`1,000 people screened, ${liars} of them lying. The test flags ${flagged}: ${tp} liars and ${fp} honest people. ${fn} liars are missed.`}
      >
        {Array.from({ length: N }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return <circle key={i} cx={col * cell + cell / 2} cy={row * cell + cell / 2} r={cell * 0.36} fill={colourAt(i)} />;
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <Key colour={C.a} text={`Liars flagged: ${tp}`} />
        <Key colour={C.b} text={`Liars missed: ${fn}`} />
        <Key colour={C.bad} text={`Honest people flagged: ${fp}`} />
        <Key colour={C.grid} text={`Honest people cleared: ${tn}`} />
      </div>
      <p className="mt-3 text-sm">
        The test flags <strong className="tabular-nums">{flagged}</strong> people. Of those,{" "}
        <strong className="tabular-nums">{fp}</strong> are honest, which is{" "}
        <strong className="tabular-nums">{Math.round(shareInnocent * 100)}%</strong> of everyone flagged.
      </p>
    </Frame>
  );
}

function Key({ colour, text }: { colour: string; text: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="inline-block h-3 w-3 rounded-full" style={{ background: colour }} />
      {text}
    </span>
  );
}
