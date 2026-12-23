"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const PREFS = [30, 120, 75, 160, 10, 100];
const BINS = 60;

/** Illustrative tuning: response falls off with the angle between bar and preferred orientation. */
function tuning(theta: number, pref: number) {
  let d = Math.abs(theta - pref) % 180;
  if (d > 90) d = 180 - d;
  return Math.exp(-(d * d) / (2 * 18 * 18));
}

function rate(theta: number, pos: number, pref: number, kind: "simple" | "complex") {
  const place = kind === "simple" ? Math.exp(-(pos * pos) / (2 * 0.22 * 0.22)) : Math.abs(pos) <= 0.8 ? 1 : Math.exp(-((Math.abs(pos) - 0.8) ** 2) / (2 * 0.1 * 0.1));
  return 0.04 + 0.8 * tuning(theta, pref) * place;
}

export function OrientationCell() {
  const [theta, setTheta] = useState(90);
  const [pos, setPos] = useState(0);
  const [cell, setCell] = useState(0);
  const [kind, setKind] = useState<"simple" | "complex">("simple");
  const [reveal, setReveal] = useState(false);
  const [hist, setHist] = useState<boolean[]>(() => Array(BINS).fill(false));

  const pref = PREFS[cell % PREFS.length];
  const p = rate(theta, pos, pref, kind);

  useEffect(() => {
    const id = setInterval(() => {
      setHist((h) => [...h.slice(1), Math.random() < p]);
    }, 70);
    return () => clearInterval(id);
  }, [p]);

  const recent = hist.reduce((n, s) => n + (s ? 1 : 0), 0);
  const level = p > 0.6 ? "firing hard" : p > 0.25 ? "firing a little" : "nearly silent";

  // Receptive field drawing
  const cx = 120;
  const cy = 120;
  const R = 90;
  const rad = (theta * Math.PI) / 180;
  const off = pos * R;
  const bx = cx + off * Math.cos(rad + Math.PI / 2);
  const by = cy - off * Math.sin(rad + Math.PI / 2);
  const L = 70;
  const dx = L * Math.cos(rad);
  const dy = -L * Math.sin(rad);

  // Tuning curve
  const TW = 360;
  const TH = 140;
  const tx = (a: number) => 30 + (a / 180) * (TW - 40);
  const ty = (r: number) => TH - 22 - r * (TH - 40);
  const pts: string[] = [];
  for (let a = 0; a <= 180; a += 2) pts.push(`${tx(a)},${ty(rate(a, 0, pref, kind))}`);

  return (
    <Frame
      title="Try it: find what this visual cortex cell likes"
      caption="A model, not real recordings. Like the cells Hubel and Wiesel found in cat V1, this cell fires most to a bar at one orientation. A simple cell also needs the bar in one place; a complex cell responds to the right orientation anywhere in its patch. The tuning width here is chosen for illustration."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={kind === "simple"} onClick={() => setKind("simple")}>
          Simple cell
        </Pill>
        <Pill active={kind === "complex"} onClick={() => setKind("complex")}>
          Complex cell
        </Pill>
        <Pill
          onClick={() => {
            setCell((c) => c + 1);
            setReveal(false);
          }}
        >
          New cell
        </Pill>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <Slider label="Bar orientation" value={theta} min={0} max={180} step={5} onChange={setTheta} format={(v) => `${v}°`} />
        <Slider label="Bar position" value={pos} min={-1} max={1} step={0.05} onChange={setPos} format={(v) => (v === 0 ? "centre" : v.toFixed(2))} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[240px_1fr]">
        <svg viewBox="0 0 240 240" className="w-full max-w-[260px]" role="img" aria-label={`Bar at ${theta} degrees, position ${pos.toFixed(2)}, over the cell's receptive field. The cell is ${level}.`}>
          <rect x="0" y="0" width="240" height="240" rx="10" fill="#111" />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#666" strokeDasharray="4 4" />
          <line x1={bx - dx} y1={by - dy} x2={bx + dx} y2={by + dy} stroke="#fff" strokeWidth="10" strokeLinecap="round" />
          <circle cx="226" cy="14" r={4 + 6 * (hist[BINS - 1] ? 1 : 0)} fill={hist[BINS - 1] ? C.good : "#444"} />
          <text x="10" y="232" fontSize="10" fill="#aaa">
            receptive field (dashed)
          </text>
        </svg>
        <div>
          <svg viewBox={`0 0 ${TW} 50`} className="w-full" role="img" aria-label={`Spike train: ${recent} spikes in the last ${BINS} time steps.`}>
            <line x1="0" x2={TW} y1="40" y2="40" stroke={C.grid} />
            {hist.map((s, i) =>
              s ? <line key={i} x1={(i / BINS) * TW + 3} x2={(i / BINS) * TW + 3} y1="8" y2="40" stroke="currentColor" strokeWidth="2" /> : null,
            )}
          </svg>
          <p className="text-sm">
            Spikes in the last few seconds: <strong className="tabular-nums">{recent}</strong> <span className="text-muted">({level})</span>
          </p>
          <svg viewBox={`0 0 ${TW} ${TH}`} className="mt-2 w-full" role="img" aria-label={reveal ? `Tuning curve: this cell prefers bars at about ${pref} degrees.` : "Tuning curve hidden. Explore with the sliders, then reveal it."}>
            <line x1={tx(0)} x2={tx(180)} y1={ty(0)} y2={ty(0)} stroke={C.grid} />
            {[0, 45, 90, 135, 180].map((a) => (
              <text key={a} x={tx(a)} y={TH - 6} fontSize="10" fill={C.soft} textAnchor="middle">
                {a}°
              </text>
            ))}
            <text x="6" y={ty(0.5)} fontSize="10" fill={C.soft} transform={`rotate(-90 10 ${ty(0.5)})`} textAnchor="middle">
              firing
            </text>
            {reveal && <polyline points={pts.join(" ")} fill="none" stroke={C.a} strokeWidth="2.5" />}
            <circle cx={tx(theta)} cy={ty(p)} r="5" fill={C.b} />
          </svg>
          <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setReveal((r) => !r)}>
            {reveal ? "Hide tuning curve" : "Reveal tuning curve"}
          </button>
        </div>
      </div>
    </Frame>
  );
}
