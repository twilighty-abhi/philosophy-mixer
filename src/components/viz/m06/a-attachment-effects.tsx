"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, phi, rng } from "../shared";

// Effect sizes (Cohen's d) as reported in the meta-analyses in this lesson's research brief.
const ROWS: { label: string; d: number; src: string; ns?: boolean }[] = [
  { label: "Security → better peer competence", d: 0.39, src: "Groh and colleagues 2014: 80 samples, N = 4,441" },
  { label: "Disorganised → more behaviour problems", d: 0.34, src: "Fearon and colleagues 2010: 69 samples, N = 5,947" },
  { label: "Interventions → more sensitive parenting", d: 0.33, src: "Bakermans-Kranenburg and colleagues 2003: 70 studies, 88 effects" },
  { label: "Insecure → more behaviour problems", d: 0.31, src: "Fearon and colleagues 2010" },
  { label: "Temperament ↔ resistant attachment", d: 0.3, src: "Groh and colleagues 2017: 109 samples, N = 11,440" },
  { label: "Interventions → more secure attachment", d: 0.2, src: "Bakermans-Kranenburg and colleagues 2003" },
  { label: "Temperament ↔ security", d: 0.14, src: "Groh and colleagues 2017" },
  { label: "Avoidant → more behaviour problems", d: 0.12, src: "Fearon and colleagues 2010" },
  { label: "Resistant → more behaviour problems", d: 0.11, src: "Fearon and colleagues 2010 (not significant)", ns: true },
];

const W = 640;
const ROW = 24;
const LX = 300;
const RX = W - 16;
const MAXD = 0.9;
const H = ROWS.length * ROW + 30;
const xd = (d: number) => LX + (d / MAXD) * (RX - LX);

function Curves({ d }: { d: number }) {
  const w = 640;
  const h = 150;
  const s = 70; // pixels per SD
  const cx = w / 2 - (d * s) / 2;
  const pts = (mu: number) => {
    const out: string[] = [];
    for (let px = 0; px <= w; px += 4) {
      const z = (px - (cx + mu * s)) / s;
      out.push(`${px},${h - 18 - Math.exp(-(z * z) / 2) * (h - 34)}`);
    }
    return out.join(" ");
  };
  const overlap = 2 * phi(-Math.abs(d) / 2);
  const sup = phi(d / Math.SQRT2);
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={`Two normal curves separated by d = ${d.toFixed(2)}. They overlap by ${Math.round(overlap * 100)}%.`}>
        <polygon points={`0,${h - 18} ${pts(0)} ${w},${h - 18}`} fill={C.b} opacity={0.25} />
        <polyline points={pts(0)} fill="none" stroke={C.b} strokeWidth="2" />
        <polygon points={`0,${h - 18} ${pts(d)} ${w},${h - 18}`} fill={C.a} opacity={0.25} />
        <polyline points={pts(d)} fill="none" stroke={C.a} strokeWidth="2" />
        <line x1={0} x2={w} y1={h - 18} y2={h - 18} stroke={C.soft} />
      </svg>
      <p className="text-sm">
        At d = <strong className="tabular-nums">{d.toFixed(2)}</strong>, the two groups overlap by about <strong className="tabular-nums">{Math.round(overlap * 100)}%</strong>. Pick one person at random from each group: the person from the higher-scoring group scores higher only{" "}
        <strong className="tabular-nums">{Math.round(sup * 100)}%</strong> of the time (50% would be no difference at all).
      </p>
    </div>
  );
}

