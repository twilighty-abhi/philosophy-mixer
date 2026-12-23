"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, rng } from "../shared";

type Theory = "classic" | "side";
const COLS = 15;
const ROWS = 5;
const N = COLS * ROWS;
const W = 640;
const H = 210;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Illustrative model of what each theory predicts, not data.
// Classic deindividuation: anonymity weakens restraint, so antisocial acts rise whatever the norm.
// SIDE: anonymity strengthens identification with the group, so people follow its local norm more,
// in whichever direction that norm points.
function shares(theory: Theory, anon: boolean, norm: number) {
  if (theory === "classic") {
    return { anti: clamp(0.15 - 0.08 * norm + (anon ? 0.4 : 0)), pro: clamp(0.15 + 0.08 * norm - (anon ? 0.08 : 0)) };
  }
  const s = anon ? 0.8 : 0.4;
  return { anti: clamp(0.08 + s * Math.max(0, -norm)), pro: clamp(0.08 + s * Math.max(0, norm)) };
}

const normLabel = (v: number) => (v < -0.15 ? "aggressive cues" : v > 0.15 ? "helpful cues" : "no clear cue");

export function CrowdSideModel() {
  const [theory, setTheory] = useState<Theory>("side");
  const [anon, setAnon] = useState(true);
  const [norm, setNorm] = useState(0.6);
  const draws = useMemo(() => {
    const r = rng(41);
    return Array.from({ length: N }, () => r());
  }, []);
  const { anti, pro } = shares(theory, anon, norm);
  const kinds = draws.map((u) => (u < anti ? "anti" : u > 1 - pro ? "pro" : "neutral"));
  const nAnti = kinds.filter((k) => k === "anti").length;
  const nPro = kinds.filter((k) => k === "pro").length;
  const fill = (k: string) => (k === "anti" ? C.bad : k === "pro" ? C.good : C.grid);

  return (
    <Frame
      title="Try it: what does anonymity do to a group?"
      caption="A model of what each theory predicts, not real data. Postmes and Spears' review found the evidence fits the social identity pattern better: in anonymous groups, behaviour tended to follow the local norm rather than turning antisocial across the board."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={theory === "classic"} onClick={() => setTheory("classic")}>
          Classic deindividuation predicts
        </Pill>
        <Pill active={theory === "side"} onClick={() => setTheory("side")}>
          Social identity (SIDE) predicts
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={!anon} onClick={() => setAnon(false)}>
          Identifiable
        </Pill>
        <Pill active={anon} onClick={() => setAnon(true)}>
          Anonymous
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="The group's local norm" value={norm} min={-1} max={1} step={0.05} onChange={setNorm} format={normLabel} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${theory === "classic" ? "Classic deindividuation" : "Social identity model"} prediction for an ${anon ? "anonymous" : "identifiable"} group with ${normLabel(norm)}: ${nAnti} of ${N} people act antisocially and ${nPro} act helpfully.`}
      >
        {kinds.map((k, i) => {
          const cx = 30 + (i % COLS) * 41;
          const cy = 24 + Math.floor(i / COLS) * 38;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy - 6} r={6} fill={fill(k)} />
              <rect x={cx - 7} y={cy + 2} width={14} height={14} rx={5} fill={fill(k)} />
              {anon && <rect x={cx - 7} y={cy - 9} width={14} height={4} fill="currentColor" opacity={0.6} />}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.bad }} />
          Antisocial: <strong className="tabular-nums">{nAnti}</strong>
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.good }} />
          Helpful: <strong className="tabular-nums">{nPro}</strong>
        </span>
        <span className="text-muted">Grey: neither. A bar across the face marks an anonymous person.</span>
      </div>
    </Frame>
  );
}
