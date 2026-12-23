"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type Descend = "open" | "neutral" | "close";

const DESCEND: Record<Descend, { label: string; v: number; note: string }> = {
  open: { label: "Brain opens the gate", v: 0.35, note: "for example, attention fixed on the injury" },
  neutral: { label: "No signal from the brain", v: 0, note: "" },
  close: { label: "Brain closes the gate", v: -0.45, note: "for example, expecting relief, which can trigger the brain's own pain-damping chemicals" },
};

/** Illustrative gate: touch input and descending control scale how much of the nociceptor signal is passed up. */
function gateOpen(touch: number, d: number) {
  return Math.max(0.05, Math.min(1, 0.75 - 0.45 * touch + d));
}

export function GateControl() {
  const [noci, setNoci] = useState(0.7);
  const [touch, setTouch] = useState(0);
  const [desc, setDesc] = useState<Descend>("neutral");
  const [t, setT] = useState(0);

  useEffect(() => {
    let id = 0;
    const tick = (now: number) => {
      setT(now / 1000);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const g = gateOpen(touch, DESCEND[desc].v);
  const out = noci * g;

  // Moving pulses along a path given as a function of progress 0..1.
  const pulses = (rate: number, speed: number, path: (p: number) => [number, number], colour: string, key: string) => {
    const n = Math.round(rate * 6);
    return Array.from({ length: n }, (_, i) => {
      const p = (t * speed + i / Math.max(1, n)) % 1;
      const [x, y] = path(p);
      return <circle key={`${key}${i}`} cx={x} cy={y} r="5" fill={colour} />;
    });
  };

  const nociPath = (p: number): [number, number] => [40 + p * 220, 230];
  const touchPath = (p: number): [number, number] => [40 + p * 220, 290];
  const upPath = (p: number): [number, number] => [380, 230 - p * 190];
  const downPath = (p: number): [number, number] => [470, 40 + p * 190];

  const gateAngle = (1 - g) * 70;
  const level = out > 0.5 ? "strong pain" : out > 0.2 ? "moderate pain" : out > 0.05 ? "mild pain" : "little or no pain";

  return (
    <Frame
      title="Try it: the pain gate"
      caption="A model of the idea, not the real circuit. Melzack and Wall (1965) proposed that a gate in the spinal cord controls how much of the nociceptor signal goes up to the brain. Touch input tends to close it, and the brain can open or close it from above. The specific wiring they proposed has since been revised; the numbers here are invented for illustration."
    >
      <div className="flex flex-col gap-2">
        <Slider label="Nociceptor signal (damage)" value={noci} min={0} max={1} step={0.05} onChange={setNoci} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Touch input (rubbing)" value={touch} min={0} max={1} step={0.05} onChange={setTouch} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(DESCEND) as Descend[]).map((k) => (
          <Pill key={k} active={desc === k} onClick={() => setDesc(k)}>
            {DESCEND[k].label}
          </Pill>
        ))}
      </div>
      {DESCEND[desc].note && <p className="mt-1 text-sm text-muted">{DESCEND[desc].note}</p>}
      <svg viewBox="0 0 640 330" className="mt-3 w-full" role="img" aria-label={`Gate ${Math.round(g * 100)}% open. Nociceptor signal ${Math.round(noci * 100)}%, touch ${Math.round(touch * 100)}%. Signal reaching the brain: ${Math.round(out * 100)}%, ${level}.`}>
        {/* brain */}
        <ellipse cx="425" cy="30" rx="95" ry="24" fill={C.grid} />
        <text x="425" y="34" fontSize="12" fill="currentColor" textAnchor="middle">
          brain
        </text>
        {/* spinal cord */}
        <rect x="300" y="190" width="200" height="130" rx="16" fill="none" stroke={C.soft} strokeWidth="1.5" />
        <text x="490" y="312" fontSize="11" fill={C.soft} textAnchor="end">
          spinal cord
        </text>
        {/* fibres */}
        <line x1="40" y1="230" x2="300" y2="230" stroke={C.bad} strokeWidth="3" />
        <line x1="40" y1="290" x2="340" y2="290" stroke={C.a} strokeWidth="3" />
        <path d="M 340 290 L 340 248" stroke={C.a} strokeWidth="3" fill="none" />
        <text x="40" y="218" fontSize="12" fill={C.bad}>
          pain fibres from the injury
        </text>
        <text x="40" y="312" fontSize="12" fill={C.a}>
          touch fibres
        </text>
        {pulses(noci, 0.6, nociPath, C.bad, "n")}
        {pulses(touch, 0.9, touchPath, C.a, "t")}
        {/* gate */}
        <line x1="300" y1="230" x2="360" y2="230" stroke={C.bad} strokeWidth="3" />
        <g transform={`rotate(${-gateAngle} 360 230)`}>
          <rect x="360" y="222" width="40" height="16" rx="3" fill="currentColor" opacity="0.8" />
        </g>
        <text x="380" y="270" fontSize="11" fill={C.soft} textAnchor="middle">
          gate {Math.round(g * 100)}% open
        </text>
        {/* ascending */}
        <line x1="380" y1="222" x2="380" y2="56" stroke={C.bad} strokeWidth={1 + out * 6} opacity={0.3 + out * 0.7} />
        {pulses(out, 0.7, upPath, C.bad, "u")}
        {/* descending */}
        <line x1="470" y1="56" x2="470" y2="230" stroke={desc === "neutral" ? C.grid : desc === "close" ? C.good : C.b} strokeWidth="3" strokeDasharray="6 5" />
        {desc !== "neutral" && pulses(0.6, 0.7, downPath, desc === "close" ? C.good : C.b, "d")}
        <path d="M 470 230 L 405 232" stroke={desc === "neutral" ? C.grid : desc === "close" ? C.good : C.b} strokeWidth="3" strokeDasharray="6 5" fill="none" />
        <text x="480" y="140" fontSize="11" fill={C.soft}>
          signal from
        </text>
        <text x="480" y="154" fontSize="11" fill={C.soft}>
          the brain
        </text>
        {/* output meter */}
        <rect x="560" y="60" width="30" height="200" rx="4" fill="none" stroke={C.soft} />
        <rect x="560" y={60 + 200 * (1 - out)} width="30" height={200 * out} rx="4" fill={C.bad} opacity="0.8" />
        <text x="575" y="280" fontSize="11" fill="currentColor" textAnchor="middle">
          signal up
        </text>
      </svg>
      <p className="text-sm" aria-live="polite">
        Signal reaching the brain: <strong className="tabular-nums">{Math.round(out * 100)}%</strong> <span className="text-muted">({level})</span>
      </p>
    </Frame>
  );
}
