"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

const W = 640;
const H = 320;

// Illustrative scale factors, chosen to show the direction of the distortion, not measured values.
// 1 = drawn by body size. Larger = more cortical space than body size would suggest.
const MAP = { head: 1.25, lips: 2.6, tongue: 2.6, hand: 2.8, trunk: 0.6, arm: 0.8, leg: 0.6, foot: 1.1 };

export function HomunculusMorph() {
  const [m, setM] = useState(0);
  const k = (f: number) => 1 + (f - 1) * m;
  const cx = 200;
  const neckY = 108;
  const headR = 34 * k(MAP.head);
  const headCy = neckY - headR;
  const trunkW = 70 * k(MAP.trunk);
  const trunkH = 110 * k(MAP.trunk);
  const trunkTop = neckY;
  const trunkBot = trunkTop + trunkH;
  const armL = 80 * k(MAP.arm);
  const legL = 85 * k(MAP.leg);
  const handR = 10 * k(MAP.hand);
  const footW = 22 * k(MAP.foot);
  const lipsW = 18 * k(MAP.lips);
  const lipsH = 5 * k(MAP.lips);
  const tongue = 6 * k(MAP.tongue);
  const shoulderY = trunkTop + 12;
  const label = m < 0.1 ? "drawn in proportion to body size" : m > 0.9 ? "drawn in proportion to cortical space" : "part way between body size and cortical space";

  const arm = (side: -1 | 1) => {
    const x0 = cx + side * (trunkW / 2);
    const x1 = x0 + side * armL * 0.75;
    const y1 = shoulderY + armL * 0.65;
    return (
      <g>
        <line x1={x0} y1={shoulderY} x2={x1} y2={y1} stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity="0.55" />
        <circle cx={x1 + side * handR * 0.6} cy={y1 + handR * 0.6} r={handR} fill={C.b} />
      </g>
    );
  };
  const leg = (side: -1 | 1) => {
    const x0 = cx + side * (trunkW / 4);
    const y1 = trunkBot + legL;
    return (
      <g>
        <line x1={x0} y1={trunkBot} x2={x0 + side * 6} y2={y1} stroke="currentColor" strokeWidth="11" strokeLinecap="round" opacity="0.55" />
        <ellipse cx={x0 + side * (6 + footW / 3)} cy={y1 + 4} rx={footW / 2} ry={6} fill="currentColor" opacity="0.55" />
      </g>
    );
  };

  return (
    <Frame
      title="Try it: the body as the cortex sees it"
      caption="Illustrative proportions chosen to show the direction of the distortion, not measured values. Parts with dense sensation or fine control, such as the hands, lips and tongue, get far more cortical space than their size suggests; the back and legs get less."
    >
      <Slider label="Body size to cortical space" value={m} min={0} max={1} step={0.01} onChange={setM} format={(v) => `${Math.round(v * 100)}%`} />
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`A figure ${label}. As it shifts towards cortical space, the hands, lips and tongue grow and the trunk and legs shrink.`}>
        <g transform={`translate(0 ${Math.max(0, 40 - (neckY - 2 * headR))})`}>
          {leg(-1)}
          {leg(1)}
          <rect x={cx - trunkW / 2} y={trunkTop} width={trunkW} height={trunkH} rx={trunkW / 3} fill="currentColor" opacity="0.4" />
          {arm(-1)}
          {arm(1)}
          <circle cx={cx} cy={headCy} r={headR} fill="currentColor" opacity="0.4" />
          <circle cx={cx - headR * 0.35} cy={headCy - headR * 0.25} r={3} fill="currentColor" />
          <circle cx={cx + headR * 0.35} cy={headCy - headR * 0.25} r={3} fill="currentColor" />
          <ellipse cx={cx} cy={headCy + headR * 0.45} rx={lipsW} ry={lipsH} fill={C.bad} />
          <ellipse cx={cx} cy={headCy + headR * 0.45 + lipsH + tongue * 0.4} rx={tongue} ry={tongue * 0.7} fill={C.bad} opacity="0.7" />
        </g>
        <g transform="translate(400 70)" fontSize="12">
          <text x="0" y="0" fontWeight="600" fill="currentColor">
            What gets more space
          </text>
          <circle cx="6" cy="22" r="6" fill={C.b} />
          <text x="18" y="26" fill="currentColor">
            hands
          </text>
          <circle cx="6" cy="44" r="6" fill={C.bad} />
          <text x="18" y="48" fill="currentColor">
            lips and tongue
          </text>
          <text x="0" y="86" fontWeight="600" fill="currentColor">
            What gets less
          </text>
          <text x="0" y="108" fill={C.soft}>
            back and trunk, legs
          </text>
          <text x="0" y="150" fill={C.soft}>
            <tspan x="0" dy="0">Space follows how densely a part</tspan>
            <tspan x="0" dy="16">senses, or how finely it is</tspan>
            <tspan x="0" dy="16">controlled, not how big it is.</tspan>
          </text>
        </g>
      </svg>
    </Frame>
  );
}
