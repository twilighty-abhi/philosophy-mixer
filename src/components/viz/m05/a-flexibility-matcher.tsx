"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Fit = "good" | "depends" | "poor";
const FIT: Record<Fit, { label: string; colour: string }> = {
  good: { label: "Good fit here", colour: C.good },
  depends: { label: "Could work, with limits", colour: C.b },
  poor: { label: "Poor fit here", colour: C.bad },
};

const SCENES: { scene: string; goal: string; options: { s: string; fit: Fit; why: string }[] }[] = [
  {
    scene: "You are in a 30-minute job interview and feel your nerves rising.",
    goal: "Goal: look composed for a short, high-stakes stretch.",
    options: [
      { s: "Hide your expression and keep your voice steady", fit: "good", why: "Bonanno and Burton give exactly this kind of short, high-stakes social setting as one where suppression can help. Suppressing expression had a moderate effect in the meta-analysis (d+ = 0.32)." },
      { s: "Try hard not to feel nervous at all", fit: "poor", why: "Trying to suppress the experience itself did not reduce emotional outcomes in the meta-analysis (d+ = -0.04)." },
      { s: "Remind yourself the interview is also a chance to judge them", fit: "good", why: "A reappraisal that changes what the situation means. Reappraising the stimulus had d+ = 0.36 in the meta-analysis." },
    ],
  },
  {
    scene: "It is 2 a.m. and you keep replaying a mistake you made at work.",
    goal: "Goal: stop the loop for now so you can sleep.",
    options: [
      { s: "Go over it again until you have worked it out", fit: "poor", why: "That is rumination. Of the habitual strategies Aldao and colleagues studied, rumination had the largest link with symptoms, and concentrating on the upsetting thing had a negative effect in the meta-analysis (d+ = -0.26)." },
      { s: "Turn your attention to something absorbing but calm", fit: "good", why: "Distraction had a modest positive effect (d+ = 0.27). It is a reasonable short-term tool, though not a long-term fix for the mistake itself." },
      { s: "Push the thought out every time it appears", fit: "poor", why: "Suppressing thoughts had a slightly negative average effect in the meta-analysis (d+ = -0.12)." },
    ],
  },
  {
    scene: "A friend's offhand comment about your work has stung all afternoon.",
    goal: "Goal: change how you feel about it, not just hide it.",
    options: [
      { s: "Ask yourself what else the comment could have meant", fit: "good", why: "Reappraisal, and perspective taking in particular (d+ = 0.45 in the meta-analysis), target the meaning of the event, which is where this feeling comes from." },
      { s: "Keep a neutral face next time you see them", fit: "depends", why: "Hiding your expression may reduce what they see, but it targets the display, not the meaning. Your goal here was to change the feeling." },
      { s: "Name the feeling precisely: hurt, embarrassed, irritated", fit: "depends", why: "Affect labelling can reduce emotional reactivity, though effects in studies are modest. It may be a good first step before reappraising." },
    ],
  },
  {
    scene: "You have tried reframing a worry three times and it is not helping.",
    goal: "Goal: respond to feedback that the strategy is not working.",
    options: [
      { s: "Keep reframing: reappraisal is the best strategy", fit: "poor", why: "This is what Bonanno and Burton call the fallacy of uniform efficacy: assuming one strategy works best everywhere." },
      { s: "Switch to another tool, such as distraction or changing the situation", fit: "good", why: "Responsiveness to feedback is one of the three parts of flexibility: noticing a strategy is not working and adjusting." },
      { s: "Decide you are bad at regulating emotions", fit: "poor", why: "Flexibility is about the toolkit and how you use it, not a fixed trait. A strategy failing in one context is information, not a verdict." },
    ],
  },
];

export function RegulationFlexibility() {
  const [picks, setPicks] = useState<Record<number, number>>({});
  const n = Object.keys(picks).length;
  const goodPicks = SCENES.filter((sc, i) => picks[i] !== undefined && sc.options[picks[i]].fit === "good").length;

  return (
    <Frame
      title="Try it: match the tool to the situation"
      caption="Practice scenarios, not a test with single right answers. The feedback draws on the evidence from this week's lessons. Bonanno and Burton's three parts of flexibility are all here: reading the context, having several tools, and switching when one is not working."
    >
      <div className="space-y-4">
        {SCENES.map((sc, i) => {
          const pick = picks[i];
          return (
            <div key={i} className="rounded-lg border border-line p-3">
              <p className="text-sm font-semibold">{sc.scene}</p>
              <p className="text-xs text-muted">{sc.goal}</p>
              <div className="mt-2 flex flex-col gap-1" role="group" aria-label={`Options for scenario ${i + 1}`}>
                {sc.options.map((o, j) => (
                  <button
                    key={j}
                    type="button"
                    aria-pressed={pick === j}
                    onClick={() => setPicks((p) => ({ ...p, [i]: j }))}
                    className={`rounded-lg border px-3 py-1.5 text-left text-sm ${pick === j ? "border-foreground" : "border-line hover:border-foreground/40"}`}
                  >
                    {o.s}
                    {pick !== undefined && (
                      <span className="ml-2 text-xs font-semibold" style={{ color: FIT[o.fit].colour }}>
                        {FIT[o.fit].label}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {pick !== undefined && (
                <p className="mt-2 text-sm" aria-live="polite">
                  {sc.options[pick].why}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <svg viewBox="0 0 640 40" className="mt-3 w-full" role="img" aria-label={`${n} of ${SCENES.length} scenarios answered; ${goodPicks} answered with a good fit.`}>
        {SCENES.map((sc, i) => {
          const pick = picks[i];
          const fit = pick === undefined ? undefined : sc.options[pick].fit;
          return (
            <g key={i}>
              <rect x={i * 160 + 4} y={6} width={152} height={22} rx="6" fill={fit ? FIT[fit].colour : "none"} stroke={fit ? FIT[fit].colour : C.grid} strokeWidth="1.5" />
              <text x={i * 160 + 80} y={21} textAnchor="middle" fontSize="11" fill={fit ? "#fff" : C.soft}>
                {fit ? FIT[fit].label : `Scenario ${i + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
