"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, rng } from "../shared";

type Mode = "none" | "punish" | "anti";
const MODES: Record<Mode, string> = {
  none: "No punishment",
  punish: "Punishment allowed",
  anti: "Punishment, with an antisocial punisher",
};
const ROUNDS = 10;
const ENDOW = 20;
const MULT = 1.6;
const FINE = 3;
const W = 640;
const H = 250;
const PAD = { l: 40, r: 16, t: 14, b: 36 };
const clamp = (v: number) => Math.max(0, Math.min(ENDOW, v));

type Round = { my: number; agents: number[]; fineMe: number; earn: number };

// Illustrative simulation, not data. Three scripted players react to the group.
// Without punishment they give a bit less than the others did, so giving drifts down.
// With punishment, anyone below the group average is fined and raises their giving.
// In the antisocial version the lowest giver never improves and fines anyone who gives
// much more than it does, and the others back off when fined.
function playGame(mode: Mode, mine: number[]): Round[] {
  const rand = rng(7);
  let ag = [14, 10, 6];
  const out: Round[] = [];
  for (const my of mine) {
    const c = [my, ...ag];
    const sum = c.reduce((a, b) => a + b, 0);
    const avg = sum / 4;
    const social = c.map((x) => (mode !== "none" && x < avg - 0.5 ? Math.round((avg - x) * 0.6) : 0));
    const anti = c.map((x, i) => (mode === "anti" && i !== 3 && x > c[3] + 2 ? Math.round((x - c[3]) * 0.3) : 0));
    const fineMe = social[0] + anti[0];
    out.push({ my, agents: ag, fineMe, earn: ENDOW - my + (MULT * sum) / 4 - FINE * fineMe });
    ag = ag.map((x, i) => {
      const others = (sum - x) / 3;
      const s = social[i + 1];
      const an = anti[i + 1];
      const noise = rand() - 0.5;
      if (mode === "none") return clamp(x + 0.6 * (0.7 * others - x) - 0.8 + noise);
      if (mode === "punish") return clamp(x + 0.6 * (others + 2 - x) + 1.2 * s + noise);
      if (i === 2) return clamp(x - 0.5 + noise);
      return clamp(x + 0.6 * (0.85 * others - x) + 1.2 * s - 1.2 * an + noise);
    });
  }
  return out;
}

const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;

export function PublicGoodsPunishment() {
  const [mode, setMode] = useState<Mode>("none");
  const [mine, setMine] = useState<number[]>([]);
  const [give, setGive] = useState(10);
  const [ghost, setGhost] = useState<{ mode: Mode; avgs: number[] } | null>(null);
  const rounds = useMemo(() => playGame(mode, mine), [mode, mine]);
  const done = rounds.length >= ROUNDS;
  const avgs = rounds.map((r) => mean(r.agents));
  const total = rounds.reduce((s, r) => s + r.earn, 0);
  const last = rounds[rounds.length - 1];

  const x = (k: number) => PAD.l + (k / (ROUNDS - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / ENDOW) * (H - PAD.t - PAD.b);
  const line = (vals: number[]) => vals.map((v, k) => `${x(k)},${y(v)}`).join(" ");

  function restart(next: Mode) {
    if (done) setGhost({ mode, avgs });
    setMode(next);
    setMine([]);
  }

  return (
    <Frame
      title="Try it: a public goods game"
      caption="A simulation, not real data. The three other players follow simple scripted rules built to show the pattern reported by Fehr and Gächter (2002) and by Herrmann and colleagues (2008). The amounts and rates are invented for illustration."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <Pill key={m} active={mode === m} onClick={() => restart(m)}>
            {MODES[m]}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        Each round, you and three others each get {ENDOW} tokens. Whatever goes into the shared pot is multiplied by {MULT} and split equally among all four, whoever paid in. You keep what you do not put in.
        {mode !== "none" && ` After each round, the other players can fine anyone, including you; each fine point costs the person fined ${FINE} tokens. In this simplified version you cannot fine anyone yourself.`}
      </p>
      <div className="mt-3">
        <Slider label="Your contribution" value={give} min={0} max={ENDOW} step={1} onChange={setGive} format={(v) => `${v} tokens`} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <button
          type="button"
          disabled={done}
          onClick={() => setMine((m) => [...m, give])}
          className="rounded-md border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40"
        >
          Play round {Math.min(rounds.length + 1, ROUNDS)}
        </button>
        <button
          type="button"
          disabled={done}
          onClick={() => setMine((m) => [...m, ...Array(ROUNDS - m.length).fill(give)])}
          className="rounded-md border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40"
        >
          Play the rest at {give}
        </button>
        <button type="button" onClick={() => restart(mode)} className="text-accent underline underline-offset-2">
          Restart
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          rounds.length === 0
            ? `Empty chart of contributions over ${ROUNDS} rounds, mode: ${MODES[mode]}.`
            : `${MODES[mode]}: after ${rounds.length} rounds the other players' average contribution is ${avgs[avgs.length - 1].toFixed(1)} of ${ENDOW} tokens, ${avgs[avgs.length - 1] < avgs[0] ? "down" : "up"} from ${avgs[0].toFixed(1)} in round 1.`
        }
      >
        {[0, 5, 10, 15, 20].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {Array.from({ length: ROUNDS }, (_, k) => (
          <text key={k} x={x(k)} y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            {k + 1}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 3} textAnchor="middle" fontSize="11" fill={C.soft}>
          round
        </text>
        {ghost && <polyline fill="none" stroke={C.soft} strokeWidth="2" strokeDasharray="5 4" points={line(ghost.avgs)} />}
        {avgs.length > 0 && <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={line(avgs)} />}
        {avgs.map((v, k) => (
          <circle key={`a${k}`} cx={x(k)} cy={y(v)} r="3.5" fill={C.a} />
        ))}
        {rounds.map((r, k) => (
          <rect key={`m${k}`} x={x(k) - 4} y={y(r.my) - 4} width="8" height="8" fill={C.b} />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.a }} />
          Other players&apos; average contribution
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-2" style={{ background: C.b }} />
          Your contribution
        </span>
        {ghost && <span className="text-muted">Dashed: your last finished game ({MODES[ghost.mode]})</span>}
      </div>
      <p className="mt-2 text-sm">
        Round {rounds.length} of {ROUNDS}. Your earnings so far: <strong className="tabular-nums">{total.toFixed(1)} tokens</strong>
        {last && mode !== "none" && (
          <span className="text-muted"> · last round you were fined {last.fineMe} point{last.fineMe === 1 ? "" : "s"}</span>
        )}
      </p>
    </Frame>
  );
}
