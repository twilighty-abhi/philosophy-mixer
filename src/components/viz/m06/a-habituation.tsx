"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

type Trial = { kind: "same" | "test"; look: number; novelty: number };

const W = 640;
const H = 230;
const PAD = { l: 44, r: 12, t: 14, b: 34 };
const MAX_LOOK = 16;
const MAX_TRIALS = 14;

// Illustrative model, not fitted to data. Interest in a repeated picture decays with each
// repetition. A new picture brings interest back in proportion to how different it is, but
// only once the difference passes a small threshold the simulated baby can detect.
function lookFor(habCount: number, kind: "same" | "test", novelty: number, noise: number) {
  const current = 1.5 + 11 * Math.exp(-0.38 * habCount);
  if (kind === "same") return Math.max(0.5, current + noise);
  const seen = Math.max(0, Math.min(1, (novelty - 0.15) / 0.6));
  return Math.max(0.5, current + (12.5 - current) * seen + noise);
}

function Picture({ novelty, x, y, size }: { novelty: number; x: number; y: number; size: number }) {
  // novelty 0 = a circle; 1 = a square
  const r = (size / 2) * (1 - novelty);
  return <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={r} fill={C.a} opacity={0.85} />;
}

export function InfantHabituation() {
  const [trials, setTrials] = useState<Trial[]>([]);
  const [novelty, setNovelty] = useState(0.5);
  const [seed, setSeed] = useState(7);
  const noise = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: MAX_TRIALS }, () => gauss(r) * 0.6);
  }, [seed]);

  const habCount = trials.filter((t) => t.kind === "same").length;
  const firstThree = trials.filter((t) => t.kind === "same").slice(0, 3);
  const criterion = firstThree.length === 3 ? (firstThree.reduce((s, t) => s + t.look, 0) / 3) * 0.5 : null;
  const lastSame = [...trials].reverse().find((t) => t.kind === "same");
  const habituated = criterion !== null && lastSame !== undefined && lastSame.look <= criterion;
  const last = trials[trials.length - 1];
  const full = trials.length >= MAX_TRIALS;

  function add(kind: "same" | "test") {
    if (full) return;
    const look = lookFor(habCount, kind, novelty, noise[trials.length]);
    setTrials((t) => [...t, { kind, look, novelty: kind === "same" ? 0 : novelty }]);
  }

  const bw = (W - PAD.l - PAD.r) / MAX_TRIALS;
  const y = (v: number) => PAD.t + (1 - v / MAX_LOOK) * (H - PAD.t - PAD.b);

  let verdict = "Show the same picture a few times and watch looking time fall.";
  if (last?.kind === "test") {
    const before = lastSame?.look ?? last.look;
    verdict =
      last.look > before * 1.6
        ? "Looking bounced back. In a real study this recovery is the evidence that the baby can tell the two pictures apart."
        : "Hardly any recovery. Either the baby cannot tell the pictures apart, or it was not bored of the first one yet, which is why studies habituate first.";
  } else if (habituated) {
    verdict = "Looking has fallen to half its starting level, the rule this model uses for 'habituated'. Now try the test picture.";
  }

  return (
    <Frame
      title="Try it: a habituation experiment"
      caption="An illustrative model, not real data. It shows the logic of the method: boredom with a repeated picture, then a bounce back of attention to something the baby can tell is new. The habituation rule and the detection threshold here are invented for the demonstration."
    >
      <div className="flex flex-wrap items-center gap-4">
        <svg viewBox="0 0 180 80" className="w-40" role="img" aria-label={`Familiar picture: a circle. Test picture: a shape ${Math.round(novelty * 100)}% of the way from circle to square.`}>
          <Picture novelty={0} x={45} y={40} size={50} />
          <text x={45} y={77} textAnchor="middle" fontSize="10" fill={C.soft}>
            familiar
          </text>
          <Picture novelty={novelty} x={135} y={40} size={50} />
          <text x={135} y={77} textAnchor="middle" fontSize="10" fill={C.soft}>
            test
          </text>
        </svg>
        <div className="min-w-60 flex-1">
          <Slider label="How different is the test picture?" value={novelty} min={0} max={1} step={0.05} onChange={setNovelty} format={(v) => `${Math.round(v * 100)}%`} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <button type="button" disabled={full} onClick={() => add("same")} className="rounded-lg border border-line px-3 py-1.5 hover:border-foreground/40 disabled:opacity-40">
          Show familiar picture
        </button>
        <button type="button" disabled={full || trials.length === 0} onClick={() => add("test")} className="rounded-lg border border-line px-3 py-1.5 hover:border-foreground/40 disabled:opacity-40">
          Show test picture
        </button>
        <button
          type="button"
          onClick={() => {
            setTrials([]);
            setSeed((s) => s + 1);
          }}
          className="text-accent underline underline-offset-2"
        >
          New baby
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          trials.length
            ? `Looking time on ${trials.length} trials: ${trials.map((t, i) => `trial ${i + 1} ${t.kind === "same" ? "familiar" : "test"} ${t.look.toFixed(1)} seconds`).join(", ")}.`
            : "No trials yet."
        }
      >
        {[0, 4, 8, 12, 16].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}s
            </text>
          </g>
        ))}
        {criterion !== null && (
          <g>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(criterion)} y2={y(criterion)} stroke={C.soft} strokeDasharray="5 4" />
            <text x={W - PAD.r} y={y(criterion) - 5} textAnchor="end" fontSize="11" fill={C.soft}>
              half of starting level
            </text>
          </g>
        )}
        {trials.map((t, i) => (
          <g key={i}>
            <rect x={PAD.l + i * bw + 4} y={y(t.look)} width={bw - 8} height={H - PAD.b - y(t.look)} rx="3" fill={t.kind === "same" ? C.a : C.b} />
            <text x={PAD.l + i * bw + bw / 2} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
              {i + 1}
            </text>
          </g>
        ))}
        {trials.length === 0 && (
          <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="13" fill={C.soft}>
            Press “Show familiar picture” to start
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> familiar picture
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> test picture
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {verdict}
      </p>
    </Frame>
  );
}
