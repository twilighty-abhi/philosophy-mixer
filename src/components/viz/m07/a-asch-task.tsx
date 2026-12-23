"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real data: Asch (1955), Scientific American, "Opinions and social pressure".
// Share of critical-trial answers that went with the wrong majority, by number of opponents.
const DATA: [number, number][] = [
  [1, 3.6],
  [2, 13.6],
  [3, 31.8],
  [4, 35.1],
  [6, 35.2],
  [7, 37.1],
  [9, 35.1],
  [15, 31.2],
];

const W = 640;
const SH = 190;
const CH = 230;
const PAD = { l: 44, r: 12, t: 22, b: 36 };
const MAXV = 40;

// Schematic lines (not Asch's real card sizes). The standard line matches line 2.
const LINES = [
  { label: "1", len: 78 },
  { label: "2", len: 110 },
  { label: "3", len: 140 },
];
const WRONG = "1";
const RIGHT = "2";

export function AschGroupSize() {
  const [n, setN] = useState(7);
  const [revealed, setRevealed] = useState(0);
  const [mine, setMine] = useState<string | null>(null);

  useEffect(() => {
    if (revealed >= n) return;
    const t = setTimeout(() => setRevealed((r) => r + 1), 160);
    return () => clearTimeout(t);
  }, [revealed, n]);

  const rate = DATA.find(([k]) => k === n)?.[1] ?? 0;
  const done = revealed >= n;

  function pick(k: number) {
    setN(k);
    setRevealed(0);
    setMine(null);
  }

  // Avatar grid: up to 8 per row, then the participant at the end.
  const perRow = 8;
  const slots = n + 1;
  const rows = Math.ceil(slots / perRow);
  const ax = (i: number) => 360 + (i % perRow) * 34;
  const ay = (i: number) => (rows === 1 ? 95 : 60 + Math.floor(i / perRow) * 70);

  const gw = (W - PAD.l - PAD.r) / DATA.length;
  const y = (v: number) => PAD.t + (1 - v / MAXV) * (CH - PAD.t - PAD.b);

  return (
    <Frame
      title="Try it: how many opponents does it take?"
      caption="The chart is real data from Asch's 1955 report: the share of answers on critical trials that went with a wrong, unanimous majority, for different numbers of opponents. With no majority at all, errors were under 1%. The line scene is a drawing, not Asch's actual cards."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Opponents in the room:</span>
        {DATA.map(([k]) => (
          <Pill key={k} active={n === k} onClick={() => pick(k)}>
            {k}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${SH}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Line task scene. The standard line matches line ${RIGHT}. ${n} opponent${n > 1 ? "s" : ""} ${done ? `have all answered line ${WRONG}` : "are answering"}. Your turn is last.`}
      >
        <text x={20} y={20} fontSize="12" fill={C.soft}>
          Standard
        </text>
        <line x1={50} x2={50} y1={170 - LINES[1].len} y2={170} stroke="currentColor" strokeWidth="5" />
        <text x={130} y={20} fontSize="12" fill={C.soft}>
          Comparison lines
        </text>
        {LINES.map((l, i) => (
          <g key={l.label}>
            <line x1={150 + i * 50} x2={150 + i * 50} y1={170 - l.len} y2={170} stroke="currentColor" strokeWidth="5" />
            <text x={150 + i * 50} y={186} textAnchor="middle" fontSize="13" fill="currentColor">
              {l.label}
            </text>
          </g>
        ))}
        <line x1={320} x2={320} y1={10} y2={180} stroke={C.grid} />
        {Array.from({ length: slots }, (_, i) => {
          const you = i === n;
          const said = you ? mine : i < revealed ? WRONG : null;
          return (
            <g key={i}>
              <circle cx={ax(i)} cy={ay(i)} r={12} fill={you ? C.a : C.soft} opacity={you ? 1 : 0.55} />
              <text x={ax(i)} y={ay(i) + 30} textAnchor="middle" fontSize="12" fill={you ? C.a : "currentColor"} fontWeight={you ? 700 : 400}>
                {you ? (said ?? "you") : (said ?? "")}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">{done ? "Your turn. Which line matches the standard?" : "The others are answering..."}</span>
        {LINES.map((l) => (
          <button
            key={l.label}
            type="button"
            disabled={!done}
            onClick={() => setMine(l.label)}
            className={`rounded-md border px-3 py-1 ${mine === l.label ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"} disabled:opacity-40`}
          >
            Line {l.label}
          </button>
        ))}
      </div>
      {mine && (
        <p className="mt-2 text-sm">
          {mine === RIGHT
            ? `You answered line ${RIGHT}, which is correct, against ${n} opponent${n > 1 ? "s" : ""}. About a quarter of Asch's participants did this on every critical trial.`
            : mine === WRONG
              ? `You went with the majority. In Asch's data, with ${n} opponent${n > 1 ? "s" : ""}, ${rate}% of critical answers did the same.`
              : `Line 3 is wrong, and it is not what the group said either.`}
        </p>
      )}

      <svg
        viewBox={`0 0 ${W} ${CH}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Asch 1955 conformity by number of opponents: ${DATA.map(([k, v]) => `${k}: ${v}%`).join(", ")}. Selected: ${n} opponents, ${rate}%.`}
      >
        {[0, 10, 20, 30, 40].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {DATA.map(([k, v], i) => {
          const cx = PAD.l + gw * i + gw / 2;
          const bw = Math.min(46, gw - 14);
          const on = k === n;
          return (
            <g key={k} style={{ cursor: "pointer" }} onClick={() => pick(k)}>
              <rect x={cx - bw / 2} y={y(v)} width={bw} height={CH - PAD.b - y(v)} rx="3" fill={on ? C.b : C.a} opacity={on ? 1 : 0.7} />
              <text x={cx} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={on ? 700 : 400}>
                {v}%
              </text>
              <text x={cx} y={CH - PAD.b + 16} textAnchor="middle" fontSize="12" fill="currentColor">
                {k}
              </text>
            </g>
          );
        })}
        <text x={(W + PAD.l) / 2} y={CH - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          number of opponents giving the wrong answer
        </text>
      </svg>
      <p className="mt-1 text-sm">
        With <strong>{n}</strong> opponent{n > 1 ? "s" : ""}: <strong className="tabular-nums">{rate}%</strong> of critical answers followed the majority.
      </p>
    </Frame>
  );
}
