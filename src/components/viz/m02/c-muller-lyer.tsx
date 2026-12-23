"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Fins = "in" | "out" | "none";

const STD = 200; // length of the line with fins, in viewBox units
const FIN = 26;

const LABELS: Record<Fins, string> = {
  out: "Fins out (>-<)",
  in: "Arrowheads (<->)",
  none: "No fins (control)",
};

function Figure({ x0, y, len, fins, colour }: { x0: number; y: number; len: number; fins: Fins; colour: string }) {
  const x1 = x0 + len;
  const a = (35 * Math.PI) / 180;
  const fx = FIN * Math.cos(a);
  const fy = FIN * Math.sin(a);
  // "out": fins point away from the line ends (tails), "in": fins point back over the line (arrowheads).
  const s = fins === "out" ? -1 : 1;
  return (
    <g stroke={colour} strokeWidth="3" strokeLinecap="round">
      <line x1={x0} y1={y} x2={x1} y2={y} />
      {fins !== "none" && (
        <>
          <line x1={x0} y1={y} x2={x0 + s * fx} y2={y - fy} />
          <line x1={x0} y1={y} x2={x0 + s * fx} y2={y + fy} />
          <line x1={x1} y1={y} x2={x1 - s * fx} y2={y - fy} />
          <line x1={x1} y1={y} x2={x1 - s * fx} y2={y + fy} />
        </>
      )}
    </g>
  );
}

export function MullerLyerMeasure() {
  const [fins, setFins] = useState<Fins>("out");
  const [len, setLen] = useState(150);
  const [trials, setTrials] = useState<{ fins: Fins; err: number }[]>([]);

  const mean = (f: Fins) => {
    const t = trials.filter((r) => r.fins === f);
    return t.length ? t.reduce((s, r) => s + r.err, 0) / t.length : null;
  };

  function record() {
    setTrials((t) => [...t, { fins, err: (len - STD) / STD }]);
    // Start the next trial from a random length so the previous setting does not anchor you.
    setLen(Math.round(130 + Math.random() * 140));
  }

  const fmt = (v: number | null) => (v === null ? "no trials yet" : `${v > 0 ? "+" : ""}${(v * 100).toFixed(1)}%`);

  return (
    <Frame
      title="Measure your own Müller-Lyer illusion"
      caption="Adjust the lower plain line until it looks exactly as long as the upper line, then press Record. Do three or four trials of each kind. Your score is how far your match was from the true length: positive means the figure looked longer than it is. The no-fins control shows your baseline error. Results depend on screen and viewing, so treat them as a demonstration, not a measurement for research."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(LABELS) as Fins[]).map((f) => (
          <Pill key={f} active={fins === f} onClick={() => setFins(f)}>
            {LABELS[f]}
          </Pill>
        ))}
      </div>
      <svg viewBox="0 0 640 200" className="mt-3 w-full" role="img" aria-label={`Upper figure: a line with ${LABELS[fins].toLowerCase()}. Lower figure: a plain line you can adjust.`}>
        <Figure x0={320 - STD / 2} y={60} len={STD} fins={fins} colour="currentColor" />
        <Figure x0={320 - len / 2} y={150} len={len} fins="none" colour={C.a} />
      </svg>
      <label className="mt-2 flex items-center gap-3 text-sm">
        <span className="w-40 text-muted">Lower line length</span>
        <input
          type="range"
          min={100}
          max={300}
          step={1}
          value={len}
          onChange={(e) => setLen(Number(e.target.value))}
          className="min-w-40 flex-1 accent-[#2f7ed8]"
          aria-label="Length of the lower line. The number is hidden so it does not guide your judgement."
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background" onClick={record}>
          Record this match
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setTrials([])}>
          Clear results
        </button>
      </div>
      <div className="mt-3 grid gap-1 text-sm sm:grid-cols-3" aria-live="polite">
        {(["out", "in", "none"] as Fins[]).map((f) => (
          <p key={f}>
            <span className="text-muted">{LABELS[f]}: </span>
            <strong className="tabular-nums">{fmt(mean(f))}</strong>
            <span className="text-muted"> ({trials.filter((r) => r.fins === f).length} trials)</span>
          </p>
        ))}
      </div>
    </Frame>
  );
}
