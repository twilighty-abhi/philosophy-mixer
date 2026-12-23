"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill } from "../shared";

const T = 60;
const CHANGE = 8;
const W = 640;
const H = 240;
const PAD = { l: 64, r: 12, t: 14, b: 30 };
const YMAX = 3.2;

type Room = "cold" | "neutral" | "hot";
const ROOM: Record<Room, { label: string; value: number }> = {
  cold: { label: "Cold room", value: -3 },
  neutral: { label: "Comfortable room", value: 0 },
  hot: { label: "Hot room", value: 3 },
};

// Illustrative model, not physiology data. The body drifts towards the room. A
// built-in correction pushes back in proportion to the error (negative feedback),
// and if the error stays large, a behaviour (a jumper, a fan) cuts the drift.
function simulate(room: number, physiology: boolean, behaviour: boolean) {
  const pts: { t: number; v: number; acting: boolean }[] = [];
  let v = 0;
  let bigFor = 0;
  let acting = false;
  for (let t = 0; t <= T + 1e-9; t += 0.25) {
    const r = t < CHANGE ? 0 : room;
    if (behaviour && Math.abs(v) > 0.5) bigFor += 0.25;
    if (behaviour && bigFor > 4) acting = true;
    const exposure = acting ? 0.25 : 1;
    const drift = 0.08 * exposure * (r - v);
    const correct = physiology ? -0.25 * v : 0;
    v += 0.25 * (drift + correct);
    pts.push({ t, v, acting });
  }
  return pts;
}

export function HomeostasisLoop() {
  const [room, setRoom] = useState<Room>("cold");
  const [physiology, setPhysiology] = useState(true);
  const [behaviour, setBehaviour] = useState(true);
  const pts = useMemo(() => simulate(ROOM[room].value, physiology, behaviour), [room, physiology, behaviour]);
  const x = (t: number) => PAD.l + (t / T) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((YMAX - Math.max(-YMAX, Math.min(YMAX, v))) / (2 * YMAX)) * (H - PAD.t - PAD.b);
  const end = pts[pts.length - 1];
  const actedAt = pts.find((p) => p.acting)?.t;

  const err = end.v;
  const below = err < -0.05;
  const above = err > 0.05;
  const response = !physiology && !behaviour
    ? "No correction switched on, so nothing pushes back."
    : below
      ? `Too cold: ${physiology ? "shivering makes extra heat" : "no built-in correction"}${behaviour && end.acting ? ", and you put on a jumper" : ""}.`
      : above
        ? `Too hot: ${physiology ? "sweating lets heat escape" : "no built-in correction"}${behaviour && end.acting ? ", and you switch on a fan" : ""}.`
        : "Close to the set point: little correction needed.";

  const boxes = [
    { label: "Body temperature", cx: 110, cy: 50 },
    { label: "Sensors notice it", cx: 320, cy: 50 },
    { label: "Compare with set point", cx: 530, cy: 50 },
    { label: "Correction", cx: 320, cy: 130 },
  ];

  const summary = `Room: ${ROOM[room].label}. Built-in correction ${physiology ? "on" : "off"}, behaviour ${behaviour ? "on" : "off"}. At the end the body is ${Math.abs(err).toFixed(2)} units ${below ? "below" : above ? "above" : "at"} the set point.`;

  return (
    <Frame
      title="Try it: a homeostasis feedback loop"
      caption="An illustrative model, not real body data, and the units are arbitrary. It shows the logic Cannon described: a value drifts, the drift is detected, and a correction pushes it back towards a set point. Switch the corrections off to see what the loop is preventing."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(ROOM) as Room[]).map((k) => (
          <Pill key={k} active={room === k} onClick={() => setRoom(k)}>
            {ROOM[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={physiology} onChange={(e) => setPhysiology(e.target.checked)} />
          Built-in correction (shiver or sweat)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={behaviour} onChange={(e) => setBehaviour(e.target.checked)} />
          Behaviour (jumper or fan)
        </label>
      </div>

      <svg viewBox="0 0 640 170" className="mt-3 w-full" role="img" aria-label={`Feedback loop diagram. ${response}`}>
        <defs>
          <marker id="b-homeo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        <line x1={190} y1={50} x2={238} y2={50} stroke={C.soft} strokeWidth="2" markerEnd="url(#b-homeo-arrow)" />
        <line x1={402} y1={50} x2={448} y2={50} stroke={C.soft} strokeWidth="2" markerEnd="url(#b-homeo-arrow)" />
        <path d="M530,72 L530,130 L402,130" fill="none" stroke={C.soft} strokeWidth="2" markerEnd="url(#b-homeo-arrow)" />
        <path d="M238,130 L110,130 L110,74" fill="none" stroke={physiology || behaviour ? C.good : C.grid} strokeWidth="2.5" strokeDasharray={physiology || behaviour ? undefined : "5 5"} markerEnd="url(#b-homeo-arrow)" />
        {boxes.map((b, i) => (
          <g key={b.label}>
            <rect x={b.cx - 80} y={b.cy - 22} width={160} height={44} rx={10} fill="none" stroke={i === 3 && (physiology || behaviour) ? C.good : C.soft} strokeWidth={i === 3 ? 2.5 : 1.5} />
            <text x={b.cx} y={b.cy + 5} textAnchor="middle" fontSize="13" fill="currentColor">
              {b.label}
            </text>
          </g>
        ))}
        <text x={320} y={165} textAnchor="middle" fontSize="12" fill={C.soft}>
          The correction pushes the body back the way it came: negative feedback
        </text>
      </svg>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={summary}>
        {[-3, -1.5, 0, 1.5, 3].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={g === 0 ? C.good : C.grid} strokeDasharray={g === 0 ? "6 4" : undefined} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 0 ? "set point" : g > 0 ? "warmer" : "cooler"}
            </text>
          </g>
        ))}
        <line x1={x(CHANGE)} x2={x(CHANGE)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
        <text x={x(CHANGE) + 4} y={PAD.t + 12} fontSize="11" fill={C.b}>
          room changes
        </text>
        {actedAt !== undefined && (
          <g>
            <line x1={x(actedAt)} x2={x(actedAt)} y1={PAD.t} y2={H - PAD.b} stroke={C.a} strokeDasharray="2 4" />
            <text x={x(actedAt) + 4} y={PAD.t + 26} fontSize="11" fill={C.a}>
              behaviour kicks in
            </text>
          </g>
        )}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map((p) => `${x(p.t)},${y(p.v)}`).join(" ")} />
        <text x={W - PAD.r} y={H - 10} textAnchor="end" fontSize="11" fill={C.soft}>
          time
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {response}
      </p>
    </Frame>
  );
}
