"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

type Field = { id: string; name: string; studies: string; basic: string; applied: string };

// Subfield list and short descriptions follow the module 1 brief (from OpenStax). The example
// questions are illustrations written for this course.
const FIELDS: Field[] = [
  { id: "cog", name: "Cognitive", studies: "Attention, memory, language, reasoning.", basic: "How many things can you hold in mind at once?", applied: "How should a car dashboard be designed so drivers are not overloaded?" },
  { id: "bio", name: "Biological / behavioural neuroscience", studies: "The brain and behaviour.", basic: "Which brain systems are involved in forming new memories?", applied: "How does a particular brain injury change what a patient can do?" },
  { id: "dev", name: "Developmental", studies: "Change across the lifespan.", basic: "When do infants start to understand that objects still exist out of sight?", applied: "What helps older adults stay mentally sharp?" },
  { id: "soc", name: "Social", studies: "How other people influence us.", basic: "Why do people go along with a group?", applied: "How can a public health message persuade people without backfiring?" },
  { id: "pers", name: "Personality and individual differences", studies: "How people differ in stable ways.", basic: "Do personality traits stay the same across a lifetime?", applied: "Can a personality measure predict who will thrive in a job?" },
  { id: "clin", name: "Clinical and counselling", studies: "Assessing and treating distress and disorder.", basic: "What keeps an anxiety problem going once it has started?", applied: "Which therapy works best for which problem?" },
  { id: "io", name: "Industrial-organisational", studies: "Work, hiring and teams.", basic: "What makes a group of people work well together?", applied: "Does a structured interview pick better staff than an informal chat?" },
  { id: "edu", name: "Educational and school", studies: "Learning and teaching.", basic: "Why does spreading out study sessions help memory?", applied: "How should a school timetable revision?" },
  { id: "for", name: "Forensic", studies: "Psychology and the law.", basic: "How do leading questions change what a witness remembers?", applied: "How should police run a fair line-up?" },
  { id: "health", name: "Health", studies: "Behaviour and illness.", basic: "How does stress affect the body?", applied: "How can people be helped to keep taking their medicine?" },
  { id: "quant", name: "Quantitative / psychometric", studies: "Measurement and statistics.", basic: "What does it mean for a test to measure what it claims to?", applied: "Is this new questionnaire reliable enough to use?" },
];

