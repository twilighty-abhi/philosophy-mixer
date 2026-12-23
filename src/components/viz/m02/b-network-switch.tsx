"use client";

import { useEffect, useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const BLOCKS = 6;
const BLOCK_S = 10;
const END = BLOCKS * BLOCK_S;
const DT = 0.25;
const W = 640;
const H = 220;
const PAD = { l: 44, r: 12, t: 12, b: 30 };

type Net = "dmn" | "sal" | "ctl";
const NETS: { id: Net; label: string; colour: string }[] = [
  { id: "dmn", label: "Default mode", colour: C.a },
  { id: "sal", label: "Salience", colour: C.good },
  { id: "ctl", label: "Frontoparietal control", colour: C.b },
];

// Illustrative model, not fitted to data. The salience trace bumps at each switch
// between rest and task; the default and control traces then drift (with a lag and
// smoothing, roughly like a slow scanner signal) towards a rest or task level.
function simulate(blocks: boolean[]) {
  const isTask = (t: number) => blocks[Math.min(BLOCKS - 1, Math.max(0, Math.floor(t / BLOCK_S)))];
  const switches: number[] = [];
  for (let i = 1; i < BLOCKS; i++) if (blocks[i] !== blocks[i - 1]) switches.push(i * BLOCK_S);
  const lag = 1.5;
  const tau = 2.5;
  let dmn = blocks[0] ? 0.25 : 0.8;
  let ctl = blocks[0] ? 0.85 : 0.25;
  const out: { t: number; dmn: number; sal: number; ctl: number }[] = [];
  for (let t = 0; t <= END + 1e-9; t += DT) {
    const task = isTask(Math.max(0, t - lag));
    dmn += ((task ? 0.25 : 0.8) - dmn) * (DT / tau);
    ctl += ((task ? 0.85 : 0.25) - ctl) * (DT / tau);
    let sal = 0.25;
    for (const s of switches) sal += 0.6 * Math.exp(-((t - s - 0.3) ** 2) / (2 * 1.1 ** 2));
    out.push({ t, dmn, sal: Math.min(1, sal), ctl });
  }
  return out;
}

const word = (v: number) => (v > 0.65 ? "high" : v > 0.4 ? "medium" : "low");

// Schematic side view of a left hemisphere, front to the left. Not to scale.
const NODES: { net: Net; x: number; y: number; name: string; medial?: boolean }[] = [
  { net: "dmn", x: 72, y: 100, name: "medial prefrontal cortex", medial: true },
  { net: "dmn", x: 222, y: 78, name: "posterior cingulate and precuneus", medial: true },
  { net: "dmn", x: 246, y: 112, name: "lateral parietal cortex" },
  { net: "dmn", x: 170, y: 148, name: "lateral temporal cortex" },
  { net: "sal", x: 128, y: 66, name: "dorsal anterior cingulate", medial: true },
  { net: "sal", x: 110, y: 128, name: "frontoinsular cortex" },
  { net: "ctl", x: 86, y: 58, name: "lateral prefrontal cortex" },
  { net: "ctl", x: 206, y: 50, name: "posterior parietal cortex" },
];
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [0, 3], [4, 5], [6, 7],
];

