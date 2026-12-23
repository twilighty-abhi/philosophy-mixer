"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative simulation, not data. A searcher views up to 30 flats one at a time. Each flat has a
// hidden quality score (normal around 50, clipped to 0-100) and each viewing costs points.
// Satisficer: stop at the first flat whose quality meets the aspiration level (or take the last one).
// Maximiser: view all 30 and take the best, paying for every viewing.

const N = 30;
const RUNS = 1500;
const W = 640;
const H = 260;
const PAD = { l: 44, r: 14, t: 14, b: 36 };

function makeWorlds(sd: number, seed: number) {
  const r = rng(seed);
  return Array.from({ length: RUNS }, () =>
    Array.from({ length: N }, () => Math.max(0, Math.min(100, 50 + sd * gauss(r)))),
  );
}

function satisfice(flats: number[], aspiration: number) {
  for (let i = 0; i < flats.length; i++) if (flats[i] >= aspiration) return { q: flats[i], viewed: i + 1 };
  return { q: flats[flats.length - 1], viewed: flats.length };
}

export function Satisficing() {
  const [sd, setSd] = useState(20);
  const [cost, setCost] = useState(2);
  const [aspiration, setAspiration] = useState(65);
  const [example, setExample] = useState(0);

  const worlds = useMemo(() => makeWorlds(sd, 7), [sd]);

  // Average quality and number of viewings for each aspiration level depend only on the flats,
  // so they are computed once per environment; the viewing cost is applied afterwards.
  const base = useMemo(() => {
    const levels: { a: number; q: number; viewed: number }[] = [];
    for (let a = 0; a <= 100; a += 2) {
      let q = 0;
      let views = 0;
      for (const w of worlds) {
        const s = satisfice(w, a);
        q += s.q;
        views += s.viewed;
      }
      levels.push({ a, q: q / RUNS, viewed: views / RUNS });
    }
    let best = 0;
    for (const w of worlds) best += Math.max(...w);
    return { levels, maxQuality: best / RUNS };
  }, [worlds]);

  const curve = base.levels.map((l) => ({ a: l.a, viewed: l.viewed, score: l.q - cost * l.viewed }));
  const maxQuality = base.maxQuality;
  const maxScore = maxQuality - cost * N;

  const current = curve.reduce((p, c) => (Math.abs(c.a - aspiration) < Math.abs(p.a - aspiration) ? c : p));
  const bestLevel = curve.reduce((p, c) => (c.score > p.score ? c : p));

  const yMin = -40;
  const yMax = 100;
  const x = (a: number) => PAD.l + (a / 100) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((yMax - Math.max(yMin, Math.min(yMax, v))) / (yMax - yMin)) * (H - PAD.t - PAD.b);

  const run = worlds[example % RUNS];
  const ex = satisfice(run, aspiration);

  return (
    <Frame
      title="Try it: hunting for a flat"
      caption="An illustrative simulation, not data from a study. It averages 1,500 imaginary searches through 30 flats. Change the cost of each viewing and how varied the flats are, and watch which aspiration level works best and whether checking everything still pays."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">The flats on offer:</span>
        <Pill active={sd === 8} onClick={() => setSd(8)}>
          Much the same
        </Pill>
        <Pill active={sd === 20} onClick={() => setSd(20)}>
          Quite varied
        </Pill>
        <Pill active={sd === 35} onClick={() => setSd(35)}>
          Wildly varied
        </Pill>
      </div>
      <div className="mt-3 space-y-1">
        <Slider label="Cost of each viewing" value={cost} min={0} max={5} step={0.5} onChange={setCost} format={(v) => `${v} pts`} />
        <Slider label="Your aspiration level" value={aspiration} min={0} max={100} step={2} onChange={setAspiration} format={(v) => `${v}`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average score for a satisficer at each aspiration level. At aspiration ${aspiration} the average score is ${current.score.toFixed(1)}. Looking at all 30 flats scores ${maxScore.toFixed(1)}.`}
      >
        {[-40, 0, 50, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {[0, 25, 50, 75, 100].map((a) => (
          <text key={a} x={x(a)} y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            {a}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 3} textAnchor="middle" fontSize="11" fill={C.soft}>
          aspiration level (stop at the first flat this good)
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(maxScore)} y2={y(maxScore)} stroke={C.b} strokeWidth="2" strokeDasharray="6 4" />
        <text x={W - PAD.r - 4} y={y(maxScore) - 6} textAnchor="end" fontSize="11" fill={C.b}>
          view all 30, take the best: {maxScore.toFixed(1)}
        </text>
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve.map((c) => `${x(c.a)},${y(c.score)}`).join(" ")} />
        <circle cx={x(current.a)} cy={y(current.score)} r="6" fill={C.a} />
        <line x1={x(bestLevel.a)} x2={x(bestLevel.a)} y1={y(bestLevel.score) + 8} y2={y(bestLevel.score) + 20} stroke={C.good} strokeWidth="2" />
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Your satisficing rule: average score <strong className="tabular-nums">{current.score.toFixed(1)}</strong> after viewing{" "}
          <strong className="tabular-nums">{current.viewed.toFixed(1)}</strong> flats on average.
        </p>
        <p>
          Viewing everything: best flat averages {maxQuality.toFixed(1)}, minus {(cost * N).toFixed(0)} in viewing costs ={" "}
          <strong className="tabular-nums">{maxScore.toFixed(1)}</strong>.
        </p>
        <p className="text-muted sm:col-span-2">
          Best aspiration level in this world: about {bestLevel.a} (green tick). Score = quality of the flat you take, minus the cost of every viewing.
        </p>
      </div>
      <div className="mt-4 border-t border-line pt-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">One example search with your aspiration level</span>
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setExample((e) => e + 1)}>
            Another search
          </button>
        </div>
        <svg
          viewBox="0 0 640 70"
          className="mt-2 w-full"
          role="img"
          aria-label={`Example search: stopped at flat ${ex.viewed} with quality ${Math.round(ex.q)}.`}
        >
          <line x1={10} x2={630} y1={60 - (aspiration / 100) * 50} y2={60 - (aspiration / 100) * 50} stroke={C.a} strokeDasharray="4 3" />
          {run.map((q, i) => {
            const cx = 10 + i * (620 / (N - 1));
            const seen = i < ex.viewed;
            const chosen = i === ex.viewed - 1;
            return (
              <rect
                key={i}
                x={cx - 7}
                y={60 - (q / 100) * 50}
                width={14}
                height={(q / 100) * 50}
                fill={chosen ? C.good : seen ? C.a : C.soft}
                fillOpacity={seen ? 0.85 : 0.25}
                rx={2}
              />
            );
          })}
        </svg>
        <p className="text-sm text-muted">
          Viewed {ex.viewed} flats and took one of quality {Math.round(ex.q)} (green). Faded bars are flats you never needed to see.
        </p>
      </div>
    </Frame>
  );
}
