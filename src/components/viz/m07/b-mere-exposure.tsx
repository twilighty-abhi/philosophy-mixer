"use client";

import { useEffect, useMemo, useState } from "react";
import { C, Frame, rng } from "../shared";

// A small mere exposure experiment on the learner. Five abstract shapes are flashed 0, 1, 3, 6
// and 10 times in a shuffled order; the learner then rates each one. The result is the
// learner's own data, five ratings, so it is very noisy.
const COUNTS = [0, 1, 3, 6, 10];
const SHOW_MS = 700;
const GAP_MS = 250;

function shuffle<T>(xs: T[], rand: () => number) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeGlyph(rand: () => number) {
  const pts = Array.from({ length: 5 }, () => [15 + rand() * 70, 15 + rand() * 70]);
  const poly = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
  const cx = 25 + rand() * 50;
  const cy = 25 + rand() * 50;
  const r = 6 + rand() * 10;
  const l = [10 + rand() * 80, 10 + rand() * 80, 10 + rand() * 80, 10 + rand() * 80];
  return { poly, cx, cy, r, l };
}

function Glyph({ g, size = 120 }: { g: ReturnType<typeof makeGlyph>; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <path d={g.poly} fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={g.cx} cy={g.cy} r={g.r} fill="currentColor" opacity={0.8} />
      <line x1={g.l[0]} y1={g.l[1]} x2={g.l[2]} y2={g.l[3]} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

type Phase = "ready" | "watch" | "rate" | "done";

export function MereExposureLab() {
  const [seed, setSeed] = useState(1);
  const [phase, setPhase] = useState<Phase>("ready");
  const [step, setStep] = useState(0);
  const [ratings, setRatings] = useState<Record<number, number>>({});

  const setup = useMemo(() => {
    const rand = rng(seed * 7919);
    const glyphs = COUNTS.map(() => makeGlyph(rand));
    const counts = shuffle(COUNTS, rand);
    const seq = shuffle(
      counts.flatMap((c, gi) => Array.from({ length: c }, () => gi)),
      rand,
    );
    const rateOrder = shuffle(
      COUNTS.map((_, i) => i),
      rand,
    );
    return { glyphs, counts, seq, rateOrder };
  }, [seed]);

  useEffect(() => {
    if (phase !== "watch") return;
    const t = setTimeout(
      () => {
        if (step + 1 >= setup.seq.length * 2) setPhase("rate");
        else setStep(step + 1);
      },
      step % 2 === 0 ? SHOW_MS : GAP_MS,
    );
    return () => clearTimeout(t);
  }, [phase, step, setup.seq.length]);

  const current = setup.rateOrder.find((gi) => ratings[gi] === undefined);

  function restart(newSeed: boolean) {
    if (newSeed) setSeed((s) => s + 1);
    setRatings({});
    setStep(0);
    setPhase(newSeed ? "ready" : "watch");
  }

  function rate(v: number) {
    if (current === undefined) return;
    const next = { ...ratings, [current]: v };
    setRatings(next);
    if (setup.rateOrder.every((gi) => next[gi] !== undefined)) setPhase("done");
  }

  // Results chart
  const W = 520;
  const H = 230;
  const PAD = { l: 44, r: 16, t: 16, b: 40 };
  const x = (c: number) => PAD.l + (c / 10) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((7 - v) / 6) * (H - PAD.t - PAD.b);
  const results = COUNTS.map((c) => {
    const gi = setup.counts.indexOf(c);
    return { c, gi, v: ratings[gi] };
  });

  return (
    <Frame
      title="Try it: a one-minute mere exposure experiment"
      caption="Your own data from five ratings, so expect a lot of noise: one person and five shapes cannot test the effect. In the research, averaged over many people and stimuli, liking tends to rise with exposure and can level off or fall with many repetitions (Montoya and colleagues 2017)."
    >
      {phase === "ready" && (
        <div className="text-sm">
          <p>
            You will see some abstract shapes flash up, one at a time, for about 20 seconds. Just watch. Do not try to memorise them. Afterwards you will rate how much you like each shape.
          </p>
          <button type="button" className="mt-3 rounded-md border border-line px-3 py-1 hover:border-foreground/40" onClick={() => restart(false)}>
            Start watching
          </button>
        </div>
      )}

      {phase === "watch" && (
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-40 w-40 items-center justify-center rounded-lg border border-line" aria-live="off">
            {step % 2 === 0 && <Glyph g={setup.glyphs[setup.seq[step / 2]]} />}
          </div>
          <p className="text-sm text-muted tabular-nums" aria-live="polite">
            Watching… {Math.floor(step / 2) + 1} of {setup.seq.length}
          </p>
        </div>
      )}

      {phase === "rate" && current !== undefined && (
        <div className="flex flex-col items-center gap-3">
          <Glyph g={setup.glyphs[current]} />
          <p className="text-sm">How much do you like this shape? (1 = not at all, 7 = very much)</p>
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Liking rating from 1 to 7">
            {[1, 2, 3, 4, 5, 6, 7].map((v) => (
              <button key={v} type="button" className="h-9 w-9 rounded-md border border-line tabular-nums hover:border-foreground/40" onClick={() => rate(v)}>
                {v}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted">
            Shape {Object.keys(ratings).length + 1} of {COUNTS.length}
          </p>
        </div>
      )}

      {phase === "done" && (
        <div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={`Your liking ratings by number of times each shape was shown: ${results.map((r) => `${r.c} times, rating ${r.v}`).join("; ")}.`}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={C.grid} />
                <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {v}
                </text>
              </g>
            ))}
            {COUNTS.map((c) => (
              <text key={c} x={x(c)} y={H - 20} textAnchor="middle" fontSize="11" fill={C.soft}>
                {c}
              </text>
            ))}
            <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
              times the shape was shown
            </text>
            <polyline fill="none" stroke={C.a} strokeWidth={2} points={results.map((r) => `${x(r.c)},${y(r.v ?? 4)}`).join(" ")} />
            {results.map((r) => (
              <circle key={r.c} cx={x(r.c)} cy={y(r.v ?? 4)} r={5} fill={C.a} />
            ))}
          </svg>
          <div className="mt-2 flex flex-wrap items-end justify-center gap-4">
            {results.map((r) => (
              <div key={r.c} className="flex flex-col items-center text-xs text-muted">
                <Glyph g={setup.glyphs[r.gi]} size={48} />
                <span>
                  shown {r.c}× · rated {r.v}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-sm">
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => restart(true)}>
              Try again with new shapes
            </button>
          </div>
        </div>
      )}
    </Frame>
  );
}
