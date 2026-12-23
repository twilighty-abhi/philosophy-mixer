"use client";

import { useState, type MouseEvent } from "react";
import { C, Frame, Slider } from "../shared";

const WORDS = [
  "excited",
  "serene",
  "anxious",
  "angry",
  "irritated",
  "sad",
  "disappointed",
  "bored",
  "content",
  "delighted",
  "nervous",
  "proud",
  "ashamed",
  "tired",
];

type Pos = { v: number; a: number }; // valence and arousal, each -1 to 1

const W = 420;
const PAD = 34;
const R = (W - PAD * 2) / 2;
const CX = W / 2;
const CY = W / 2;
const toX = (v: number) => CX + v * R;
const toY = (a: number) => CY - a * R;

export function EmotionAffectMap({ words = WORDS }: { words?: string[] }) {
  const [placed, setPlaced] = useState<Record<string, Pos>>({});
  const [sel, setSel] = useState<string>(words[0]);
  const [showClose, setShowClose] = useState(false);

  const n = Object.keys(placed).length;
  const pos = placed[sel] ?? { v: 0, a: 0 };

  function set(word: string, p: Pos) {
    setPlaced((m) => ({ ...m, [word]: { v: Math.max(-1, Math.min(1, p.v)), a: Math.max(-1, Math.min(1, p.a)) } }));
  }

  function nextUnplaced(after: string, map: Record<string, Pos>) {
    const i = words.indexOf(after);
    for (let k = 1; k <= words.length; k++) {
      const w = words[(i + k) % words.length];
      if (!map[w]) return w;
    }
    return after;
  }

  function clickAt(e: MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * W;
    const p = { v: (x - CX) / R, a: (CY - y) / R };
    const map = { ...placed, [sel]: p };
    set(sel, p);
    setSel(nextUnplaced(sel, map));
  }

  const entries = Object.entries(placed);
  const close: [string, string][] = [];
  for (let i = 0; i < entries.length; i++)
    for (let j = i + 1; j < entries.length; j++) {
      const [w1, p1] = entries[i];
      const [w2, p2] = entries[j];
      if (Math.hypot(p1.v - p2.v, p1.a - p2.a) < 0.25) close.push([w1, w2]);
    }

  const label =
    n === 0
      ? "An empty map of feelings: pleasantness runs left to right, arousal runs bottom to top."
      : `Map of feelings with ${n} words placed: ${entries
          .map(([w, p]) => `${w} at ${p.v >= 0 ? "pleasant" : "unpleasant"} ${Math.abs(p.v).toFixed(1)}, ${p.a >= 0 ? "activated" : "calm"} ${Math.abs(p.a).toFixed(1)}`)
          .join("; ")}.`;

  return (
    <Frame
      title="Try it: place your feelings on the map"
      caption="Your own map, not published data. Pleasantness (valence) runs left to right and activation (arousal) bottom to top, as in Russell's circumplex. Place each word, then look for words that land in nearly the same spot: two dimensions cannot tell those apart."
    >
      <div className="flex flex-wrap gap-2">
        {words.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setSel(w)}
            aria-pressed={sel === w}
            className={`rounded-full border px-3 py-1 text-sm ${
              sel === w ? "border-foreground bg-foreground text-background" : placed[w] ? "border-line text-muted" : "border-line"
            }`}
          >
            {placed[w] ? "✓ " : ""}
            {w}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm">
        Click the map to place <strong>{sel}</strong>, or use the sliders.
      </p>
      <svg viewBox={`0 0 ${W} ${W}`} className="mx-auto mt-2 block w-full max-w-md cursor-crosshair" role="img" aria-label={label} onClick={clickAt}>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.grid} strokeWidth="1.5" />
        <line x1={PAD} x2={W - PAD} y1={CY} y2={CY} stroke={C.soft} />
        <line x1={CX} x2={CX} y1={PAD} y2={W - PAD} stroke={C.soft} />
        <text x={W - PAD} y={CY - 6} textAnchor="end" fontSize="12" fill={C.soft}>
          pleasant
        </text>
        <text x={PAD} y={CY - 6} fontSize="12" fill={C.soft}>
          unpleasant
        </text>
        <text x={CX + 6} y={PAD - 12} fontSize="12" fill={C.soft}>
          activated (high arousal)
        </text>
        <text x={CX + 6} y={W - PAD + 22} fontSize="12" fill={C.soft}>
          calm (low arousal)
        </text>
        {showClose &&
          close.map(([w1, w2]) => (
            <line
              key={w1 + w2}
              x1={toX(placed[w1].v)}
              y1={toY(placed[w1].a)}
              x2={toX(placed[w2].v)}
              y2={toY(placed[w2].a)}
              stroke={C.b}
              strokeWidth="3"
            />
          ))}
        {entries.map(([w, p]) => (
          <g key={w}>
            <circle cx={toX(p.v)} cy={toY(p.a)} r={w === sel ? 7 : 5} fill={w === sel ? C.b : C.a} />
            <text x={toX(p.v) + 9} y={toY(p.a) + 4} fontSize="12" fill="currentColor">
              {w}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-3 space-y-2">
        <Slider
          label={`Valence of "${sel}"`}
          value={pos.v}
          min={-1}
          max={1}
          step={0.05}
          onChange={(v) => set(sel, { ...pos, v })}
          format={(v) => (v === 0 ? "neutral" : v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2))}
        />
        <Slider
          label={`Arousal of "${sel}"`}
          value={pos.a}
          min={-1}
          max={1}
          step={0.05}
          onChange={(a) => set(sel, { ...pos, a })}
          format={(a) => (a > 0 ? `+${a.toFixed(2)}` : a.toFixed(2))}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">
          {n} of {words.length} placed
        </span>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1"
          onClick={() => setShowClose((s) => !s)}
          aria-pressed={showClose}
        >
          {showClose ? "Hide near neighbours" : "Show words I placed almost together"}
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setPlaced({});
            setSel(words[0]);
          }}
        >
          Clear
        </button>
      </div>
      {showClose && (
        <p className="mt-2 text-sm" aria-live="polite">
          {close.length === 0
            ? "No two words are almost on top of each other yet. Place more words, especially the unpleasant ones."
            : `Nearly the same spot: ${close.map(([a, b]) => `${a} and ${b}`).join("; ")}. The map says they feel alike. What actually separates them?`}
        </p>
      )}
    </Frame>
  );
}
