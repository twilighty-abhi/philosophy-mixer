"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

const PEOPLE = 2000;
const W = 640;
const H = 200;
const PAD = { l: 60, r: 20, t: 20, b: 34 };

// Illustrative model of the Chen and Risen (2010) critique. Each simulated person has fixed true
// liking for two items. Ratings are true liking plus noise. The researcher picks pairs that were
// rated about the same, the person chooses (guided by true liking), then rates again with fresh
// noise. Attitudes never change unless the "real change" slider is above zero.
function simulate(noise: number, change: number, seed: number) {
  const rand = rng(seed);
  let spreadSum = 0;
  let n = 0;
  let tries = 0;
  while (n < PEOPLE && tries < PEOPLE * 50) {
    tries++;
    const ta = gauss(rand);
    const tb = gauss(rand);
    const ra1 = ta + noise * gauss(rand);
    const rb1 = tb + noise * gauss(rand);
    if (Math.abs(ra1 - rb1) > 0.25) continue; // only pairs that were first rated about equal
    const choseA = ta + 0.3 * gauss(rand) > tb + 0.3 * gauss(rand);
    const ra2 = ta + noise * gauss(rand) + (choseA ? change : -change);
    const rb2 = tb + noise * gauss(rand) + (choseA ? -change : change);
    const chosen = choseA ? ra2 - ra1 : rb2 - rb1;
    const rejected = choseA ? rb2 - rb1 : ra2 - ra1;
    spreadSum += chosen - rejected;
    n++;
  }
  return n ? spreadSum / n : 0;
}

export function FreeChoiceArtifact() {
  const [noise, setNoise] = useState(0.7);
  const [change, setChange] = useState(0);
  const spread = useMemo(() => simulate(noise, change, 11), [noise, change]);
  const MAXS = 2;
  const x = (v: number) => PAD.l + (v / MAXS) * (W - PAD.l - PAD.r);
  const artefact = useMemo(() => simulate(noise, 0, 11), [noise]);

  return (
    <Frame
      title="Model: spreading of alternatives with no change of mind"
      caption="An illustrative simulation, not data. Simulated people rate two items they like about equally, choose one, then rate again. Even with real attitude change set to zero, the chosen item seems to rise and the rejected one to fall, because the choice reveals which item they truly preferred and the first ratings were partly noise. This is the problem Chen and Risen (2010) pointed out."
    >
      <div className="space-y-2">
        <Slider label="Noise in each rating" value={noise} min={0} max={1.5} step={0.05} onChange={setNoise} format={(v) => v.toFixed(2)} />
        <Slider label="Real attitude change" value={change} min={0} max={0.5} step={0.05} onChange={setChange} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average spread between chosen and rejected items: ${spread.toFixed(2)} rating points, of which ${artefact.toFixed(2)} would appear with no real attitude change.`}
      >
        {[0, 0.5, 1, 1.5, 2].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={PAD.l} y={14} fontSize="12" fill={C.soft}>
          Average spread (rating points)
        </text>
        <text x={PAD.l - 8} y={70} textAnchor="end" fontSize="12" fill="currentColor">
          Measured
        </text>
        <rect x={x(0)} y={52} width={Math.max(2, x(Math.min(MAXS, spread)) - x(0))} height={28} rx="3" fill={C.b} />
        <text x={x(Math.min(MAXS, spread)) + 6} y={70} fontSize="12" fill="currentColor">
          {spread.toFixed(2)}
        </text>
        <text x={PAD.l - 8} y={130} textAnchor="end" fontSize="12" fill="currentColor">
          Artefact
        </text>
        <rect x={x(0)} y={112} width={Math.max(2, x(Math.min(MAXS, artefact)) - x(0))} height={28} rx="3" fill={C.a} />
        <text x={x(Math.min(MAXS, artefact)) + 6} y={130} fontSize="12" fill="currentColor">
          {artefact.toFixed(2)}
        </text>
      </svg>
      <p className="mt-2 text-sm">
        <span className="text-muted">Measured</span> is the spread a researcher would see. <span className="text-muted">Artefact</span> is how much of it appears with no attitude change at all.{" "}
        {change === 0 ? "Right now every bit of the measured spread is artefact." : "Only the difference between the two bars is real change."}
      </p>
    </Frame>
  );
}
