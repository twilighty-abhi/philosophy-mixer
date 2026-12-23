"use client";

import { useEffect, useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

type Stage = "W" | "REM" | "N1" | "N2" | "N3";

// Illustrative nights, in minutes. Not real recordings.
const NIGHTS: Record<string, { label: string; blocks: [Stage, number][] }> = {
  young: {
    label: "Young adult",
    blocks: [
      ["W", 10], ["N1", 5], ["N2", 15], ["N3", 40], ["N2", 10], ["REM", 10],
      ["N2", 20], ["N3", 35], ["N2", 15], ["REM", 20],
      ["N1", 3], ["N2", 35], ["N3", 15], ["N2", 12], ["REM", 25],
      ["N2", 55], ["REM", 33], ["W", 2],
      ["N1", 3], ["N2", 45], ["REM", 38], ["W", 4],
    ],
  },
  older: {
    label: "Older adult",
    blocks: [
      ["W", 20], ["N1", 10], ["N2", 25], ["N3", 20], ["N2", 5], ["REM", 10],
      ["W", 5], ["N2", 40], ["N3", 15], ["N2", 10], ["REM", 20],
      ["N1", 5], ["N2", 50], ["W", 10], ["REM", 25],
      ["N2", 50], ["W", 10], ["REM", 30],
      ["N2", 45], ["REM", 30], ["W", 15],
    ],
  },
};

const LEVEL: Record<Stage, number> = { W: 0, REM: 1, N1: 2, N2: 3, N3: 4 };
const NAME: Record<Stage, string> = { W: "Awake", REM: "REM sleep", N1: "N1 (light sleep)", N2: "N2", N3: "N3 (deep, slow-wave sleep)" };
const DESC: Record<Stage, string> = {
  W: "Awake. Brain waves are fast and small; muscles have tone; the eyes move.",
  N1: "Light, drifting sleep at the edge of waking. Brain waves slow down.",
  N2: "Sleep spindles (short bursts of faster waves) and K-complexes (single large waves) appear.",
  N3: "Deep or slow-wave sleep: large, slow brain waves. Deep sleep is concentrated in the early cycles.",
  REM: "Brain waves look almost awake, the eyes dart about, and most skeletal muscles lose their tone. Woken now, people often report dreams.",
};

function traces(stage: Stage) {
  const r = rng(stage.length * 31 + LEVEL[stage] * 101);
  const N = 400;
  const eeg: number[] = [];
  const eog: number[] = [];
  const emg: number[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / N; // 0..1 represents a few seconds
    let v = 0;
    if (stage === "W") v = 0.25 * Math.sin(2 * Math.PI * 40 * t) + 0.12 * gauss(r);
    if (stage === "REM") v = 0.22 * Math.sin(2 * Math.PI * 22 * t + 1) + 0.15 * Math.sin(2 * Math.PI * 9 * t) + 0.12 * gauss(r);
    if (stage === "N1") v = 0.35 * Math.sin(2 * Math.PI * 14 * t) + 0.12 * gauss(r);
    if (stage === "N2") {
      v = 0.35 * Math.sin(2 * Math.PI * 10 * t) + 0.1 * gauss(r);
      const sp = Math.exp(-((t - 0.3) ** 2) / (2 * 0.03 * 0.03));
      v += 0.45 * sp * Math.sin(2 * Math.PI * 70 * t);
      v += -1.4 * Math.exp(-((t - 0.72) ** 2) / (2 * 0.025 * 0.025)) + 0.8 * Math.exp(-((t - 0.8) ** 2) / (2 * 0.035 * 0.035));
    }
    if (stage === "N3") v = 0.95 * Math.sin(2 * Math.PI * 4 * t) + 0.25 * Math.sin(2 * Math.PI * 7 * t + 2) + 0.08 * gauss(r);
    eeg.push(v);
    // eye movements
    let e = 0.04 * gauss(r);
    if (stage === "REM") e += 0.8 * Math.tanh(8 * Math.sin(2 * Math.PI * 3.3 * t)) * (Math.sin(2 * Math.PI * 1.1 * t) > -0.2 ? 1 : 0.1);
    if (stage === "W") e += 0.5 * Math.tanh(10 * Math.sin(2 * Math.PI * 1.5 * t));
    if (stage === "N1") e += 0.3 * Math.sin(2 * Math.PI * 0.8 * t);
    eog.push(e);
    const tone = stage === "W" ? 0.7 : stage === "REM" ? 0.04 : stage === "N1" ? 0.45 : stage === "N2" ? 0.35 : 0.28;
    emg.push(tone * gauss(r));
  }
  return { eeg, eog, emg };
}

function toSegments(blocks: [Stage, number][]) {
  const out: { s: Stage; a: number; b: number }[] = [];
  let t = 0;
  for (const [s, m] of blocks) {
    out.push({ s, a: t, b: t + m });
    t += m;
  }
  return out;
}

export function SleepHypnogram() {
  const [night, setNight] = useState<keyof typeof NIGHTS>("young");
  const [minute, setMinute] = useState(60);
  const [playing, setPlaying] = useState(false);

  const blocks = NIGHTS[night].blocks;
  const total = blocks.reduce((s, b) => s + b[1], 0);

  const segs = useMemo(() => toSegments(blocks), [blocks]);

  const atEnd = minute >= total - 1;
  const running = playing && !atEnd;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setMinute((m) => Math.min(total - 1, m + 3)), 60);
    return () => clearInterval(id);
  }, [running, total]);

  const cur = segs.find((g) => minute >= g.a && minute < g.b) ?? segs[segs.length - 1];
  const tr = useMemo(() => traces(cur.s), [cur.s]);
  const share = (s: Stage) => blocks.filter((b) => b[0] === s).reduce((n, b) => n + b[1], 0) / total;

  const W = 640;
  const H = 190;
  const PAD = { l: 54, r: 12, t: 12, b: 28 };
  const x = (m: number) => PAD.l + (m / total) * (W - PAD.l - PAD.r);
  const y = (lv: number) => PAD.t + (lv / 4) * (H - PAD.t - PAD.b);

  const path: string[] = [];
  segs.forEach((g) => {
    path.push(`${x(g.a)},${y(LEVEL[g.s])}`, `${x(g.b)},${y(LEVEL[g.s])}`);
  });

  const line = (vals: number[], yc: number, scale: number) => vals.map((v, i) => `${((i / (vals.length - 1)) * (W - 100) + 90).toFixed(1)},${(yc - v * scale).toFixed(1)}`).join(" ");
  const hh = Math.floor(minute / 60);
  const mm = Math.floor(minute % 60);

  return (
    <Frame
      title="A night of sleep, stage by stage"
      caption="An illustrative night, not a real recording, drawn as a hypnogram: a graph of sleep stage across the night. Cycles last about 90 minutes. Deep N3 sleep is concentrated early in the night and REM grows longer towards morning. The older-adult night shows the general pattern of less deep sleep with age; real nights vary a lot between people. The traces below are drawn to show each stage's typical look, not real data."
    >
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(NIGHTS).map(([k, n]) => (
          <Pill
            key={k}
            active={night === k}
            onClick={() => {
              setNight(k as keyof typeof NIGHTS);
              setMinute(60);
            }}
          >
            {n.label}
          </Pill>
        ))}
        <button
          type="button"
          className="rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background"
          onClick={() => {
            if (atEnd) {
              setMinute(0);
              setPlaying(true);
            } else setPlaying(!running);
          }}
        >
          {running ? "Pause" : "Play the night"}
        </button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Hypnogram of a ${NIGHTS[night].label.toLowerCase()} night lasting ${(total / 60).toFixed(1)} hours. At ${hh} hours ${mm} minutes the sleeper is in ${NAME[cur.s]}.`}>
        {(["W", "REM", "N1", "N2", "N3"] as Stage[]).map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(LEVEL[s])} y2={y(LEVEL[s])} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(LEVEL[s]) + 4} fontSize="11" fill={s === "REM" ? C.bad : C.soft} textAnchor="end">
              {s === "W" ? "Awake" : s}
            </text>
          </g>
        ))}
        {Array.from({ length: Math.floor(total / 60) + 1 }, (_, h) => (
          <text key={h} x={x(h * 60)} y={H - 8} fontSize="11" fill={C.soft} textAnchor="middle">
            {h}h
          </text>
        ))}
        <polyline points={path.join(" ")} fill="none" stroke={C.a} strokeWidth="2" />
        {segs
          .filter((g) => g.s === "REM")
          .map((g, i) => (
            <rect key={i} x={x(g.a)} y={y(1) - 4} width={x(g.b) - x(g.a)} height="8" fill={C.bad} rx="2" />
          ))}
        {segs
          .filter((g) => g.s === "N3")
          .map((g, i) => (
            <rect key={`n3${i}`} x={x(g.a)} y={y(4) - 4} width={x(g.b) - x(g.a)} height="8" fill={C.a} rx="2" />
          ))}
        <line x1={x(minute)} x2={x(minute)} y1={PAD.t - 4} y2={H - PAD.b + 4} stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <Slider label="Time since lights out" value={minute} min={0} max={total - 1} step={1} onChange={setMinute} format={() => `${hh}h ${String(mm).padStart(2, "0")}m`} />
      <p className="mt-3 text-sm" aria-live="polite">
        <strong>{NAME[cur.s]}.</strong> {DESC[cur.s]}
      </p>
      <svg viewBox={`0 0 ${W} 200`} className="mt-2 w-full" role="img" aria-label={`Illustrative traces for ${NAME[cur.s]}: brain waves, eye movements and muscle tone.`}>
        <text x="4" y="44" fontSize="11" fill={C.soft}>
          brain waves
        </text>
        <text x="4" y="114" fontSize="11" fill={C.soft}>
          eye movements
        </text>
        <text x="4" y="174" fontSize="11" fill={C.soft}>
          muscle tone
        </text>
        <polyline points={line(tr.eeg, 40, 28)} fill="none" stroke={C.a} strokeWidth="1.3" />
        <polyline points={line(tr.eog, 110, 22)} fill="none" stroke={C.b} strokeWidth="1.3" />
        <polyline points={line(tr.emg, 170, 18)} fill="none" stroke={C.good} strokeWidth="1" />
      </svg>
      <p className="mt-2 text-sm text-muted">
        Share of this night: N3 {Math.round(share("N3") * 100)}%, REM {Math.round(share("REM") * 100)}%, N2 {Math.round(share("N2") * 100)}%, awake {Math.round(share("W") * 100)}%.
      </p>
    </Frame>
  );
}
