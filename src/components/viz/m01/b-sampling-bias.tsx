"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

// Illustrative model, not data. 1,000 students sit in a lecture hall, 25 rows deep.
// Students nearer the front are more likely to have done the reading.
const COLS = 40;
const ROWS = 25;
const N = COLS * ROWS;

type Person = { col: number; row: number; trait: boolean };

function makeHall(): Person[] {
  const r = rng(7);
  const people: Person[] = [];
  for (let row = 0; row < ROWS; row++)
    for (let col = 0; col < COLS; col++) people.push({ col, row, trait: r() < 0.8 - (0.6 * row) / (ROWS - 1) });
  return people;
}

const HALL = makeHall();
const TRUE = HALL.filter((p) => p.trait).length / N;

// Random: everyone equally likely. Convenience: people near the front (easy to reach) are far more likely.
function draw(method: "random" | "convenience", n: number, seed: number) {
  const r = rng(seed);
  const keyed = HALL.map((p, i) => {
    const w = method === "random" ? 1 : Math.exp(-p.row / 3);
    return { i, k: Math.pow(r(), 1 / w) };
  });
  keyed.sort((a, b) => b.k - a.k);
  return keyed.slice(0, n).map((x) => x.i);
}

const share = (idx: number[]) => idx.filter((i) => HALL[i].trait).length / idx.length;

const HW = 640;
const HH = 250;
const BINS = 50;

export function SamplingBias() {
  const [method, setMethod] = useState<"random" | "convenience">("random");
  const [n, setN] = useState(50);
  const [seed, setSeed] = useState(1);

  const sample = useMemo(() => draw(method, n, seed), [method, n, seed]);
  const chosen = useMemo(() => new Set(sample), [sample]);
  const est = share(sample);

  const repeats = useMemo(() => {
    const out = { random: [] as number[], convenience: [] as number[] };
    for (let s = 0; s < 100; s++) {
      out.random.push(share(draw("random", n, 1000 + s)));
      out.convenience.push(share(draw("convenience", n, 5000 + s)));
    }
    return out;
  }, [n]);

  const hist = (vals: number[]) => {
    const h = new Array(BINS).fill(0);
    for (const v of vals) h[Math.min(BINS - 1, Math.floor(v * BINS))]++;
    return h;
  };
  const hr = hist(repeats.random);
  const hc = hist(repeats.convenience);
  const maxH = Math.max(...hr, ...hc, 1);
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

  const cell = (HW - 20) / COLS;
  const PAD = { l: 30, r: 14, t: 10, b: 30 };
  const bx = (v: number) => PAD.l + v * (HW - PAD.l - PAD.r);
  const by = (c: number) => PAD.t + (1 - c / maxH) * (HH - PAD.t - PAD.b);
  const bw = (HW - PAD.l - PAD.r) / BINS;

  return (
    <Frame
      title="Try it: random samples versus convenience samples"
      caption={`A simulation, not real data. In this made-up hall, ${pct(TRUE)} of all 1,000 students have done the reading, and students near the front are more likely to have done it. A bigger sample tightens both piles of estimates, but only the random sample's pile sits on the true value. Bigger samples shrink chance error; they do not remove bias.`}
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={method === "random"} onClick={() => setMethod("random")}>
          Random sample: everyone equally likely
        </Pill>
        <Pill active={method === "convenience"} onClick={() => setMethod("convenience")}>
          Convenience sample: whoever is near the front
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Sample size" value={n} min={10} max={400} step={10} onChange={setN} />
      </div>
      <svg
        viewBox={`0 0 ${HW} ${ROWS * cell + 28}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`A hall of 1,000 students with the front at the top. ${n} students are picked by ${method} sampling; ${pct(est)} of them have done the reading, against ${pct(TRUE)} of the whole hall.`}
      >
        <text x={HW / 2} y={11} textAnchor="middle" fontSize="11" fill={C.soft}>
          front of the hall
        </text>
        {HALL.map((p, i) => (
          <circle
            key={i}
            cx={10 + p.col * cell + cell / 2}
            cy={22 + p.row * cell + cell / 2}
            r={chosen.has(i) ? cell * 0.42 : cell * 0.22}
            fill={p.trait ? C.good : C.soft}
            opacity={chosen.has(i) ? 1 : 0.35}
          />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          This sample: <strong className="tabular-nums">{pct(est)}</strong> have done the reading. Whole hall:{" "}
          <strong className="tabular-nums">{pct(TRUE)}</strong>.
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Draw another sample
        </button>
      </div>
      <p className="mt-4 text-sm font-semibold">Now repeat each method 100 times at this sample size</p>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Random: average estimate {pct(mean(repeats.random))}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Convenience: average estimate {pct(mean(repeats.convenience))}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${HW} ${HH}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Estimates from 100 samples of ${n} by each method. Random samples average ${pct(mean(repeats.random))}; convenience samples average ${pct(mean(repeats.convenience))}; the true value is ${pct(TRUE)}.`}
      >
        <line x1={PAD.l} x2={HW - PAD.r} y1={HH - PAD.b} y2={HH - PAD.b} stroke={C.grid} />
        {[0, 0.2, 0.4, 0.6, 0.8, 1].map((g) => (
          <text key={g} x={bx(g)} y={HH - 12} textAnchor={g === 0 ? "start" : g === 1 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {pct(g)}
          </text>
        ))}
        {hr.map((c, i) =>
          c ? <rect key={`r${i}`} x={bx(i / BINS) + 1} y={by(c)} width={bw - 2} height={HH - PAD.b - by(c)} fill={C.a} opacity="0.75" /> : null,
        )}
        {hc.map((c, i) =>
          c ? <rect key={`c${i}`} x={bx(i / BINS) + 1} y={by(c)} width={bw - 2} height={HH - PAD.b - by(c)} fill={C.b} opacity="0.75" /> : null,
        )}
        <line x1={bx(TRUE)} x2={bx(TRUE)} y1={PAD.t} y2={HH - PAD.b} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={bx(TRUE) + 6} y={PAD.t + 10} fontSize="11" fill="currentColor">
          true value
        </text>
      </svg>
    </Frame>
  );
}
