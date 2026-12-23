"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// The shares of variance are from Macnamara, Hambrick and Oswald (2014). The dots
// are simulated people whose practice explains exactly that share of the spread in
// skill: skill = r * practice + sqrt(1 - r^2) * everything else, with r = sqrt(share).
const DOMAINS = [
  { key: "games", label: "Games", share: 0.26, text: "26%" },
  { key: "music", label: "Music", share: 0.21, text: "21%" },
  { key: "sports", label: "Sports", share: 0.18, text: "18%" },
  { key: "education", label: "Education", share: 0.04, text: "4%" },
  { key: "professions", label: "Professions", share: 0.005, text: "under 1%" },
];

const N = 160;
const W = 640;
const H = 300;
const PAD = { l: 40, r: 12, t: 12, b: 36 };
const LIM = 3;

export function PracticeVariance() {
  const [di, setDi] = useState(0);
  const [band, setBand] = useState(1);
  const d = DOMAINS[di];
  const r = Math.sqrt(d.share);

  const base = useMemo(() => {
    const rand = rng(42);
    return Array.from({ length: N }, () => [gauss(rand), gauss(rand)] as const);
  }, []);
  const pts = base.map(([p, e]) => [p, r * p + Math.sqrt(1 - r * r) * e] as const);

  const x = (v: number) => PAD.l + ((Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (Math.max(-LIM, Math.min(LIM, v)) + LIM) / (2 * LIM)) * (H - PAD.t - PAD.b);
  const inBand = pts.filter(([p]) => Math.abs(p - band) < 0.25);
  const lo = inBand.length ? Math.min(...inBand.map(([, s]) => s)) : 0;
  const hi = inBand.length ? Math.max(...inBand.map(([, s]) => s)) : 0;
  const pctile = (z: number) => {
    // share of simulated people below this skill level
    return Math.min(99, Math.max(1, Math.round((pts.filter(([, s]) => s < z).length / N) * 100)));
  };

  return (
    <Frame
      title="How much of skill does practice explain?"
      caption={
        <>
          The percentages are real: the share of differences in performance explained by deliberate practice in the Macnamara, Hambrick and Oswald (2014) meta-analysis. The dots are simulated people, not data, built so that practice explains exactly that share.
          {d.key === "professions" ? " For professions the study reports under 1%; the simulation uses 0.5% to stand for that." : ""}
        </>
      }
    >
      <div className="flex flex-wrap gap-2">
        {DOMAINS.map((x, i) => (
          <Pill key={x.key} active={di === i} onClick={() => setDi(i)}>
            {x.label}: {x.text}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Simulated scatter of practice against skill in ${d.label}, where practice explains ${d.text} of the differences in skill. Among people with about the same practice, skill still ranges from the ${pctile(lo)}th to the ${pctile(hi)}th percentile.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <rect x={x(band - 0.25)} y={PAD.t} width={x(band + 0.25) - x(band - 0.25)} height={H - PAD.t - PAD.b} fill={C.b} opacity="0.12" />
        {pts.map(([p, s], i) => {
          const hit = Math.abs(p - band) < 0.25;
          return <circle key={i} cx={x(p)} cy={y(s)} r={hit ? 4.5 : 3.5} fill={hit ? C.b : C.a} opacity={hit ? 0.95 : 0.55} />;
        })}
        <line x1={x(-LIM)} y1={y(-LIM * r)} x2={x(LIM)} y2={y(LIM * r)} stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
        <text x={PAD.l} y={H - 12} fontSize="11" fill={C.soft}>
          less practice
        </text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          more practice
        </text>
        <text x={PAD.l + 6} y={PAD.t + 12} fontSize="11" fill={C.soft}>
          higher skill
        </text>
        <text x={PAD.l + 6} y={H - PAD.b - 6} fontSize="11" fill={C.soft}>
          lower skill
        </text>
      </svg>
      <div className="mt-2">
        <Slider label="Look at people with this much practice" value={band} min={-2} max={2} step={0.25} onChange={setBand} format={(v) => (v === 0 ? "average" : v > 0 ? `+${v} SD` : `${v} SD`)} />
      </div>
      <div className="mt-3 flex h-5 w-full overflow-hidden rounded-full border border-line" aria-hidden="true">
        <div style={{ width: `${Math.max(d.share * 100, 0.8)}%`, background: C.a }} />
        <div className="flex-1" style={{ background: C.grid }} />
      </div>
      <p className="mt-2 text-sm">
        Practice explains <strong>{d.text}</strong> of the differences in {d.label.toLowerCase()}. The rest comes from other things: researchers have proposed starting age, working memory, intelligence and genes, and some is measurement error. Among the highlighted people, who all practised about the same amount, skill still runs from about the{" "}
        <strong className="tabular-nums">{pctile(lo)}th</strong> to the <strong className="tabular-nums">{pctile(hi)}th</strong> percentile.
      </p>
    </Frame>
  );
}
