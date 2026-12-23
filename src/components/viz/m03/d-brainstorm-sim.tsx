"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, rng } from "../shared";

const T = 600; // a 10-minute session, in seconds
const W = 640;
const H = 240;
const PAD = { l: 44, r: 12, t: 12, b: 34 };
const RATE = 3; // ideas per person per minute, invented
const MEMORY = 20; // seconds an unspoken idea is held before it is lost, invented

// Illustrative model of production blocking only. Every person has ideas at random
// moments. Working alone, every idea is written down. In a group, only one person can
// speak at a time, each idea takes some seconds to say, and an idea that waits too
// long for a turn is forgotten.
function simulate(n: number, sayTime: number, seed: number) {
  const rand = rng(seed);
  const p = RATE / 60;
  const queues: number[][] = Array.from({ length: n }, () => []);
  let busyUntil = 0;
  let alone = 0;
  let group = 0;
  let lost = 0;
  const aloneLine: [number, number][] = [[0, 0]];
  const groupLine: [number, number][] = [[0, 0]];
  for (let t = 1; t <= T; t++) {
    for (let k = 0; k < n; k++) {
      if (rand() < p) {
        alone++;
        queues[k].push(t);
      }
      while (queues[k].length && t - queues[k][0] > MEMORY) {
        queues[k].shift();
        lost++;
      }
    }
    if (t >= busyUntil) {
      let who = -1;
      for (let k = 0; k < n; k++) if (queues[k].length && (who < 0 || queues[k][0] < queues[who][0])) who = k;
      if (who >= 0) {
        queues[who].shift();
        group++;
        busyUntil = t + sayTime;
      }
    }
    if (t % 10 === 0) {
      aloneLine.push([t, alone]);
      groupLine.push([t, group]);
    }
  }
  return { alone, group, lost, aloneLine, groupLine };
}

export function CreativityBrainstormSim() {
  const [n, setN] = useState(4);
  const [sayTime, setSayTime] = useState(5);
  const [seed, setSeed] = useState(7);
  const r = useMemo(() => simulate(n, sayTime, seed), [n, sayTime, seed]);
  const maxY = Math.max(10, r.alone);
  const x = (t: number) => PAD.l + (t / T) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / maxY) * (H - PAD.t - PAD.b);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * maxY));
  const share = r.alone ? Math.round((r.group / r.alone) * 100) : 100;

  return (
    <Frame
      title="Model: why talking in turns costs ideas"
      caption="An illustrative model, not data from any study. Each simulated person has about 3 ideas a minute and forgets an unspoken idea after 20 seconds; those numbers are invented. It shows one mechanism, production blocking. Real groups lose ideas for more than this one reason."
    >
      <div className="space-y-2">
        <Slider label="People in the group" value={n} min={1} max={8} step={1} onChange={setN} />
        <Slider label="Seconds to say one idea" value={sayTime} min={2} max={10} step={1} onChange={setSayTime} format={(v) => `${v} s`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Ideas over a 10-minute session for ${n} people. Working alone and pooled: ${r.alone} ideas. Talking as a group: ${r.group} ideas, ${share}% of the pooled total.`}
      >
        {ticks.map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((m) => (
          <text key={m} x={x(m * 60)} y={H - 12} textAnchor={m === 10 ? "end" : m === 0 ? "start" : "middle"} fontSize="11" fill={C.soft}>
            {m === 0 ? "start" : `${m} min`}
          </text>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={r.aloneLine.map(([t, v]) => `${x(t)},${y(v)}`).join(" ")} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={r.groupLine.map(([t, v]) => `${x(t)},${y(v)}`).join(" ")} />
        <text x={x(T) - 4} y={y(r.alone) - 6} textAnchor="end" fontSize="11" fill={C.a}>
          alone, then pooled
        </text>
        <text x={x(T) - 4} y={y(r.group) + 16} textAnchor="end" fontSize="11" fill={C.b}>
          real group
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Pooled individuals: <strong className="tabular-nums">{r.alone}</strong> · Group: <strong className="tabular-nums">{r.group}</strong>
          <span className="text-muted"> ({share}% of pooled; {r.lost} forgotten while waiting)</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run again
        </button>
      </div>
    </Frame>
  );
}
