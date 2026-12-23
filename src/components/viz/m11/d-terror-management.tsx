"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const W = 640;

function Judges() {
  const H = 220;
  const base = 180;
  const max = 500;
  const y = (v: number) => base - (v / max) * 150;
  const bars = [
    { label: "Control questionnaire", v: 50, c: C.a },
    { label: "Thought about own death", v: 455, c: C.b },
  ];
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Average bond set by judges: about 50 dollars after a control questionnaire, about 455 dollars after a mortality-salience questionnaire.">
        {[0, 100, 200, 300, 400, 500].map((g) => (
          <g key={g}>
            <line x1={70} x2={W - 20} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={62} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              ${g}
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const x = 160 + i * 240;
          return (
            <g key={b.label}>
              <rect x={x} y={y(b.v)} width={120} height={base - y(b.v)} rx="4" fill={b.c} />
              <text x={x + 60} y={y(b.v) - 6} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
                about ${b.v}
              </text>
              <text x={x + 60} y={base + 18} textAnchor="middle" fontSize="12" fill="currentColor">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm">
        Rosenblatt and colleagues 1989, experiment 1. Municipal court judges set a bond for a hypothetical woman charged with prostitution. Those who had first answered questions about their own death set much harsher bonds. The figures of 22 judges and about $455 against $50 come from a later review, not from the paper&apos;s abstract, which confirms only that bonds were especially harsh.
      </p>
    </div>
  );
}

function Meta() {
  const H = 160;
  const x = (r: number) => 40 + r * (W - 80);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Average correlation of 0.35 across 277 mortality-salience experiments, shown on a scale from 0 to 1.">
        <line x1={x(0)} x2={x(1)} y1={70} y2={70} stroke={C.grid} strokeWidth="8" strokeLinecap="round" />
        <line x1={x(0)} x2={x(0.35)} y1={70} y2={70} stroke={C.b} strokeWidth="8" strokeLinecap="round" />
        <circle cx={x(0.35)} cy={70} r="9" fill={C.b} />
        <text x={x(0.35)} y={48} textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
          r = .35
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <text key={g} x={x(g)} y={100} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g}
          </text>
        ))}
        <text x={x(0)} y={124} fontSize="11" fill={C.soft}>
          no relationship
        </text>
        <text x={x(1)} y={124} textAnchor="end" fontSize="11" fill={C.soft}>
          perfect relationship
        </text>
      </svg>
      <p className="mt-1 text-sm">
        Burke, Martens and Faucher 2010 pooled 277 experiments from 164 articles and found a moderate average effect, r = .35. It was larger for American participants, for college students, when there was a longer delay between the death reminder and the measure, and when the outcome was an attitude about people. Taken at face value, this is a large literature with a solid average effect.
      </p>
    </div>
  );
}

