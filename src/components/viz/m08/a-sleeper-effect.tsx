"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Illustrative model, not data. A message from a credible source fades slowly. A message
// attached to a discounting cue (such as an untrustworthy source) starts low. If the conditions
// identified by Kumkale and Albarracin (2004) are all met, the cue is forgotten faster than the
// message and persuasion rises over time: the sleeper effect. Otherwise it stays low.

const CONDITIONS = [
  { id: "msg", label: "The message itself has a strong initial impact" },
  { id: "cue", label: "The discounting cue also has a strong initial impact" },
  { id: "after", label: "The cue comes after the message, not before" },
  { id: "think", label: "The audience is motivated or able to think about the message" },
] as const;

const WEEKS = 6;
const W = 640;
const H = 250;
const PAD = { l: 44, r: 16, t: 14, b: 36 };

export function SleeperEffect() {
  const [on, setOn] = useState<Record<string, boolean>>({ msg: true, cue: true, after: true, think: true });
  const all = CONDITIONS.every((c) => on[c.id]);

  const credible = (t: number) => 0.45 + 0.3 * Math.exp(-t / 3);
  const discounted = (t: number) => (all ? 0.25 + 0.27 * (1 - Math.exp(-t / 1.6)) : 0.25 * Math.exp(-t / 8));

  const x = (t: number) => PAD.l + (t / WEEKS) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const pts = (f: (t: number) => number) =>
    Array.from({ length: 61 }, (_, i) => (i / 60) * WEEKS)
      .map((t) => `${x(t)},${y(f(t))}`)
      .join(" ");

  return (
    <Frame
      title="The sleeper effect: when a doubtful message gains ground"
      caption="An illustrative model, not data. It shows the pattern the sleeper-effect meta-analysis describes: a discounted message gains ground over time only when all the listed conditions hold. Untick any condition and the effect disappears."
    >
      <fieldset className="space-y-1 text-sm">
        <legend className="text-muted">Conditions from the meta-analysis (Kumkale and Albarracín 2004)</legend>
        {CONDITIONS.map((c) => (
          <label key={c.id} className="flex items-center gap-2">
            <input type="checkbox" checked={on[c.id]} onChange={(e) => setOn((o) => ({ ...o, [c.id]: e.target.checked }))} />
            {c.label}
          </label>
        ))}
      </fieldset>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Message from a credible source
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Same message with a discounting cue
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={
          all
            ? "Model: with all conditions met, persuasion from the discounted message rises over six weeks and nearly catches up with the credible message."
            : "Model: with a condition missing, persuasion from the discounted message stays low over six weeks, so there is no sleeper effect."
        }
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
        ))}
        <text x={PAD.l - 8} y={y(1) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          more
        </text>
        <text x={PAD.l - 8} y={y(0) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          less
        </text>
        <text x={14} y={y(0.5)} fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${y(0.5)})`} textAnchor="middle">
          agreement
        </text>
        {Array.from({ length: WEEKS + 1 }, (_, t) => (
          <text key={t} x={x(t)} y={H - 12} textAnchor={t === 0 ? "start" : t === WEEKS ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {t === 0 ? "just after" : `week ${t}`}
          </text>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts(credible)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={pts(discounted)} />
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {all
          ? "All conditions met: over time people remember the message but lose track of why they doubted it, so the gap closes."
          : "A condition is missing: the doubt and the message fade together, or the message never made enough impact, so no sleeper effect appears."}
      </p>
    </Frame>
  );
}
