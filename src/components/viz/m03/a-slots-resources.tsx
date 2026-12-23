"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Illustrative models with made-up parameters, not fitted to any data set.
// Task: remember N coloured squares, then report one square's colour on a colour wheel.
// Error is in degrees around the wheel (-180 to 180).
const SLOTS = 3;
const SD_ONE = 14; // spread of error for a single remembered item, in degrees

const normal = (x: number, sd: number) => Math.exp(-(x * x) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

function slotModel(n: number) {
  const pStored = Math.min(1, SLOTS / n);
  return { pStored, sd: SD_ONE, density: (x: number) => pStored * normal(x, SD_ONE) + (1 - pStored) / 360 };
}

function resourceModel(n: number) {
  const sd = SD_ONE * Math.sqrt(n);
  // fold the tails back onto the wheel so the curve integrates to about 1
  const density = (x: number) => normal(x, sd) + normal(x - 360, sd) + normal(x + 360, sd);
  return { pStored: 1, sd, density };
}

export function SlotsVersusResources() {
  const [n, setN] = useState(2);
  const [show, setShow] = useState<"both" | "slots" | "resources">("both");
  const s = slotModel(n);
  const r = resourceModel(n);

  const W = 640;
  const H = 240;
  const P = { l: 20, r: 20, t: 16, b: 34 };
  const yMax = normal(0, SD_ONE) * 1.05;
  const x = (deg: number) => P.l + ((deg + 180) / 360) * (W - P.l - P.r);
  const y = (d: number) => P.t + (1 - d / yMax) * (H - P.t - P.b);
  const pts = (f: (x: number) => number) =>
    Array.from({ length: 181 }, (_, i) => -180 + i * 2)
      .map((d) => `${x(d)},${y(f(d))}`)
      .join(" ");

  return (
    <Frame
      title="Explore: slots or a shared resource?"
      caption="Two illustrative models with made-up numbers, not real data. Imagine remembering several coloured squares, then picking one square's colour on a colour wheel. The curves show how far off your answer would be under each model."
    >
      <Slider label="Squares to remember" value={n} min={1} max={6} step={1} onChange={setN} />
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={show === "both"} onClick={() => setShow("both")}>Both models</Pill>
        <Pill active={show === "slots"} onClick={() => setShow("slots")}>Slot model only</Pill>
        <Pill active={show === "resources"} onClick={() => setShow("resources")}>Resource model only</Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`With ${n} squares: the slot model stores each square with probability ${Math.round(s.pStored * 100)}% and otherwise guesses; the resource model stores every square but with error spread of about ${Math.round(r.sd)} degrees.`}
      >
        <line x1={P.l} x2={W - P.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[-180, -90, 0, 90, 180].map((d) => (
          <g key={d}>
            <line x1={x(d)} x2={x(d)} y1={P.t} y2={y(0)} stroke={C.grid} />
            <text x={x(d)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {d === 0 ? "exactly right" : `${d > 0 ? "+" : ""}${d}°`}
            </text>
          </g>
        ))}
        <text x={W / 2} y={H - 2} textAnchor="middle" fontSize="11" fill={C.soft}>how far your chosen colour is from the true one</text>
        {show !== "resources" && <polyline fill="none" stroke={C.a} strokeWidth={2.5} points={pts(s.density)} />}
        {show !== "slots" && <polyline fill="none" stroke={C.b} strokeWidth={2.5} strokeDasharray={show === "both" ? "6 4" : undefined} points={pts(r.density)} />}
      </svg>
      <div className="mt-2 grid gap-3 text-sm sm:grid-cols-2">
        <p className={show === "resources" ? "opacity-40" : ""}>
          <span className="font-semibold" style={{ color: C.a }}>Slot model</span> ({SLOTS} slots): each square is either stored sharply or not at all.{" "}
          Chance a given square is stored: <strong>{Math.round(s.pStored * 100)}%</strong>. The rest are pure guesses, the flat floor under the curve.
        </p>
        <p className={show === "slots" ? "opacity-40" : ""}>
          <span className="font-semibold" style={{ color: C.b }}>Resource model</span>: every square gets a share of one pool.{" "}
          Each extra square makes every memory blurrier: typical error about <strong>{Math.round(r.sd)}°</strong>.
        </p>
      </div>
    </Frame>
  );
}
