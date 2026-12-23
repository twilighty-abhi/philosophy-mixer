"use client";

import { useEffect, useState, type ReactNode } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type Mode = "proximity" | "similarity" | "closure" | "fate";

const MODES: Record<Mode, { label: string; prompt: string }> = {
  proximity: { label: "Proximity", prompt: "Drag the slider. When do the dots stop looking like a grid and start looking like rows, or columns?" },
  similarity: { label: "Similarity", prompt: "The spacing never changes. Raise the colour difference and watch columns appear." },
  closure: { label: "Closure", prompt: "Widen the gaps. At what point do you stop seeing a circle and start seeing separate curved marks?" },
  fate: { label: "Common fate", prompt: "Switch on movement. The dots that move together form a group, even though they are mixed in with the others." },
};

const W = 360;
const H = 240;

function mix(t: number) {
  // Blend from the primary colour to the comparison colour.
  return `color-mix(in oklab, ${C.b} ${Math.round(t * 100)}%, ${C.a})`;
}

export function GestaltPlayground() {
  const [mode, setMode] = useState<Mode>("proximity");
  const [hGap, setHGap] = useState(40);
  const [contrast, setContrast] = useState(0);
  const [gap, setGap] = useState(8);
  const [moving, setMoving] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (mode !== "fate" || !moving) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      setPhase(((t - start) / 1000) % (2 * Math.PI));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, moving]);

  const cols = 6;
  const rows = 4;
  const vGap = 40;
  let desc = "";
  let body: ReactNode = null;

  if (mode === "proximity" || mode === "similarity") {
    const hg = mode === "proximity" ? hGap : 40;
    const x0 = (W - (cols - 1) * hg) / 2;
    const y0 = (H - (rows - 1) * vGap) / 2;
    desc =
      mode === "proximity"
        ? `A grid of dots, ${hg} units apart side to side and ${vGap} apart top to bottom.`
        : `A grid of evenly spaced dots; alternate columns differ in colour by ${Math.round(contrast * 100)} per cent.`;
    body = Array.from({ length: rows * cols }, (_, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const fill = mode === "similarity" && c % 2 === 1 ? mix(contrast) : C.a;
      return <circle key={i} cx={x0 + c * hg} cy={y0 + r * vGap} r={9} fill={fill} />;
    });
  } else if (mode === "closure") {
    const segs = 10;
    const R = 80;
    const gapAngle = (gap / 100) * ((2 * Math.PI) / segs);
    desc = `A circle drawn as ${segs} arcs, with gaps of ${gap} per cent between them.`;
    body = Array.from({ length: segs }, (_, i) => {
      const a0 = (i * 2 * Math.PI) / segs + gapAngle / 2;
      const a1 = ((i + 1) * 2 * Math.PI) / segs - gapAngle / 2;
      const p = (a: number) => `${W / 2 + R * Math.cos(a)} ${H / 2 + R * Math.sin(a)}`;
      return <path key={i} d={`M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`} fill="none" stroke={C.a} strokeWidth={6} strokeLinecap="butt" />;
    });
  } else {
    const r = (n: number) => ((n * 9301 + 49297) % 233280) / 233280;
    desc = moving ? "Sixteen scattered dots; half of them move up and down together." : "Sixteen scattered dots, all still.";
    body = Array.from({ length: 16 }, (_, i) => {
      const cx = 40 + r(i + 1) * (W - 80);
      const cy = 50 + r(i + 40) * (H - 100);
      const group = i % 2 === 0;
      const dy = moving && group ? Math.sin(phase * 3) * 22 : 0;
      return <circle key={i} cx={cx} cy={cy + dy} r={9} fill={C.a} />;
    });
  }

  return (
    <Frame
      title="Try it: how your eyes group things"
      caption="Demonstrations of four classic grouping laws. The dots never change; only spacing, colour, gaps or movement do. What you see as a group is organisation your visual system adds."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <Pill key={m} active={mode === m} onClick={() => setMode(m)}>
            {MODES[m].label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{MODES[mode].prompt}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full max-w-lg" role="img" aria-label={desc}>
        {body}
      </svg>
      <div className="mt-2">
        {mode === "proximity" && (
          <Slider label="Side-to-side spacing" value={hGap} min={16} max={64} step={2} onChange={setHGap} format={(v) => (v < vGap ? "closer" : v > vGap ? "wider" : "equal")} />
        )}
        {mode === "similarity" && (
          <Slider label="Colour difference" value={contrast} min={0} max={1} step={0.05} onChange={setContrast} format={(v) => `${Math.round(v * 100)}%`} />
        )}
        {mode === "closure" && <Slider label="Gap size" value={gap} min={0} max={90} step={2} onChange={setGap} format={(v) => `${v}%`} />}
        {mode === "fate" && (
          <button type="button" onClick={() => setMoving((m) => !m)} className="rounded-lg border border-foreground px-4 py-2 text-sm">
            {moving ? "Stop movement" : "Start movement"}
          </button>
        )}
      </div>
    </Frame>
  );
}

export function PhiMotion() {
  const [interval, setIntervalMs] = useState(150);
  const [dist, setDist] = useState(120);
  const [running, setRunning] = useState(true);
  const [on, setOn] = useState<0 | 1>(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setOn((o) => (o === 0 ? 1 : 0)), interval);
    return () => clearInterval(id);
  }, [interval, running]);

  const W2 = 400;
  const H2 = 140;
  const xa = W2 / 2 - dist / 2;
  const xb = W2 / 2 + dist / 2;

  return (
    <Frame
      title="Try it: the phi phenomenon"
      caption="Two circles take turns to flash. Nothing on the screen moves, yet at some settings you may see a single circle jumping back and forth. Find the settings where the movement appears and where it breaks into two separate flashes."
    >
      <svg
        viewBox={`0 0 ${W2} ${H2}`}
        className="w-full max-w-lg"
        role="img"
        aria-label={`Two circles ${dist} units apart flashing in turn, each flash lasting ${interval} milliseconds${running ? "" : ", paused"}.`}
      >
        <circle cx={xa} cy={H2 / 2} r={18} fill={on === 0 ? C.b : "transparent"} stroke={C.grid} />
        <circle cx={xb} cy={H2 / 2} r={18} fill={on === 1 ? C.b : "transparent"} stroke={C.grid} />
      </svg>
      <div className="mt-2 space-y-2">
        <Slider label="Time per flash" value={interval} min={100} max={1000} step={10} onChange={setIntervalMs} format={(v) => `${v} ms`} />
        <Slider label="Distance apart" value={dist} min={30} max={340} step={10} onChange={setDist} />
        <button type="button" onClick={() => setRunning((r) => !r)} className="rounded-lg border border-foreground px-4 py-2 text-sm">
          {running ? "Pause" : "Play"}
        </button>
      </div>
    </Frame>
  );
}
