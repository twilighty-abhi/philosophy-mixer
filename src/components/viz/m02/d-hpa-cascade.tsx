"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Illustrative model, not fitted to data. A stressor drives the hypothalamus (CRH),
// which drives the pituitary (ACTH), which drives the adrenal cortex (cortisol).
// Cortisol above its resting level feeds back and damps the stress-driven drive.
// "Chronic stress" here simply weakens that feedback, which is the idea the lesson
// describes in words ("chronic stress can disturb this loop").

const STEPS = [
  { key: "threat", title: "1. A threat is noticed", text: "The brain judges something as a threat. The hypothalamus, which links the nervous system and the hormone system, starts both arms of the response." },
  { key: "fast", title: "2. The fast arm: adrenaline", text: "Sympathetic nerves signal the adrenal medulla (the inner part of the adrenal gland). It releases adrenaline into the blood within seconds: heart rate up, energy mobilised." },
  { key: "crh", title: "3. The slow arm begins: CRH", text: "The hypothalamus releases corticotropin-releasing hormone (CRH), which acts on the pituitary gland just below it." },
  { key: "acth", title: "4. The pituitary releases ACTH", text: "The pituitary, the 'master gland', answers by releasing ACTH into the general bloodstream." },
  { key: "cort", title: "5. The adrenal cortex releases cortisol", text: "ACTH reaches the adrenal cortex (the outer part of the adrenal gland), which releases cortisol. This arm takes minutes, not seconds." },
  { key: "feedback", title: "6. Negative feedback switches it off", text: "Cortisol travels back to the brain and the pituitary and turns the axis down, like a thermostat. Chronic stress can disturb this loop: try the slider below." },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

const ORDER: StepKey[] = STEPS.map((s) => s.key);

function simulate(chronic: number, repeated: boolean) {
  const dt = 0.1;
  const N = 1800; // 180 model minutes
  const fb = 1 - 0.75 * chronic;
  const starts = repeated ? [10, 60, 110] : [10];
  let crh = 0.25;
  let acth = (0.5 * crh) / 0.3;
  let cort = (0.12 * acth) / 0.04;
  const base = cort;
  let adr = 0;
  const cortPts: [number, number][] = [];
  const adrPts: [number, number][] = [];
  const lastEnd = starts[starts.length - 1] + 15;
  let recovered: number | null = null;
  for (let i = 0; i <= N; i++) {
    const t = i * dt;
    const s = starts.some((a) => t >= a && t < a + 15) ? 1 : 0;
    const excess = Math.max(0, cort - base);
    const drive = 0.1 + s * Math.max(0, 1 - fb * 0.6 * excess) - (1 - s) * Math.min(0.1, fb * 0.05 * excess);
    adr += dt * (4 * s - 2 * adr);
    crh += dt * (drive - 0.4 * crh);
    acth += dt * (0.5 * crh - 0.3 * acth);
    cort += dt * (0.12 * acth - 0.04 * cort);
    if (i % 5 === 0) {
      cortPts.push([t, cort / base]);
      adrPts.push([t, adr]);
    }
    if (recovered === null && t > lastEnd && cort / base < 1.2) recovered = t - lastEnd;
  }
  return { cortPts, adrPts, starts, recovered, fb };
}

export function StressHpaCascade() {
  const [step, setStep] = useState(0);
  const [chronic, setChronic] = useState(0);
  const [repeated, setRepeated] = useState(false);
  const sim = useMemo(() => simulate(chronic, repeated), [chronic, repeated]);

  const current = ORDER[step];
  const reached = (k: StepKey) => ORDER.indexOf(k) <= step;
  const stroke = (k: StepKey) => (current === k ? C.a : reached(k) ? "currentColor" : C.soft);
  const width = (k: StepKey) => (current === k ? 3 : 1.5);
  const op = (k: StepKey) => (reached(k) ? 1 : 0.35);

  // Chart geometry
  const W = 640;
  const H = 230;
  const PAD = { l: 46, r: 14, t: 12, b: 34 };
  const TMAX = 180;
  const YMAX = 4.5;
  const x = (t: number) => PAD.l + (t / TMAX) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / YMAX) * (H - PAD.t - PAD.b);
  const yAdr = (v: number) => PAD.t + (1 - (1 + v * 1.5) / YMAX) * (H - PAD.t - PAD.b);
  const peak = Math.max(...sim.cortPts.map((p) => p[1]));

  const box = (k: StepKey, bx: number, by: number, name: string, sub: string) => (
    <g opacity={op(k)}>
      <rect x={bx} y={by} width={180} height={48} rx={8} fill="none" stroke={stroke(k)} strokeWidth={width(k)} />
      <text x={bx + 90} y={by + 21} textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
        {name}
      </text>
      <text x={bx + 90} y={by + 38} textAnchor="middle" fontSize="12" fill={C.soft}>
        {sub}
      </text>
    </g>
  );

  return (
    <Frame
      title="The stress response, step by step"
      caption="The diagram follows the textbook sequence. The chart is an illustrative model, not real data: it shows the shape of the idea (adrenaline fast, cortisol slower, feedback bringing cortisol down) and what happens in the model if the feedback loop is weakened. The timings are rough and the heights are not measurements."
    >
      <svg viewBox="0 0 640 330" className="w-full" role="img" aria-label={`Diagram of the stress response at step ${step + 1} of 6: ${STEPS[step].title.replace(/^\d\. /, "")}.`}>
        <defs>
          <marker id="d-hpa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        {/* threat */}
        <g opacity={op("threat")}>
          <text x={160} y={16} textAnchor="middle" fontSize="12" fill={current === "threat" ? C.a : C.soft}>
            threat noticed by the brain
          </text>
        </g>
        {box("threat", 70, 26, "Hypothalamus", "in the brain")}
        {/* CRH arrow */}
        <g opacity={op("crh")}>
          <line x1={160} y1={74} x2={160} y2={120} stroke={stroke("crh")} strokeWidth={width("crh")} markerEnd="url(#d-hpa-arrow)" />
          <text x={170} y={102} fontSize="12" fill="currentColor">
            CRH
          </text>
        </g>
        {box("acth", 70, 124, "Pituitary", "the 'master gland'")}
        <g opacity={op("acth")}>
          <line x1={160} y1={172} x2={160} y2={218} stroke={stroke("acth")} strokeWidth={width("acth")} markerEnd="url(#d-hpa-arrow)" />
          <text x={170} y={200} fontSize="12" fill="currentColor">
            ACTH (in the blood)
          </text>
        </g>
        {box("cort", 70, 222, "Adrenal cortex", "outer adrenal gland")}
        <g opacity={op("cort")}>
          <line x1={160} y1={270} x2={160} y2={300} stroke={stroke("cort")} strokeWidth={width("cort")} markerEnd="url(#d-hpa-arrow)" />
          <text x={160} y={318} textAnchor="middle" fontSize="12" fontWeight="600" fill={current === "cort" ? C.a : "currentColor"}>
            cortisol to the body (minutes)
          </text>
        </g>
        {/* fast arm */}
        <g opacity={op("fast")}>
          <path d="M250,50 L510,50 L510,218" fill="none" stroke={current === "fast" ? C.b : stroke("fast")} strokeWidth={width("fast")} markerEnd="url(#d-hpa-arrow)" />
          <text x={380} y={42} textAnchor="middle" fontSize="12" fill="currentColor">
            sympathetic nerves (fast)
          </text>
          <rect x={420} y={222} width={180} height={48} rx={8} fill="none" stroke={current === "fast" ? C.b : stroke("fast")} strokeWidth={width("fast")} />
          <text x={510} y={243} textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
            Adrenal medulla
          </text>
          <text x={510} y={260} textAnchor="middle" fontSize="12" fill={C.soft}>
            inner adrenal gland
          </text>
          <line x1={510} y1={270} x2={510} y2={300} stroke={current === "fast" ? C.b : stroke("fast")} strokeWidth={width("fast")} markerEnd="url(#d-hpa-arrow)" />
          <text x={510} y={318} textAnchor="middle" fontSize="12" fontWeight="600" fill={current === "fast" ? C.b : "currentColor"}>
            adrenaline to the body (seconds)
          </text>
        </g>
        {/* feedback */}
        <g opacity={step >= 5 ? Math.max(0.3, sim.fb) : 0.15}>
          <path d="M70,246 C38,246 38,148 70,148" fill="none" stroke={current === "feedback" ? C.bad : C.soft} strokeWidth={current === "feedback" ? 1 + 2.5 * sim.fb : 1.5} strokeDasharray="5 4" markerEnd="url(#d-hpa-arrow)" />
          <path d="M70,246 C8,246 8,50 70,50" fill="none" stroke={current === "feedback" ? C.bad : C.soft} strokeWidth={current === "feedback" ? 1 + 2.5 * sim.fb : 1.5} strokeDasharray="5 4" markerEnd="url(#d-hpa-arrow)" />
          <text x={12} y={150} transform="rotate(-90 12 150)" textAnchor="middle" fontSize="11" fill={current === "feedback" ? C.bad : C.soft}>
            negative feedback
          </text>
        </g>
      </svg>

      <div className="mt-2 rounded-lg border border-line p-3 text-sm">
        <p className="font-semibold">{STEPS[step].title}</p>
        <p className="mt-1">{STEPS[step].text}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" className="rounded-full border border-line px-3 py-1 disabled:opacity-40" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            Back
          </button>
          <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background disabled:opacity-40" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1}>
            Next step
          </button>
          <span className="self-center text-muted">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Pill active={!repeated} onClick={() => setRepeated(false)}>
          One 15-minute stressor
        </Pill>
        <Pill active={repeated} onClick={() => setRepeated(true)}>
          Three stressors in a row
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Chronic stress (weakens feedback)" value={chronic} min={0} max={1} step={0.05} onChange={setChronic} format={(v) => pct(v)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Model of adrenaline and cortisol over 180 minutes with ${repeated ? "three stressors" : "one stressor"} and feedback at ${pct(sim.fb)} strength. Cortisol peaks at ${peak.toFixed(1)} times its resting level.`}
      >
        {sim.starts.map((a) => (
          <rect key={a} x={x(a)} y={PAD.t} width={x(a + 15) - x(a)} height={H - PAD.t - PAD.b} fill={C.grid} />
        ))}
        {[1, 2, 3, 4].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}x
            </text>
          </g>
        ))}
        {[0, 30, 60, 90, 120, 150, 180].map((t) => (
          <text key={t} x={x(t)} y={H - 12} textAnchor={t === 0 ? "start" : t === 180 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {t === 0 ? "0 min" : `${t}`}
          </text>
        ))}
        <polyline fill="none" stroke={C.b} strokeWidth="2" points={sim.adrPts.map(([t, v]) => `${x(t)},${yAdr(v)}`).join(" ")} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={sim.cortPts.map(([t, v]) => `${x(t)},${y(Math.min(YMAX, v))}`).join(" ")} />
        <text x={x(sim.starts[0] + 16)} y={y(4.15)} fontSize="11" fill={C.soft}>
          shaded = stressor on
        </text>
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Adrenaline (fast arm, shape only)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Cortisol, times its resting level (model)
        </span>
      </div>
      <p className="mt-2 text-sm">
        Feedback strength: <strong className="tabular-nums">{pct(sim.fb)}</strong>
        <span className="text-muted"> · cortisol back near resting level </span>
        <strong className="tabular-nums">{sim.recovered === null ? "not within the window" : `${Math.round(sim.recovered)} min after the last stressor`}</strong>
      </p>
    </Frame>
  );
}
