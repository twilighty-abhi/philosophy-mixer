"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { C, Frame, Pill, Slider, rng } from "../shared";

type View = "nodes" | "race";

const W = 640;

/* ---------- Node-to-node view (illustrative model) ---------- */

const SEGS = 8;
const AX = { x0: 40, x1: 600, y: 90 };
const HOP = 0.25; // seconds of animation per healthy segment

// Each segment starts losing myelin at its own point on the slider, so damage spreads unevenly.
const OFFSETS = (() => {
  const r = rng(42);
  return Array.from({ length: SEGS }, () => r() * 0.7);
})();

function segmentPlan(loss: number) {
  const damage = OFFSETS.map((o) => Math.max(0, Math.min(1, (loss - o) / 0.3)));
  const times: number[] = [];
  let blockedAt = -1;
  for (let i = 0; i < SEGS; i++) {
    if (damage[i] >= 0.9) {
      blockedAt = i;
      break;
    }
    times.push(HOP * (1 + 5 * damage[i]));
  }
  return { damage, times, blockedAt };
}

function NodesView() {
  const [loss, setLoss] = useState(0);
  const [t, setT] = useState(0);
  const plan = useMemo(() => segmentPlan(loss), [loss]);
  const total = plan.times.reduce((a, b) => a + b, 0);
  const cycle = total + 1.2;
  const raf = useRef<number | null>(null);

  useEffect(() => {
    let start: number | null = null;
    const step = (now: number) => {
      if (start === null) start = now;
      setT((((now - start) / 1000) % cycle));
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [cycle]);

  const segW = (AX.x1 - AX.x0) / SEGS;
  // where is the spike now?
  let pos = AX.x0;
  let segIndex = 0;
  let acc = 0;
  let inSeg = 0;
  for (let i = 0; i < plan.times.length; i++) {
    if (t < acc + plan.times[i]) {
      segIndex = i;
      inSeg = (t - acc) / plan.times[i];
      break;
    }
    acc += plan.times[i];
    segIndex = i + 1;
    inSeg = 0;
  }
  const finished = t >= total;
  const damagedNow = segIndex < SEGS ? plan.damage[segIndex] : 0;
  if (finished) pos = plan.blockedAt >= 0 ? AX.x0 + plan.blockedAt * segW : AX.x1;
  else {
    // healthy segments: the signal crosses almost at once, then waits to regenerate at the node
    const frac = damagedNow > 0.05 ? inSeg : Math.min(1, inSeg * 4);
    pos = AX.x0 + (segIndex + frac) * segW;
  }
  const nodeLit = (i: number) => !finished && Math.abs(AX.x0 + i * segW - pos) < 6;
  const healthy = plan.damage.filter((d) => d < 0.05).length;
  const status =
    plan.blockedAt >= 0
      ? `Blocked: the signal fails at node ${plan.blockedAt + 1} and never reaches the end.`
      : loss === 0
        ? "Healthy: the spike regenerates only at the nodes and leaps between them."
        : `Slowed: the trip takes ${(total / (HOP * SEGS)).toFixed(1)} times as long as in the healthy axon.`;

  return (
    <div>
      <Slider label="Myelin damage" value={loss} min={0} max={1} step={0.01} onChange={setLoss} format={(v) => `${Math.round(v * 100)}%`} />
      <svg viewBox={`0 0 ${W} 170`} className="mt-3 w-full" role="img" aria-label={`Myelinated axon with ${SEGS} segments, ${healthy} fully intact. ${status}`}>
        <line x1={AX.x0} x2={AX.x1} y1={AX.y} y2={AX.y} stroke="currentColor" strokeWidth="4" opacity="0.6" />
        {plan.damage.map((d, i) => {
          const x = AX.x0 + i * segW + 5;
          return (
            <g key={i}>
              <rect x={x} y={AX.y - 16} width={segW - 10} height="32" rx="14" fill={C.a} opacity={0.75 * (1 - d) + 0.05} />
              {d > 0.05 && (
                <rect x={x} y={AX.y - 16} width={segW - 10} height="32" rx="14" fill="none" stroke={C.bad} strokeDasharray="4 4" />
              )}
            </g>
          );
        })}
        {Array.from({ length: SEGS + 1 }, (_, i) => (
          <circle key={i} cx={AX.x0 + i * segW} cy={AX.y} r={nodeLit(i) ? 9 : 4} fill={nodeLit(i) ? C.b : C.soft} />
        ))}
        {!finished && <circle cx={pos} cy={AX.y} r="7" fill={C.b} opacity="0.9" />}
        {plan.blockedAt >= 0 && (
          <text x={AX.x0 + plan.blockedAt * segW} y={AX.y + 40} textAnchor="middle" fontSize="12" fill={C.bad}>
            blocked here
          </text>
        )}
        <text x={AX.x0} y={AX.y - 28} fontSize="11" fill={C.soft}>
          myelin segments (blue) with nodes of Ranvier between them
        </text>
        <text x={AX.x0} y={160} fontSize="11" fill={C.soft}>
          start
        </text>
        <text x={AX.x1} y={160} fontSize="11" fill={C.soft} textAnchor="end">
          end of axon
        </text>
      </svg>
      <p className="mt-2 text-sm">{status}</p>
    </div>
  );
}

/* ---------- Race view (real speed ranges) ---------- */

const FIBRES = [
  { name: "C fibre", kind: "thin, no myelin (many pain and temperature fibres)", lo: 0.5, hi: 2, colour: C.bad },
  { name: "A-delta fibre", kind: "thinly myelinated", lo: 3, hi: 30, colour: C.b },
  { name: "Large myelinated fibre", kind: "muscle and position sense, motor commands", lo: 50, hi: 120, colour: C.a },
];

const TMIN = 1; // ms
const TMAX = 2500; // ms
const toMs = (s: number) => TMIN * Math.pow(TMAX / TMIN, s);

function fmtMs(ms: number) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(ms >= 1500 ? 1 : 2)} s` : `${Math.round(ms)} ms`;
}

function RaceView() {
  const [s, setS] = useState(0.4);
  const [playing, setPlaying] = useState(false);
  const sRef = useRef(0.4);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    let last: number | null = null;
    const step = (now: number) => {
      if (last === null) last = now;
      const dt = (now - last) / 1000;
      last = now;
      const n = Math.min(1, sRef.current + dt / 6);
      sRef.current = n;
      setS(n);
      if (n >= 1) setPlaying(false);
      else raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [playing]);

  const ms = toMs(s);
  const X0 = 170;
  const X1 = 610;
  const xd = (m: number) => X0 + Math.min(1, m) * (X1 - X0);
  const rows = FIBRES.map((f) => {
    const near = (f.lo * ms) / 1000; // metres travelled by the slowest of this type
    const far = (f.hi * ms) / 1000;
    return { ...f, near, far, arriveFast: 1000 / f.hi, arriveSlow: 1000 / f.lo };
  });
  const label = rows
    .map((r) => `${r.name}: ${r.far >= 1 ? (r.near >= 1 ? "arrived" : "fastest arrived") : `${Math.round(r.near * 100)} to ${Math.round(r.far * 100)} cm along`}`)
    .join(". ");

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40"
          onClick={() => {
            if (sRef.current >= 0.999) {
              sRef.current = 0;
              setS(0);
            }
            setPlaying((p) => !p);
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <div className="min-w-60 flex-1">
          <Slider
            label="Time since the stimulus"
            value={s}
            min={0}
            max={1}
            step={0.001}
            onChange={(v) => {
              setPlaying(false);
              sRef.current = v;
              setS(v);
            }}
            format={(v) => fmtMs(toMs(v))}
          />
        </div>
      </div>
      <svg viewBox={`0 0 ${W} 230`} className="mt-3 w-full" role="img" aria-label={`Spikes racing along one metre of nerve, ${fmtMs(ms)} after the stimulus. ${label}.`}>
        {[0, 0.25, 0.5, 0.75, 1].map((m) => (
          <g key={m}>
            <line x1={xd(m)} x2={xd(m)} y1={14} y2={196} stroke={C.grid} />
            <text x={xd(m)} y={212} textAnchor="middle" fontSize="11" fill={C.soft}>
              {m === 1 ? "1 metre" : `${m * 100} cm`}
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = 30 + i * 60;
          return (
            <g key={r.name}>
              <text x={8} y={y + 4} fontSize="12" fontWeight="600" fill="currentColor">
                {r.name}
              </text>
              <text x={8} y={y + 20} fontSize="10" fill={C.soft}>
                {r.lo} to {r.hi} m/s
              </text>
              <line x1={X0} x2={X1} y1={y + 6} y2={y + 6} stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <rect x={xd(r.near)} y={y - 4} width={Math.max(3, xd(r.far) - xd(r.near))} height="20" rx="4" fill={r.colour} opacity="0.85" />
              <text x={X1} y={y + 34} textAnchor="end" fontSize="10" fill={C.soft}>
                arrives after {fmtMs(r.arriveFast)} to {fmtMs(r.arriveSlow)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm text-muted">
        Each coloured band spans the slowest to the fastest fibres of that type. The time scale is stretched: each step of the slider multiplies the time.
      </p>
    </div>
  );
}

export function MyelinSpeedLab() {
  const [view, setView] = useState<View>("nodes");
  return (
    <Frame
      title="Myelin and speed"
      caption={
        view === "nodes"
          ? "An illustrative model, not real measurements. It shows the idea: the spike regenerates only at the nodes, and where myelin is lost the signal slows and can fail altogether, as in multiple sclerosis."
          : "Real speed ranges for three fibre types (nerve conduction velocity tables). The fastest fibres are quoted as upper bounds; overall, nerve fibres conduct at about 0.5 to over 120 metres per second."
      }
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <Pill active={view === "nodes"} onClick={() => setView("nodes")}>
          Node to node
        </Pill>
        <Pill active={view === "race"} onClick={() => setView("race")}>
          Race over a metre
        </Pill>
      </div>
      {view === "nodes" ? <NodesView /> : <RaceView />}
    </Frame>
  );
}