export function AttachmentEffectSizes() {
  const [sel, setSel] = useState(0);
  const r = ROWS[sel];
  return (
    <Frame
      title="How big are attachment effects?"
      caption="Dots are the pooled effect sizes reported by each meta-analysis. The curves below are an illustration that assumes two normal distributions; they show what a difference of that size looks like, not the real score distributions."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Effect sizes from attachment meta-analyses, from d = 0.11 to d = 0.39. Selected: ${r.label}, d = ${r.d}.`}>
        {[
          { d: 0.2, t: "small 0.2" },
          { d: 0.5, t: "medium 0.5" },
          { d: 0.8, t: "large 0.8" },
        ].map((g) => (
          <g key={g.d}>
            <line x1={xd(g.d)} x2={xd(g.d)} y1={4} y2={H - 22} stroke={C.grid} strokeDasharray="4 3" />
            <text x={xd(g.d)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.t}
            </text>
          </g>
        ))}
        <line x1={xd(0)} x2={xd(0)} y1={4} y2={H - 22} stroke={C.soft} />
        <text x={xd(0)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
          0
        </text>
        {ROWS.map((row, i) => {
          const cy = 14 + i * ROW;
          const on = i === sel;
          return (
            <g key={row.label} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
              <text x={LX - 10} y={cy + 4} textAnchor="end" fontSize="12" fontWeight={on ? 600 : 400} fill={on ? "currentColor" : C.soft}>
                {row.label}
              </text>
              <line x1={xd(0)} x2={xd(row.d)} y1={cy} y2={cy} stroke={on ? C.a : C.grid} strokeWidth="2" />
              <circle cx={xd(row.d)} cy={cy} r={on ? 7 : 5} fill={row.ns ? "none" : on ? C.a : C.soft} stroke={on ? C.a : C.soft} strokeWidth="2" />
              <text x={xd(row.d) + 12} y={cy + 4} fontSize="11" fill={on ? "currentColor" : C.soft}>
                {row.d.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Choose an effect">
        {ROWS.map((row, i) => (
          <button
            key={row.label}
            type="button"
            aria-pressed={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-full border px-2.5 py-0.5 text-xs ${i === sel ? "border-foreground bg-foreground text-background" : "border-line"}`}
          >
            {row.d.toFixed(2)}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">{r.src}</p>
      <div className="mt-2">
        <Curves d={r.d} />
      </div>
    </Frame>
  );
}

const SW = 300;
const SH = 220;
const N = 160;

export function AttachmentStabilityScatter() {
  const [r, setR] = useState(0.39);
  const [seed, setSeed] = useState(11);
  const pts = useMemo(() => {
    const g = rng(seed);
    return Array.from({ length: N }, () => {
      const a = gauss(g);
      const b = r * a + Math.sqrt(1 - r * r) * gauss(g);
      return [a, b] as const;
    });
  }, [r, seed]);
  const sx = (v: number) => SW / 2 + v * 42;
  const sy = (v: number) => SH / 2 - v * 36;
  return (
    <Frame
      title="What a stability of r = .39 looks like"
      caption="Simulated scores, not real data. Each dot is one child's attachment security measured twice. The overall correlation of about .39 is from Pinquart and colleagues (2013); over intervals longer than about 15 years, they found no significant stability."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={Math.abs(r - 0.39) < 0.001} onClick={() => setR(0.39)}>
          Overall: r = .39
        </Pill>
        <Pill active={r === 0} onClick={() => setR(0)}>
          No stability: r = 0
        </Pill>
        <Pill active={r === 0.9} onClick={() => setR(0.9)}>
          If it were fixed: r = .90
        </Pill>
      </div>
      <div className="mt-2">
        <Slider label="Correlation between time 1 and time 2" value={r} min={0} max={0.95} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
      </div>
      <svg viewBox={`0 0 ${SW} ${SH}`} className="mx-auto mt-2 w-full max-w-md" role="img" aria-label={`Scatter of ${N} simulated children with correlation ${r.toFixed(2)} between two measurements of attachment security.`}>
        <line x1={10} x2={SW - 10} y1={SH / 2} y2={SH / 2} stroke={C.grid} />
        <line x1={SW / 2} x2={SW / 2} y1={10} y2={SH - 10} stroke={C.grid} />
        {pts.map(([a, b], i) => (
          <circle key={i} cx={sx(a)} cy={sy(b)} r={2.6} fill={C.a} opacity={0.7} />
        ))}
        <text x={SW - 12} y={SH / 2 - 6} textAnchor="end" fontSize="10" fill={C.soft}>
          security, first time →
        </text>
        <text x={SW / 2 + 6} y={18} fontSize="10" fill={C.soft}>
          ↑ security, later
        </text>
      </svg>
      <div className="mt-1 text-center">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="text-sm text-accent underline underline-offset-2">
          New sample
        </button>
      </div>
    </Frame>
  );
}