export function NetworkSwitch() {
  const [blocks, setBlocks] = useState<boolean[]>([false, true, false, true, true, false]);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const series = useMemo(() => simulate(blocks), [blocks]);
  const running = playing && t < END;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setT((v) => Math.min(END, v + DT)), 40);
    return () => clearInterval(id);
  }, [running]);

  const now = series[Math.min(series.length - 1, Math.round(t / DT))];
  const x = (s: number) => PAD.l + (s / END) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const blockNow = Math.min(BLOCKS - 1, Math.floor(t / BLOCK_S));
  const colourOf = (n: Net) => NETS.find((k) => k.id === n)!.colour;

  return (
    <Frame
      title="Rest versus task: three networks trading off"
      caption="An illustrative model, not real data. It shows the pattern reported in imaging studies: default network activity falls during goal-directed tasks and control network activity rises. The salience network's role as the switch is a proposal (Seeley, Menon), not settled fact."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Set each 10-second block:</span>
        {blocks.map((b, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Block ${i + 1}, ${i * BLOCK_S} to ${(i + 1) * BLOCK_S} seconds: ${b ? "task" : "rest"}. Click to switch.`}
            onClick={() => setBlocks((bs) => bs.map((v, j) => (j === i ? !v : v)))}
            className={`rounded-md border px-2 py-1 text-xs ${b ? "border-foreground bg-foreground text-background" : "border-line"}`}
          >
            {b ? "Task" : "Rest"}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill
          active={running}
          onClick={() => {
            if (running) setPlaying(false);
            else {
              if (t >= END) setT(0);
              setPlaying(true);
            }
          }}
        >
          {running ? "Pause" : "Play"}
        </Pill>
        <Pill onClick={() => setBlocks(Array(BLOCKS).fill(false))}>All rest</Pill>
        <Pill onClick={() => setBlocks([false, true, false, true, false, true])}>Alternate</Pill>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_1.6fr]">
        <svg
          viewBox="0 0 320 200"
          className="w-full"
          role="img"
          aria-label={`Schematic brain at ${t.toFixed(0)} seconds during ${blocks[blockNow] ? "task" : "rest"}. Default mode activity ${word(now.dmn)}, salience ${word(now.sal)}, control ${word(now.ctl)}.`}
        >
          <path
            d="M40,110 C34,60 92,24 162,24 C232,24 288,56 288,100 C288,128 272,146 248,150 C232,170 202,178 182,168 C160,180 120,178 100,164 C70,164 44,144 40,110 Z"
            fill="none"
            stroke={C.soft}
            strokeWidth="1.5"
          />
          <ellipse cx="250" cy="168" rx="26" ry="14" fill="none" stroke={C.grid} strokeWidth="1.5" />
          {LINKS.map(([a, b], i) => {
            const na = NODES[a];
            const nb = NODES[b];
            const level = now[na.net];
            return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke={colourOf(na.net)} strokeOpacity={0.15 + 0.6 * level} strokeWidth={1 + 2.5 * level} />;
          })}
          {NODES.map((n, i) => {
            const level = now[n.net];
            return (
              <g key={i}>
                <title>{`${n.name}${n.medial ? " (inner, midline surface)" : ""}`}</title>
                <circle cx={n.x} cy={n.y} r={6 + 8 * level} fill={colourOf(n.net)} fillOpacity={0.15 + 0.8 * level} stroke={colourOf(n.net)} strokeDasharray={n.medial ? "3 2" : undefined} />
              </g>
            );
          })}
          <text x="44" y="194" fontSize="10" fill={C.soft}>front</text>
          <text x="282" y="194" fontSize="10" fill={C.soft} textAnchor="end">back</text>
          <text x="160" y="194" fontSize="10" fill={C.soft} textAnchor="middle">dashed = midline surface</text>
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Activity of three networks over 60 seconds. Blocks: ${blocks.map((b) => (b ? "task" : "rest")).join(", ")}. Cursor at ${t.toFixed(0)} seconds.`}
        >
          {blocks.map((b, i) =>
            b ? <rect key={i} x={x(i * BLOCK_S)} y={PAD.t} width={x(BLOCK_S) - x(0)} height={H - PAD.t - PAD.b} fill="currentColor" fillOpacity="0.06" /> : null,
          )}
          {[0, 0.5, 1].map((g) => (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
              <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                {g === 0 ? "low" : g === 1 ? "high" : "mid"}
              </text>
            </g>
          ))}
          {blocks.map((b, i) => (
            <text key={i} x={x(i * BLOCK_S + BLOCK_S / 2)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {b ? "task" : "rest"}
            </text>
          ))}
          {NETS.map((n) => (
            <polyline key={n.id} fill="none" stroke={n.colour} strokeWidth="2.5" points={series.map((p) => `${x(p.t)},${y(p[n.id])}`).join(" ")} />
          ))}
          <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeOpacity="0.6" strokeDasharray="4 3" />
        </svg>
      </div>

      <div className="mt-2">
        <Slider label="Time" value={t} min={0} max={END} step={DT} onChange={(v) => { setPlaying(false); setT(v); }} format={(v) => `${v.toFixed(0)} s`} />
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        {NETS.map((n) => (
          <span key={n.id} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: n.colour }} />
            {n.label}: <strong>{word(now[n.id])}</strong>
          </span>
        ))}
      </div>
    </Frame>
  );
}
