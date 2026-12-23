"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

const TOTAL = 120;

// Short prompts shown in turn. They describe attention, not breathing technique.
const PROMPTS: { from: number; text: string }[] = [
  { from: 0, text: "Sit comfortably. Let your breathing be as it is; there is no right way to breathe for this." },
  { from: 15, text: "Notice where you feel the breath most clearly: the nose, the chest or the belly. Rest your attention there." },
  { from: 40, text: "Your mind will wander. That is expected. When you notice it has gone, press \"My mind wandered\", then come back to the breath." },
  { from: 70, text: "Notice the feeling tone of this moment: pleasant, unpleasant or neutral. Just notice it, without changing it." },
  { from: 95, text: "Keep returning to the breath each time you notice you have drifted. Noticing is the exercise, not a failure of it." },
];

export function TwoMinutePractice() {
  const [state, setState] = useState<"ready" | "running" | "paused" | "done">("ready");
  const [elapsed, setElapsed] = useState(0);
  const [anchor, setAnchor] = useState(0);
  const [lapses, setLapses] = useState<number[]>([]);

  useEffect(() => {
    if (state !== "running") return;
    const id = setInterval(() => {
      const e = (performance.now() - anchor) / 1000;
      if (e >= TOTAL) {
        setElapsed(TOTAL);
        setState("done");
      } else setElapsed(e);
    }, 200);
    return () => clearInterval(id);
  }, [state, anchor]);

  function start() {
    setAnchor(performance.now() - elapsed * 1000);
    setState("running");
  }
  function reset() {
    setState("ready");
    setElapsed(0);
    setLapses([]);
  }

  const left = Math.max(0, TOTAL - elapsed);
  const mm = Math.floor(Math.ceil(left) / 60);
  const ss = String(Math.ceil(left) % 60).padStart(2, "0");
  const prompt = [...PROMPTS].reverse().find((p) => elapsed >= p.from) ?? PROMPTS[0];
  const R = 70;
  const circ = 2 * Math.PI * R;
  const W = 640;
  const tx = (t: number) => 20 + (t / TOTAL) * (W - 40);

  return (
    <Frame
      title="Try it: two minutes of attention to the breath"
      caption="A short taste of the kind of exercise used in mindfulness courses. It is not one of the tested programmes, and it records nothing beyond this page. Stop whenever you like."
    >
      <div className="grid items-center gap-4 sm:grid-cols-[180px_1fr]">
        <svg viewBox="0 0 180 180" className="mx-auto w-40" role="img" aria-label={`Timer: ${mm} minutes ${ss} seconds left. ${lapses.length} wandering moments noticed.`}>
          <circle cx="90" cy="90" r={R} fill="none" stroke={C.grid} strokeWidth="10" />
          <circle
            cx="90"
            cy="90"
            r={R}
            fill="none"
            stroke={C.a}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - elapsed / TOTAL)}
            transform="rotate(-90 90 90)"
          />
          <text x="90" y="98" textAnchor="middle" fontSize="28" fontWeight="600" fill="currentColor" className="tabular-nums">
            {mm}:{ss}
          </text>
        </svg>
        <div>
          <p className="min-h-16 text-base" aria-live="polite">
            {state === "ready" && "Press start when you are ready. You can keep your eyes open on the timer or close them."}
            {(state === "running" || state === "paused") && prompt.text}
            {state === "done" && `Done. You noticed your mind wandering ${lapses.length} ${lapses.length === 1 ? "time" : "times"}. Each one is a moment of catching the drift, which is the skill being practised.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {state !== "running" && state !== "done" && (
              <button type="button" className="rounded-md border border-foreground bg-foreground px-3 py-1 text-background" onClick={start}>
                {state === "paused" ? "Resume" : "Start"}
              </button>
            )}
            {state === "running" && (
              <>
                <button type="button" className="rounded-md border border-foreground bg-foreground px-3 py-1 text-background" onClick={() => setLapses((l) => [...l, elapsed])}>
                  My mind wandered
                </button>
                <button type="button" className="rounded-md border border-line px-3 py-1" onClick={() => setState("paused")}>
                  Pause
                </button>
              </>
            )}
            {state !== "ready" && (
              <button type="button" className="text-accent underline underline-offset-2" onClick={reset}>
                Start again
              </button>
            )}
          </div>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} 50`} className="mt-4 w-full" role="img" aria-label={`Timeline of the two minutes with ${lapses.length} wandering moments marked${lapses.length ? ` at ${lapses.map((t) => `${Math.round(t)} seconds`).join(", ")}` : ""}.`}>
        <line x1={tx(0)} x2={tx(TOTAL)} y1="20" y2="20" stroke={C.grid} strokeWidth="6" strokeLinecap="round" />
        <line x1={tx(0)} x2={tx(elapsed)} y1="20" y2="20" stroke={C.a} strokeWidth="6" strokeLinecap="round" />
        {lapses.map((t, i) => (
          <circle key={i} cx={tx(t)} cy="20" r="6" fill={C.b} />
        ))}
        {[0, 30, 60, 90, 120].map((t) => (
          <text key={t} x={tx(t)} y="45" textAnchor="middle" fontSize="11" fill={C.soft}>
            {t === 0 ? "0" : `${t}s`}
          </text>
        ))}
      </svg>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p>
          <strong>What the research does show.</strong> The programmes tested in trials are full courses. MBSR, the original, runs for eight weeks with weekly group sessions, a retreat day and daily home practice, and MBCT builds on it. MBCT lowered the rate of depressive relapse in people with recurrent depression. Meditation programmes produced modest improvements in anxiety, depression and pain compared with control groups.
        </p>
        <p className="mt-2">
          <strong>What it does not show.</strong> None of the studies in this lesson tested a single two-minute session, so this page cannot promise any effect. Against other active programmes, mindfulness was mostly not better. And in one survey of regular meditators, about a quarter reported particularly unpleasant experiences they linked to their practice.
        </p>
      </div>
    </Frame>
  );
}
