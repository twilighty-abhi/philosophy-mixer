"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// The learner adjusts the lower line until both shafts look equal. The comparison figures
// (about a fifth longer for American undergraduates; San foragers unaffected) are from
// Segall and colleagues' data as reported by Henrich, Heine and Norenzayan (2010).
const W = 640;
const H = 200;
const FIXED = 220;
const CX = W / 2;

function Fins({ x, y, out }: { x: number; y: number; out: number }) {
  // out = +1 draws both fins to the right of the end point, -1 to the left.
  const dx = 18 * out;
  return (
    <>
      <line x1={x} y1={y} x2={x + dx} y2={y - 14} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + dx} y2={y + 14} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

export function MullerLyer() {
  const [len, setLen] = useState(180);
  const [shown, setShown] = useState(false);
  const diff = (len - FIXED) / FIXED;

  const a = { l: CX - FIXED / 2, r: CX + FIXED / 2, y: 60 };
  const b = { l: CX - len / 2, r: CX + len / 2, y: 145 };

  return (
    <Frame
      title="Try it: the Müller-Lyer illusion"
      caption="Move the slider until the two horizontal shafts look the same length to you, then reveal. In the data reviewed by Henrich, Heine and Norenzayan (2010), American undergraduates sat at the extreme end: they needed one line about a fifth longer than the other before judging them equal. San foragers of the Kalahari were not affected by the illusion."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={shown ? `Top shaft ${FIXED} units, bottom shaft ${len} units: the bottom is ${Math.round(diff * 100)}% ${diff >= 0 ? "longer" : "shorter"}.` : "Two lines: the top has fins pointing outwards, the bottom has arrowheads. Adjust the bottom line until they look equal."}
      >
        <line x1={a.l} x2={a.r} y1={a.y} y2={a.y} stroke="currentColor" strokeWidth="2.5" />
        <Fins x={a.l} y={a.y} out={-1} />
        <Fins x={a.r} y={a.y} out={1} />
        <line x1={b.l} x2={b.r} y1={b.y} y2={b.y} stroke="currentColor" strokeWidth="2.5" />
        <Fins x={b.l} y={b.y} out={1} />
        <Fins x={b.r} y={b.y} out={-1} />
        {shown && (
          <g>
            {[a.l, a.r].map((v) => (
              <line key={`a${v}`} x1={v} x2={v} y1={a.y - 24} y2={b.y + 24} stroke={C.b} strokeDasharray="4 4" />
            ))}
            {[b.l, b.r].map((v) => (
              <line key={`b${v}`} x1={v} x2={v} y1={b.y - 24} y2={b.y + 24} stroke={C.a} strokeWidth="2" />
            ))}
          </g>
        )}
      </svg>
      <Slider label="Length of the lower line" value={len} min={150} max={300} step={1} onChange={(v) => { setLen(v); setShown(false); }} />
      <div className="mt-3 text-sm" aria-live="polite">
        {shown ? (
          <p>
            Your lower line is <strong className="tabular-nums">{Math.abs(Math.round(diff * 100))}% {diff >= 0 ? "longer" : "shorter"}</strong> than the top
            one. {diff > 0.05 ? "Like the American undergraduates in the review, you needed the arrowhead line made longer before it looked equal." : "You were barely affected, at least this time. Try it again on someone else."}
          </p>
        ) : (
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setShown(true)}>
            They look equal: reveal the true lengths
          </button>
        )}
      </div>
    </Frame>
  );
}
