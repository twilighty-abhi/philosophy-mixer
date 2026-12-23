"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

const TRUE = 412;
const GROUP = 12;
const BOX_W = 320;
const BOX_H = 180;
const SPREAD = 0.35;

// Illustrative model, not data. Each person's private guess is the truth times random
// lognormal error. In "discussion", people speak in turn and each shifts their stated
// answer towards the average of what has been said so far, by the influence weight.
function discuss(privateGuesses: number[], w: number) {
  const stated: number[] = [];
  for (const g of privateGuesses) {
    const prior = stated.length ? stated.reduce((a, b) => a + b, 0) / stated.length : g;
    stated.push((1 - w) * g + w * prior);
  }
  return stated;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const pctErr = (v: number) => Math.abs(v - TRUE) / TRUE;

export function IndependentJudgments({ title = "Try it: judge alone, then compare with a discussion" }: { title?: string }) {
  const [draft, setDraft] = useState("");
  const [mine, setMine] = useState<number | null>(null);
  const [w, setW] = useState(0.5);

  const dots = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: TRUE }, () => [6 + r() * (BOX_W - 12), 6 + r() * (BOX_H - 12)] as const);
  }, []);
  const others = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: GROUP - 1 }, () => TRUE * Math.exp(SPREAD * gauss(r)));
  }, []);

  // Average error over 1,000 simulated groups (no learner), for the current influence weight.
  const many = useMemo(() => {
    const r = rng(99);
    let ind = 0;
    let dis = 0;
    for (let k = 0; k < 1000; k++) {
      const g = Array.from({ length: GROUP }, () => TRUE * Math.exp(SPREAD * gauss(r)));
      ind += pctErr(mean(g));
      dis += pctErr(mean(discuss(g, w)));
    }
    return { ind: ind / 1000, dis: dis / 1000 };
  }, [w]);

  const group = mine === null ? null : [others[0], others[1], others[2], mine, ...others.slice(3)];
  const indAvg = group ? mean(group) : 0;
  const stated = group ? discuss(group, w) : [];
  const disAvg = group ? mean(stated) : 0;

  const SW = 640;
  const SH = 120;
  const sx = (v: number) => 20 + (Math.log(Math.max(100, Math.min(1500, v)) / 100) / Math.log(15)) * (SW - 40);

  return (
    <Frame
      title={title}
      caption="A simulation, not real data; the other eleven people are simulated. In the discussion, each person moves part of the way towards what earlier speakers said, so the first speaker's error spreads through the group. Independent judgements keep errors independent, so they cancel out more when averaged."
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,320px)_1fr]">
        <svg viewBox={`0 0 ${BOX_W} ${BOX_H}`} className="w-full rounded-lg border border-line" role="img" aria-label="A box of scattered dots to estimate. The exact count is revealed after you answer.">
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill={C.a} />
          ))}
        </svg>
        <div className="text-sm">
          <p>How many dots are in the box? Do not count them one by one: glance and guess, as you would in a quick meeting.</p>
          <form
            className="mt-3 flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const v = Number(draft);
              if (v > 0 && v < 100000) setMine(v);
            }}
          >
            <input
              type="number"
              min={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Your estimate of the number of dots"
              className="w-28 rounded border border-line bg-transparent px-2 py-1 font-mono"
            />
            <button type="submit" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40">
              Submit my estimate
            </button>
          </form>
          {mine !== null && (
            <p className="mt-3">
              There are <strong>{TRUE}</strong> dots. You were off by <strong className="tabular-nums">{Math.round(pctErr(mine) * 100)}%</strong>.
            </p>
          )}
        </div>
      </div>
      {group && (
        <>
          <div className="mt-4">
            <Slider label="How much each speaker is swayed by earlier ones" value={w} min={0} max={0.9} step={0.05} onChange={setW} format={(v) => `${Math.round(v * 100)}%`} />
          </div>
          <svg
            viewBox={`0 0 ${SW} ${SH}`}
            className="mt-3 w-full"
            role="img"
            aria-label={`Twelve estimates on a log scale. Independent average ${Math.round(indAvg)}, discussion average ${Math.round(disAvg)}, true value ${TRUE}.`}
          >
            <text x={20} y={14} fontSize="11" fill={C.soft}>
              Independent: private guesses
            </text>
            <text x={20} y={74} fontSize="11" fill={C.soft}>
              After discussion: what each person says
            </text>
            {group.map((g, i) => (
              <circle key={`a${i}`} cx={sx(g)} cy={34} r="5" fill={i === 3 ? C.b : C.a} opacity="0.85" />
            ))}
            {stated.map((g, i) => (
              <circle key={`b${i}`} cx={sx(g)} cy={94} r="5" fill={i === 3 ? C.b : C.a} opacity="0.85" />
            ))}
            <line x1={sx(TRUE)} x2={sx(TRUE)} y1={20} y2={110} stroke={C.good} strokeWidth="2" />
            <line x1={sx(indAvg)} x2={sx(indAvg)} y1={22} y2={46} stroke="currentColor" strokeWidth="2" />
            <line x1={sx(disAvg)} x2={sx(disAvg)} y1={82} y2={106} stroke="currentColor" strokeWidth="2" />
          </svg>
          <p className="mt-1 text-xs text-muted">Green line: the true count. Black ticks: each row&apos;s average. Orange dot: you. Scale runs from 100 to 1,500.</p>
          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg border border-line p-3">
              <div className="text-muted">This group</div>
              Independent average <strong className="tabular-nums">{Math.round(indAvg)}</strong> (off by {Math.round(pctErr(indAvg) * 100)}%). After discussion{" "}
              <strong className="tabular-nums">{Math.round(disAvg)}</strong> (off by {Math.round(pctErr(disAvg) * 100)}%).
            </div>
            <div className="rounded-lg border border-line p-3">
              <div className="text-muted">Across 1,000 simulated groups</div>
              Average error of the independent average <strong className="tabular-nums">{Math.round(many.ind * 100)}%</strong>; of the discussion average{" "}
              <strong className="tabular-nums">{Math.round(many.dis * 100)}%</strong>.
            </div>
          </div>
        </>
      )}
    </Frame>
  );
}
