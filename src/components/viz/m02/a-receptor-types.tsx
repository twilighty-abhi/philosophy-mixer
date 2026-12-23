"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

type View = "speed" | "lock";

const W = 640;
const RUN = 4; // seconds of animation

// Illustrative response shapes only. Ionotropic: rises and falls within a few tens of
// milliseconds. Metabotropic: rises over hundreds of milliseconds and lasts seconds.
function iono(tms: number) {
  if (tms <= 0) return 0;
  return (tms / 2) * Math.exp(1 - tms / 2);
}
function metabo(tms: number) {
  if (tms <= 20) return 0;
  const t = tms - 20;
  return 0.75 * (1 - Math.exp(-t / 250)) * Math.exp(-t / 2500);
}

const TMIN = 0.5;
const TMAX = 8000;
const logPos = (tms: number) => Math.log(tms / TMIN) / Math.log(TMAX / TMIN);

function useRun() {
  const [p, setP] = useState(0);
  const [running, setRunning] = useState(false);
  const raf = useRef<number | null>(null);
  useEffect(() => {
    if (!running) return;
    let start: number | null = null;
    const step = (now: number) => {
      if (start === null) start = now;
      const v = Math.min(1, (now - start) / 1000 / RUN);
      setP(v);
      if (v < 1) raf.current = requestAnimationFrame(step);
      else setRunning(false);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [running]);
  return {
    p,
    running,
    go: () => {
      setP(0);
      setRunning(true);
    },
  };
}

function SpeedView() {
  const { p, running, go } = useRun();
  const nowMs = p === 0 ? 0 : TMIN * Math.pow(TMAX / TMIN, p);
  const X0 = 150;
  const X1 = W - 16;
  const x = (tms: number) => X0 + logPos(tms) * (X1 - X0);
  const lanes = [
    { name: "Ionotropic", sub: "the receptor is itself a channel", f: iono, colour: C.a, y: 40 },
    { name: "Metabotropic", sub: "works through internal messengers", f: metabo, colour: C.b, y: 150 },
  ];
  const curve = (f: (t: number) => number, base: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 300; i++) {
      const t = TMIN * Math.pow(TMAX / TMIN, i / 300);
      if (p > 0 && t > nowMs) break;
      pts.push(`${x(t).toFixed(1)},${(base + 70 - f(t) * 64).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const ionoOpen = p > 0 && iono(nowMs) > 0.15;
  const stage = nowMs < 20 ? 0 : nowMs < 120 ? 1 : nowMs < 400 ? 2 : 3;
  const metaSteps = ["receptor", "G-protein", "messenger", "channels"];

  return (
    <div>
      <button type="button" disabled={running} className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40 disabled:opacity-50" onClick={go}>
        {p === 0 ? "Release transmitter" : running ? "Running..." : "Release again"}
      </button>
      <svg
        viewBox={`0 0 ${W} 270`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Responses of an ionotropic and a metabotropic receptor after one release of transmitter, on a stretched time scale. ${p === 0 ? "Press release to start." : `Time now about ${nowMs < 1000 ? `${Math.round(nowMs)} milliseconds` : `${(nowMs / 1000).toFixed(1)} seconds`}.`} The ionotropic response is over within tens of milliseconds; the metabotropic response builds slowly and lasts seconds.`}
      >
        {[1, 10, 100, 1000].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={30} y2={240} stroke={C.grid} />
            <text x={x(t)} y={258} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t < 1000 ? `${t} ms` : "1 s"}
            </text>
          </g>
        ))}
        <text x={x(TMAX)} y={258} textAnchor="end" fontSize="11" fill={C.soft}>
          8 s
        </text>
        {lanes.map((l) => (
          <g key={l.name}>
            <text x={8} y={l.y + 20} fontSize="13" fontWeight="600" fill="currentColor">
              {l.name}
            </text>
            <text x={8} y={l.y + 36} fontSize="10" fill={C.soft}>
              {l.sub}
            </text>
            <line x1={X0} x2={X1} y1={l.y + 70} y2={l.y + 70} stroke={C.soft} strokeDasharray="2 4" />
            <polyline fill="none" stroke={l.colour} strokeWidth="2.4" points={curve(l.f, l.y)} />
          </g>
        ))}
        {/* ionotropic channel icon */}
        <g transform="translate(20 92)">
          <rect x="0" y="0" width="12" height="26" rx="3" fill={C.a} opacity="0.8" />
          <rect x={ionoOpen ? 22 : 14} y="0" width="12" height="26" rx="3" fill={C.a} opacity="0.8" />
          <text x="44" y="17" fontSize="10" fill={C.soft}>
            {ionoOpen ? "open" : "closed"}
          </text>
        </g>
        {/* metabotropic chain icon */}
        <g transform="translate(8 200)">
          {metaSteps.map((s, i) => (
            <g key={s}>
              <rect x={i * 34} y="0" width="30" height="16" rx="4" fill={C.b} opacity={p > 0 && stage >= i ? 0.9 : 0.2} />
              <text x={i * 34 + 15} y="28" fontSize="8" textAnchor="middle" fill={C.soft}>
                {s}
              </text>
            </g>
          ))}
        </g>
        {p > 0 && <line x1={x(Math.max(TMIN, nowMs))} x2={x(Math.max(TMIN, nowMs))} y1={30} y2={240} stroke="currentColor" opacity="0.35" />}
      </svg>
      <p className="mt-1 text-sm text-muted">The time scale is stretched: each gridline is ten times later than the one before.</p>
    </div>
  );
}