function ManyLabs() {
  const H = 170;
  // 21 labs drawn as a grid of identical markers: the abstract reports no replication in any condition,
  // not lab-by-lab effect sizes, so no lab is given a value here.
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Twenty-one labs with 2,220 participants in total ran the same preregistered study. The mortality-salience effect was not replicated in any condition.">
        {Array.from({ length: 21 }, (_, i) => {
          const cx = 60 + (i % 7) * 85;
          const cy = 30 + Math.floor(i / 7) * 45;
          return (
            <g key={i}>
              <rect x={cx - 28} y={cy - 14} width={56} height={28} rx="6" fill="none" stroke={C.soft} />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fill={C.soft}>
                lab {i + 1}
              </text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
          2,220 participants · effect not replicated in any condition
        </text>
      </svg>
      <p className="mt-1 text-sm">
        Klein and colleagues 2022, Many Labs 4. Twenty-one labs ran a preregistered replication of a classic mortality-salience study (Greenberg and colleagues 1994, not the judges study), some with the original authors involved and some without. The effect did not appear under any condition. The authors concluded the original was either a false positive or depends on conditions not yet understood or no longer present.
      </p>
    </div>
  );
}

// Illustrative model, not a reanalysis of terror management studies. Each simulated study
// measures a true effect with sampling noise; only significant positive results get published.
function BiasModel() {
  const [trueD, setTrueD] = useState(0.1);
  const [n, setN] = useState(25);
  const K = 200;
  const sim = useMemo(() => {
    const r = rng(7);
    const se = Math.sqrt(2 / n);
    const all: { d: number; pub: boolean }[] = [];
    for (let i = 0; i < K; i++) {
      const d = trueD + gauss(r) * se;
      const sig = d / se > 1.96;
      all.push({ d, pub: sig || r() < 0.05 });
    }
    const pub = all.filter((s) => s.pub);
    const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
    return { all, pub, meanAll: mean(all.map((s) => s.d)), meanPub: mean(pub.map((s) => s.d)) };
  }, [trueD, n]);
  const H = 190;
  const lo = -1;
  const hi = 1.5;
  const x = (d: number) => 30 + ((Math.max(lo, Math.min(hi, d)) - lo) / (hi - lo)) * (W - 60);
  const r2 = rng(11);
  return (
    <div>
      <div className="mt-3 space-y-2">
        <Slider label="True effect" value={trueD} min={0} max={0.5} step={0.05} onChange={setTrueD} format={(v) => v.toFixed(2)} />
        <Slider label="People per group" value={n} min={10} max={150} step={5} onChange={setN} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Model with a true effect of ${trueD.toFixed(2)} and ${n} people per group. Of ${K} simulated studies, ${sim.pub.length} are published. Average of all studies ${sim.meanAll.toFixed(2)}; average of published studies ${sim.meanPub.toFixed(2)}.`}
      >
        <text x={30} y={16} fontSize="11" fill={C.soft}>
          All {K} studies run
        </text>
        <text x={30} y={106} fontSize="11" fill={C.soft}>
          The {sim.pub.length} that get published
        </text>
        {sim.all.map((s, i) => (
          <circle key={`a${i}`} cx={x(s.d)} cy={30 + r2() * 44} r="3" fill={C.soft} fillOpacity="0.6" />
        ))}
        {sim.pub.map((s, i) => (
          <circle key={`p${i}`} cx={x(s.d)} cy={120 + r2() * 34} r="3" fill={C.b} />
        ))}
        <line x1={x(trueD)} x2={x(trueD)} y1={22} y2={160} stroke={C.a} strokeWidth="2" />
        <line x1={x(sim.meanPub)} x2={x(sim.meanPub)} y1={112} y2={160} stroke={C.b} strokeWidth="2" strokeDasharray="4 3" />
        {[-1, -0.5, 0, 0.5, 1, 1.5].map((g) => (
          <text key={g} x={x(g)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g}
          </text>
        ))}
      </svg>
      <p className="mt-1 text-sm">
        True effect <strong style={{ color: C.a }}>{trueD.toFixed(2)}</strong>. Average of the published studies{" "}
        <strong style={{ color: C.b }}>{sim.meanPub.toFixed(2)}</strong>. With small studies, the published literature can show a sizeable effect even when the true effect is tiny or zero. A large, preregistered replication that publishes whatever it finds avoids this filter.
      </p>
    </div>
  );
}

export function TerrorManagementEvidence() {
  const [tab, setTab] = useState(0);
  const tabs = ["1. The judges (1989)", "2. The meta-analysis (2010)", "3. Many Labs 4 (2022)", "4. How a literature can mislead"];
  return (
    <Frame
      title="Terror management: a finding and its replication"
      caption="Tabs 1 to 3 show real results from the studies in this lesson. Tab 4 is an illustrative model of publication bias, not a reanalysis of terror management research: critics raise bias as a concern, but the 2010 meta-analysis itself does not report it."
    >
      <div className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <Pill key={t} active={tab === i} onClick={() => setTab(i)}>
            {t}
          </Pill>
        ))}
      </div>
      {tab === 0 && <Judges />}
      {tab === 1 && <Meta />}
      {tab === 2 && <ManyLabs />}
      {tab === 3 && <BiasModel />}
    </Frame>
  );
}