export function SubfieldExplorer() {
  const [sel, setSel] = useState("cog");
  const f = FIELDS.find((x) => x.id === sel) ?? FIELDS[0];
  return (
    <Frame
      title="The map of the field"
      caption="The example questions are illustrations, not a complete list. Notice that every subfield has both basic and applied questions: the line between them is blurry, and findings flow both ways."
    >
      <div className="flex flex-wrap gap-2">
        {FIELDS.map((x) => (
          <Pill key={x.id} active={sel === x.id} onClick={() => setSel(x.id)}>
            {x.name}
          </Pill>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-4 text-sm" aria-live="polite">
        <p className="font-semibold">{f.name} psychology</p>
        <p className="mt-1 text-muted">Studies: {f.studies}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg p-3" style={{ background: `color-mix(in oklab, ${C.a} 12%, transparent)` }}>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.a }}>
              A basic question
            </p>
            <p className="mt-1">{f.basic}</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: `color-mix(in oklab, ${C.b} 12%, transparent)` }}>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.b }}>
              An applied question
            </p>
            <p className="mt-1">{f.applied}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

const N = 500;
const ITEMS = 20;
const HW = 640;
const HH = 230;
const HP = { l: 40, r: 12, t: 12, b: 34 };

function logistic(z: number) {
  return 1 / (1 + Math.exp(-z));
}

// Illustrative model, not real test data. Both groups get exactly the same spread of ability.
// Some items also need knowledge that group B has had less chance to learn.
function simulate(loaded: number, penalty: number) {
  const rand = rng(1905);
  const difficulty = Array.from({ length: ITEMS }, (_, i) => -1.5 + (3 * i) / (ITEMS - 1));
  const scores: number[][] = [[], []];
  for (let g = 0; g < 2; g++) {
    for (let p = 0; p < N; p++) {
      const ability = gauss(rand);
      let s = 0;
      for (let i = 0; i < ITEMS; i++) {
        // (i * 7) % 20 spreads the loaded items across easy and hard items.
        const extra = g === 1 && (i * 7) % ITEMS < loaded ? penalty : 0;
        if (rand() < logistic(ability - difficulty[i] - extra)) s++;
      }
      scores[g].push(s);
    }
  }
  return scores;
}

export function TestItemBias() {
  const [loaded, setLoaded] = useState(0);
  const [penalty, setPenalty] = useState(1.5);
  const scores = useMemo(() => simulate(loaded, penalty), [loaded, penalty]);
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const mA = mean(scores[0]);
  const mB = mean(scores[1]);
  const hist = scores.map((g) => {
    const h = Array(ITEMS + 1).fill(0) as number[];
    g.forEach((s) => h[s]++);
    return h;
  });
  const maxH = Math.max(...hist.flat());
  const bw = (HW - HP.l - HP.r) / (ITEMS + 1);
  const x = (s: number) => HP.l + s * bw;
  const y = (c: number) => HP.t + (1 - c / maxH) * (HH - HP.t - HP.b);

  return (
    <Frame
      title="Try it: how test items can create a gap"
      caption="A simulation, not real test data. Both groups are given exactly the same spread of underlying ability. The only difference is that group B has had less chance to learn the knowledge some items rely on, such as vocabulary or facts from one culture. Any gap you see comes from the items, not from ability."
    >
      <div className="space-y-2">
        <Slider label="Items that rely on culture-specific knowledge" value={loaded} min={0} max={20} step={1} onChange={setLoaded} format={(v) => `${v} of 20`} />
        <Slider label="How much less exposure group B has had" value={penalty} min={0} max={3} step={0.25} onChange={setPenalty} format={(v) => (v === 0 ? "none" : v < 1.2 ? "a little" : v < 2.2 ? "a lot" : "very much")} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Group A: average {mA.toFixed(1)} of 20
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Group B: average {mB.toFixed(1)} of 20
        </span>
        <span className="font-semibold">Gap: {(mA - mB).toFixed(1)} points</span>
      </div>
      <svg
        viewBox={`0 0 ${HW} ${HH}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Score distributions for two simulated groups of equal ability. ${loaded} of 20 items rely on culture-specific knowledge. Group A averages ${mA.toFixed(1)}, group B ${mB.toFixed(1)}.`}
      >
        <line x1={HP.l} x2={HW - HP.r} y1={HH - HP.b} y2={HH - HP.b} stroke={C.soft} />
        {[0, 5, 10, 15, 20].map((s) => (
          <text key={s} x={x(s) + bw / 2} y={HH - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {s}
          </text>
        ))}
        <text x={HW / 2} y={HH - 1} textAnchor="middle" fontSize="11" fill={C.soft}>
          score out of 20
        </text>
        {hist.map((h, g) =>
          h.map((c, s) => (
            <rect
              key={`${g}-${s}`}
              x={x(s) + (g === 0 ? 2 : bw / 2)}
              y={y(c)}
              width={bw / 2 - 2}
              height={HH - HP.b - y(c)}
              fill={g === 0 ? C.a : C.b}
              opacity="0.85"
            />
          )),
        )}
        {[mA, mB].map((m, g) => (
          <line key={g} x1={x(m) + bw / 2} x2={x(m) + bw / 2} y1={HP.t} y2={HH - HP.b} stroke={g === 0 ? C.a : C.b} strokeDasharray="5 4" strokeWidth="2" />
        ))}
      </svg>
    </Frame>
  );
}