function LockView() {
  const { p, running, go } = useRun();
  const k = Math.min(1, p * 3); // molecules arrive in the first third of the run
  const cells = [
    { label: "Cell 1, receptor subtype A", effect: "excited: voltage moves towards threshold", sign: 1, x: 150, colour: C.good },
    { label: "Cell 2, receptor subtype B", effect: "inhibited: voltage moves away from threshold", sign: -1, x: 470, colour: C.bad },
  ];
  return (
    <div>
      <button type="button" disabled={running} className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40 disabled:opacity-50" onClick={go}>
        {p === 0 ? "Release serotonin" : running ? "Running..." : "Release again"}
      </button>
      <svg
        viewBox={`0 0 ${W} 260`}
        className="mt-3 w-full"
        role="img"
        aria-label="The same transmitter, serotonin, reaches two cells. On cell 1 it binds receptor subtype A and excites the cell; on cell 2 it binds subtype B and inhibits it."
      >
        <circle cx={W / 2} cy={34} r="20" fill={C.a} opacity="0.85" />
        <text x={W / 2} y={70} textAnchor="middle" fontSize="11" fill={C.soft}>
          one terminal releasing serotonin
        </text>
        {cells.map((c, ci) => (
          <g key={c.label}>
            {Array.from({ length: 5 }, (_, i) => {
              const sx = W / 2 + (i - 2) * 6;
              const ex = c.x + (i - 2) * 10;
              return <circle key={i} cx={sx + (ex - sx) * k} cy={56 + (120 - 56) * k} r="4" fill="currentColor" opacity={p === 0 ? 0 : 0.8} />;
            })}
            {ci === 0 ? (
              <rect x={c.x - 34} y={128} width="68" height="14" rx="3" fill={c.colour} opacity="0.8" />
            ) : (
              <path d={`M${c.x - 34} 142 L${c.x - 20} 128 L${c.x + 20} 128 L${c.x + 34} 142 Z`} fill={c.colour} opacity="0.8" />
            )}
            <text x={c.x} y={162} textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
              {c.label}
            </text>
            <line x1={c.x - 80} x2={c.x + 80} y1={210} y2={210} stroke={C.soft} strokeDasharray="2 4" />
            <polyline
              fill="none"
              stroke={c.colour}
              strokeWidth="2.4"
              points={Array.from({ length: 41 }, (_, i) => {
                const u = i / 40;
                const v = p === 0 || u > p ? 0 : c.sign * Math.sin(Math.min(1, Math.max(0, (u - 0.25) / 0.6)) * Math.PI);
                return `${(c.x - 80 + u * 160).toFixed(1)},${(210 - v * 26).toFixed(1)}`;
              }).join(" ")}
            />
            <text x={c.x} y={252} textAnchor="middle" fontSize="11" fill={C.soft}>
              {p > 0.3 ? c.effect : "waiting"}
            </text>
          </g>
        ))}
        <text x={8} y={214} fontSize="10" fill={C.soft}>
          voltage
        </text>
      </svg>
    </div>
  );
}

export function ReceptorTypes() {
  const [view, setView] = useState<View>("speed");
  return (
    <Frame
      title="Receptors decide what a transmitter does"
      caption={
        view === "speed"
          ? "Illustrative shapes, not recordings. Textbooks give rough timescales of milliseconds for ionotropic receptors and hundreds of milliseconds to seconds for metabotropic ones; those figures were not individually checked for this course."
          : "A schematic, not a specific pair of real subtypes. Serotonin and dopamine each act through many receptor subtypes, so the same molecule can excite one cell and inhibit another."
      }
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <Pill active={view === "speed"} onClick={() => setView("speed")}>
          Fast and slow receptors
        </Pill>
        <Pill active={view === "lock"} onClick={() => setView("lock")}>
          Same key, different lock
        </Pill>
      </div>
      {view === "speed" ? <SpeedView /> : <LockView />}
    </Frame>
  );
}
