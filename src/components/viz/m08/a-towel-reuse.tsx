"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real figures from Goldstein, Cialdini and Griskevicius (2008), as reported by Bohner and
// Schlueter (2014), plus a description (no reuse rates) of the German direct replication.

type View = "exp1" | "exp2" | "rep";

const DATA: Record<"exp1" | "exp2", { label: string; v: number; c: string }[]> = {
  exp1: [
    { label: "Standard environmental card", v: 35.1, c: C.b },
    { label: "\"Most guests reuse\" card", v: 44.1, c: C.a },
  ],
  exp2: [
    { label: "Standard message", v: 37.2, c: C.b },
    { label: "Other norm messages (combined)", v: 42.8, c: C.a },
    { label: "\"Guests in this room\" norm", v: 49.3, c: C.good },
  ],
};

const W = 640;
const H = 240;
const PAD = { l: 44, r: 12, t: 16, b: 46 };

export function TowelReuse() {
  const [view, setView] = useState<View>("exp1");
  const y = (v: number) => PAD.t + (1 - v / 60) * (H - PAD.t - PAD.b);
  const bars = view === "rep" ? [] : DATA[view];
  const gw = (W - PAD.l - PAD.r) / Math.max(bars.length, 1);
  const bw = Math.min(110, gw - 30);
  const label =
    view === "rep"
      ? "German direct replication: no reuse percentages shown; norm messages were no better than the standard message."
      : `Towel reuse rates, ${view === "exp1" ? "experiment 1" : "experiment 2"}: ${bars.map((b) => `${b.label} ${b.v}%`).join(", ")}.`;

  return (
    <Frame
      title="The hotel towel study, and what happened when it was repeated"
      caption="Real figures from the original two experiments (Goldstein, Cialdini and Griskevicius 2008, as reported by Bohner and Schlüter 2014). The replication panel describes the result in words because its reuse rates are not given here."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "exp1"} onClick={() => setView("exp1")}>
          Original, experiment 1
        </Pill>
        <Pill active={view === "exp2"} onClick={() => setView("exp2")}>
          Original, experiment 2
        </Pill>
        <Pill active={view === "rep"} onClick={() => setView("rep")}>
          Direct replication, Germany
        </Pill>
      </div>

      {view !== "rep" ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
          {[0, 15, 30, 45, 60].map((g) => (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
              <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                {g}%
              </text>
            </g>
          ))}
          {bars.map((b, i) => {
            const cx = PAD.l + gw * i + gw / 2;
            return (
              <g key={b.label}>
                <rect x={cx - bw / 2} y={y(b.v)} width={bw} height={H - PAD.b - y(b.v)} rx={3} fill={b.c} />
                <text x={cx} y={y(b.v) - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                  {b.v}%
                </text>
                <text x={cx} y={H - 24} textAnchor="middle" fontSize="12" fill="currentColor">
                  {b.label}
                </text>
              </g>
            );
          })}
          <text x={PAD.l} y={H - 6} fontSize="11" fill={C.soft}>
            Share of guests who reused towels
          </text>
        </svg>
      ) : (
        <div className="mt-3 rounded-lg border border-line p-4 text-sm">
          <p>
            <strong>Bohner and Schlüter (2014)</strong> repeated the study as closely as they could in two German hotels, with 724 and 204 towel-reuse
            observations.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Descriptive-norm messages were no more effective than the standard environmental message.</li>
            <li>In the first study, the &quot;same room&quot; norm did worse than the general hotel-guest norm, the opposite of the original.</li>
          </ul>
          <p className="mt-2 text-muted">
            One failed repeat in one setting does not prove the effect is zero everywhere, but the room-specific advantage is not secure.
          </p>
        </div>
      )}
      <p className="mt-3 text-sm">
        {view === "exp1" && "The card about other guests beat the standard environmental appeal by 9 percentage points."}
        {view === "exp2" && "The more closely the norm matched the guest's own situation, the higher the reuse in this experiment."}
        {view === "rep" && "One famous result, one careful repeat that did not find it. That is why social proof is rated mixed."}
      </p>
    </Frame>
  );
}
