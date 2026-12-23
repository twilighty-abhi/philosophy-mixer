"use client";

import { useState } from "react";
import { C, Frame, rng } from "../shared";

// Eight "metronome" tempos, in beats per minute. Each is shown twice, in two different orders.
const TEMPOS = [48, 66, 80, 96, 112, 132, 150, 176];

function order(seed: number) {
  const r = rng(seed);
  const idx = TEMPOS.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
const ROUNDS = [order(7), order(31)];
const W = 320;
const H = 300;
const PAD = 44;

export function IntrospectionRetest() {
  const [ratings, setRatings] = useState<(number | null)[][]>([TEMPOS.map(() => null), TEMPOS.map(() => null)]);
  const [step, setStep] = useState(0); // 0..15 while rating, 16 = finished
  const round = step < TEMPOS.length ? 0 : 1;
  const pos = step % TEMPOS.length;
  const finished = step >= TEMPOS.length * 2;
  const item = finished ? null : ROUNDS[round][pos];
  const bpm = item === null ? 60 : TEMPOS[item];

  function rate(v: number) {
    if (item === null) return;
    setRatings((r) => r.map((row, ri) => (ri === round ? row.map((x, i) => (i === item ? v : x)) : row)));
    setStep((s) => s + 1);
  }

  const pairs = TEMPOS.map((_, i) => [ratings[0][i], ratings[1][i]] as const).filter(
    (p): p is readonly [number, number] => p[0] !== null && p[1] !== null,
  );
  const same = pairs.filter(([a, b]) => a === b).length;
  const offByTwo = pairs.filter(([a, b]) => Math.abs(a - b) >= 2).length;
  const sx = (v: number) => PAD + ((v - 1) / 4) * (W - PAD - 16);
  const sy = (v: number) => H - PAD - ((v - 1) / 4) * (H - PAD - 16);

  return (
    <Frame
      title="Try it: be one of Wundt's observers"
      caption="Your own ratings, not study data. The pulse rates are arbitrary. The point is the method: a controlled stimulus, a trained-sounding question, repeated trials, and a report that only you can check."
    >
      {!finished && (
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-muted">
            Round {round + 1} of 2 · pulse {pos + 1} of {TEMPOS.length}
          </p>
          <svg viewBox="0 0 120 120" className="h-32 w-32" role="img" aria-label={`A circle pulsing at ${bpm} beats per minute`}>
            <circle key={`${step}`} cx="60" cy="60" r="30" fill={C.a}>
              <animate attributeName="r" values="22;44;22" dur={`${60 / bpm}s`} repeatCount="indefinite" />
            </circle>
          </svg>
          <p className="text-center text-sm font-medium">Watch for a few beats. How much tension or strain does this rhythm make you feel?</p>
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Rate tension from 1 to 5">
            {[1, 2, 3, 4, 5].map((v) => (
              <button key={v} type="button" className="w-24 rounded-lg border border-line px-3 py-2 text-sm hover:border-foreground/40" onClick={() => rate(v)}>
                {v}
                <span className="block text-xs text-muted">{v === 1 ? "none" : v === 5 ? "a lot" : " "}</span>
              </button>
            ))}
          </div>
          {round === 1 && pos === 0 && <p className="text-sm text-muted">Same eight pulses again, in a new order.</p>}
        </div>
      )}

      {finished && (
        <div className="grid items-center gap-4 sm:grid-cols-[320px_1fr]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full max-w-xs"
            role="img"
            aria-label={`Scatter of your first and second ratings for the same eight pulses. ${same} of ${pairs.length} matched exactly; ${offByTwo} differed by two or more points.`}
          >
            {[1, 2, 3, 4, 5].map((v) => (
              <g key={v}>
                <line x1={sx(v)} x2={sx(v)} y1={16} y2={H - PAD} stroke={C.grid} />
                <line x1={PAD} x2={W - 16} y1={sy(v)} y2={sy(v)} stroke={C.grid} />
                <text x={sx(v)} y={H - PAD + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
                  {v}
                </text>
                <text x={PAD - 10} y={sy(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {v}
                </text>
              </g>
            ))}
            <line x1={sx(1)} y1={sy(1)} x2={sx(5)} y2={sy(5)} stroke={C.soft} strokeDasharray="4 4" />
            <text x={(W + PAD) / 2} y={H - 8} textAnchor="middle" fontSize="12" fill="currentColor">
              First rating
            </text>
            <text x={14} y={(H - PAD) / 2} textAnchor="middle" fontSize="12" fill="currentColor" transform={`rotate(-90 14 ${(H - PAD) / 2})`}>
              Second rating
            </text>
            {pairs.map(([a, b], i) => (
              <circle key={i} cx={sx(a) + ((i % 3) - 1) * 6} cy={sy(b) + ((i % 2) * 2 - 1) * 4} r="6" fill={a === b ? C.good : C.b} opacity="0.85" />
            ))}
          </svg>
          <div className="space-y-2 text-sm">
            <p>
              <strong>{same}</strong> of {pairs.length} pulses got the same rating both times. <strong>{offByTwo}</strong> moved by two
              points or more. Green dots sit on the diagonal, where the two ratings agree.
            </p>
            <p>Now ask the questions Wundt&apos;s critics asked:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>When your two ratings differ, which one was the true report of your experience?</li>
              <li>If another observer gave the same pulse a 2 and you gave it a 4, how could anyone settle who was right?</li>
              <li>Did your rating come from the feeling itself, or from noticing the speed and guessing what &quot;tense&quot; should mean?</li>
            </ul>
            <button
              type="button"
              className="text-accent underline underline-offset-2"
              onClick={() => {
                setRatings([TEMPOS.map(() => null), TEMPOS.map(() => null)]);
                setStep(0);
              }}
            >
              Start again
            </button>
          </div>
        </div>
      )}
    </Frame>
  );
}
