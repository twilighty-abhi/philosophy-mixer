"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, phi, rng } from "../shared";

const COLS = 40;
const ROWS = 28;
const CELL = 14;
const W = COLS * CELL;
const H = ROWS * CELL;

type Subject = "salmon" | "brain";
type Rule = "none" | "strict" | "fwe" | "fdr";

const RULES: { id: Rule; label: string; note: string }[] = [
  { id: "none", label: "No correction (p < 0.05 each)", note: "Each voxel gets a 5% false-alarm chance, so false alarms pile up." },
  { id: "strict", label: "Stricter, uncorrected (p < 0.001)", note: "Fewer false alarms, but still no account of how many tests were run." },
  { id: "fwe", label: "Family-wise correction", note: "Bonferroni: divides 0.05 by the number of voxels, so the chance of even one false alarm anywhere is about 5%." },
  { id: "fdr", label: "False discovery rate", note: "Benjamini-Hochberg: allows some false alarms but keeps them to about 5% of the voxels it reports." },
];

function inMask(c: number, r: number, subject: Subject) {
  const x = c + 0.5;
  const y = r + 0.5;
  if (subject === "brain") return ((x - 20) / 18.5) ** 2 + ((y - 14) / 12.5) ** 2 <= 1;
  const body = ((x - 17) / 14) ** 2 + ((y - 14) / 7.5) ** 2 <= 1;
  const tail = x >= 29 && x <= 38 && Math.abs(y - 14) <= (x - 29) * 0.85;
  return body || tail;
}

const inTrue = (c: number, r: number) => (c + 0.5 - 13) ** 2 + (r + 0.5 - 11) ** 2 <= 3.6 ** 2;

// inverse of the normal cumulative distribution, by bisection on phi
function zFor(p: number) {
  let lo = -10;
  let hi = 10;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (1 - phi(mid) > p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export function FalsePositiveMap() {
  const [subject, setSubject] = useState<Subject>("salmon");
  const [rule, setRule] = useState<Rule>("none");
  const [effect, setEffect] = useState(3);
  const [seed, setSeed] = useState(3);
  const [reveal, setReveal] = useState(false);

  const voxels = useMemo(() => {
    const r = rng(seed);
    const out: { c: number; r: number; z: number; real: boolean }[] = [];
    for (let row = 0; row < ROWS; row++)
      for (let c = 0; c < COLS; c++) {
        const noise = gauss(r);
        if (!inMask(c, row, subject)) continue;
        const real = subject === "brain" && inTrue(c, row);
        out.push({ c, r: row, z: noise + (real ? effect : 0), real });
      }
    return out;
  }, [seed, subject, effect]);

  const m = voxels.length;
  const threshold = useMemo(() => {
    if (rule === "none") return zFor(0.05);
    if (rule === "strict") return zFor(0.001);
    if (rule === "fwe") return zFor(0.05 / m);
    // Benjamini-Hochberg at q = 0.05 (one-sided tests)
    const ps = voxels.map((v) => 1 - phi(v.z)).sort((a, b) => a - b);
    let k = -1;
    for (let i = 0; i < ps.length; i++) if (ps[i] <= ((i + 1) / m) * 0.05) k = i;
    return k < 0 ? Infinity : zFor(ps[k]) - 1e-9;
  }, [rule, voxels, m]);

  const lit = voxels.filter((v) => v.z > threshold);
  const falseHits = lit.filter((v) => !v.real).length;
  const trueTotal = voxels.filter((v) => v.real).length;
  const trueHits = lit.length - falseHits;
  const ruleInfo = RULES.find((k) => k.id === rule)!;

  return (
    <Frame
      title="Scan simulator: the false-positive trap"
      caption="A simulation, not real scan data. Every voxel gets random noise; in the living brain, one small patch also gets a real effect. Each voxel is then tested against the chosen threshold. With no correction, about 5% of pure-noise voxels light up: the dead salmon effect."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={subject === "salmon"} onClick={() => setSubject("salmon")}>
          Dead salmon (pure noise)
        </Pill>
        <Pill active={subject === "brain"} onClick={() => setSubject("brain")}>
          Living brain with one real effect
        </Pill>
        <Pill onClick={() => setSeed(seed + 1)}>New scan</Pill>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {RULES.map((k) => (
          <Pill key={k.id} active={rule === k.id} onClick={() => setRule(k.id)}>
            {k.label}
          </Pill>
        ))}
      </div>
      {subject === "brain" && (
        <div className="mt-2 space-y-2">
          <Slider label="Size of the real effect" value={effect} min={0} max={5} step={0.25} onChange={setEffect} format={(v) => v.toFixed(2)} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} />
            Outline the real effect
          </label>
        </div>
      )}

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${subject === "salmon" ? "Dead salmon" : "Living brain"} scan with ${m} voxels. ${lit.length} voxels pass the threshold, of which ${falseHits} are false alarms.`}
      >
        {voxels.map((v) => {
          const on = v.z > threshold;
          return (
            <rect
              key={`${v.c}-${v.r}`}
              x={v.c * CELL + 0.5}
              y={v.r * CELL + 0.5}
              width={CELL - 1}
              height={CELL - 1}
              fill={on ? C.b : "currentColor"}
              fillOpacity={on ? Math.min(1, 0.55 + (v.z - Math.min(threshold, 6)) * 0.15) : 0.08}
            />
          );
        })}
        {subject === "salmon" && <circle cx={7 * CELL} cy={12.5 * CELL} r="5" fill="none" stroke={C.soft} strokeWidth="1.5" />}
        {subject === "brain" && reveal && <circle cx={13 * CELL} cy={11 * CELL} r={3.6 * CELL} fill="none" stroke={C.good} strokeWidth="2.5" strokeDasharray="6 4" />}
      </svg>

      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Voxels tested: <strong className="tabular-nums">{m}</strong>
          <span className="text-muted"> · threshold z {Number.isFinite(threshold) ? `> ${threshold.toFixed(2)}` : ": nothing passes"}</span>
        </p>
        <p>
          Lit up: <strong className="tabular-nums">{lit.length}</strong> ·{" "}
          <span style={{ color: falseHits ? C.bad : undefined }}>
            false alarms <strong className="tabular-nums">{falseHits}</strong>
          </span>
          {subject === "brain" && (
            <>
              {" "}
              · real effect found in <strong className="tabular-nums">{trueHits}</strong> of {trueTotal} voxels
            </>
          )}
        </p>
      </div>
      <p className="mt-1 text-sm text-muted" aria-live="polite">
        {ruleInfo.note}
        {rule === "none" ? ` With ${m} voxels, about ${Math.round(m * 0.05)} false alarms are expected by chance alone.` : ""}
      </p>
    </Frame>
  );
}
