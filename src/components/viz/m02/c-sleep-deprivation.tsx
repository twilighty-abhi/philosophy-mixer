"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame } from "../shared";

type Phase = "idle" | "waiting" | "go" | "early" | "done";

/** A short reaction-time task in the style of the psychomotor vigilance test. */
export function VigilanceTask() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [rts, setRts] = useState<number[]>([]);
  const [now, setNow] = useState(0);
  const startRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phase !== "go") return;
    let id = 0;
    const tick = (t: number) => {
      setNow(t - startRef.current);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [phase]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function arm() {
    setPhase("waiting");
    const wait = 2000 + Math.random() * 6000;
    timer.current = setTimeout(() => {
      startRef.current = performance.now();
      setNow(0);
      setPhase("go");
    }, wait);
  }

  function press() {
    if (phase === "idle" || phase === "done" || phase === "early") return arm();
    if (phase === "waiting") {
      if (timer.current) clearTimeout(timer.current);
      setPhase("early");
      return;
    }
    if (phase === "go") {
      const rt = performance.now() - startRef.current;
      setRts((r) => [...r, rt]);
      setPhase("done");
    }
  }

  const sorted = [...rts].sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
  const slow = rts.filter((r) => r > 2 * median).length;
  const label: Record<Phase, string> = {
    idle: "Press here to start (or focus it and use the space bar)",
    waiting: "Wait for the counter...",
    go: `${Math.round(now)} ms`,
    early: "Too early! Press to try again",
    done: `${Math.round(rts[rts.length - 1] ?? 0)} ms. Press for the next trial`,
  };

  const maxRt = Math.max(600, ...rts);

  return (
    <Frame
      title="Lab: a two-minute vigilance test"
      caption="Modelled on the psychomotor vigilance test used in sleep research: wait, and respond as fast as you can when the counter starts. Do 15 to 20 trials, at different times of day or after a short night, and compare. Here a slow response means slower than twice your own median, a rule chosen for this demo. This is a demonstration, not a medical or safety test."
    >
      <button
        type="button"
        onClick={press}
        className={`flex h-36 w-full items-center justify-center rounded-xl border text-2xl font-semibold tabular-nums ${phase === "go" ? "border-transparent bg-[#c2410c] text-white" : "border-line"}`}
        aria-live="polite"
      >
        {label[phase]}
      </button>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span>
          Trials: <strong className="tabular-nums">{rts.length}</strong>
        </span>
        <span>
          Median: <strong className="tabular-nums">{rts.length ? `${Math.round(median)} ms` : "-"}</strong>
        </span>
        <span>
          Slow responses: <strong className="tabular-nums">{slow}</strong>
        </span>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setRts([])}>
          Reset
        </button>
      </div>
      <svg viewBox="0 0 640 120" className="mt-2 w-full" role="img" aria-label={rts.length ? `Your ${rts.length} reaction times, median ${Math.round(median)} milliseconds, ${slow} slow responses.` : "No trials yet."}>
        <line x1="30" x2="630" y1="100" y2="100" stroke={C.grid} />
        {rts.map((r, i) => {
          const h = (r / maxRt) * 90;
          const w = Math.min(28, 600 / Math.max(rts.length, 1) - 4);
          return <rect key={i} x={32 + i * (w + 4)} y={100 - h} width={w} height={h} rx="2" fill={r > 2 * median ? C.bad : C.a} />;
        })}
        {rts.length > 0 && <line x1="30" x2="630" y1={100 - (median / maxRt) * 90} y2={100 - (median / maxRt) * 90} stroke={C.soft} strokeDasharray="4 4" />}
        <text x="26" y="104" fontSize="10" fill={C.soft} textAnchor="end">
          0
        </text>
      </svg>
    </Frame>
  );
}

/** Relative risk of death for short and long sleepers, from Cappuccio and colleagues (2010). */
export function SleepMortalityRisk() {
  const rows = [
    { label: "Short sleepers", rr: 1.12, lo: 1.06, hi: 1.18, colour: C.b },
    { label: "Reference group", rr: 1, lo: 1, hi: 1, colour: C.soft },
    { label: "Long sleepers", rr: 1.3, lo: 1.22, hi: 1.38, colour: C.a },
  ];
  const W = 640;
  const H = 230;
  const y = (v: number) => 20 + ((1.45 - v) / (1.45 - 0.9)) * (H - 60);
  const x = (i: number) => 140 + i * 190;
  return (
    <Frame
      title="Sleep length and risk of death (Cappuccio and colleagues 2010)"
      caption="Real data: a meta-analysis of 16 studies, 27 cohort samples and 1,382,999 people, with 112,566 deaths over 4 to 25 years. Dots are relative risks compared with the reference group; lines are 95% confidence intervals. Both short and long sleep are linked to higher risk, but the studies are observational and sleep was self-reported, so this shows association, not cause."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Relative risk of death: short sleepers 1.12 (1.06 to 1.18), reference 1.00, long sleepers 1.30 (1.22 to 1.38).">
        {[0.9, 1, 1.1, 1.2, 1.3, 1.4].map((v) => (
          <g key={v}>
            <line x1="60" x2={W - 20} y1={y(v)} y2={y(v)} stroke={v === 1 ? C.soft : C.grid} strokeDasharray={v === 1 ? "5 4" : undefined} />
            <text x="52" y={y(v) + 4} fontSize="11" fill={C.soft} textAnchor="end">
              {v.toFixed(1)}
            </text>
          </g>
        ))}
        <polyline points={rows.map((r, i) => `${x(i)},${y(r.rr)}`).join(" ")} fill="none" stroke={C.grid} strokeWidth="2" />
        {rows.map((r, i) => (
          <g key={r.label}>
            <line x1={x(i)} x2={x(i)} y1={y(r.lo)} y2={y(r.hi)} stroke={r.colour} strokeWidth="3" />
            <circle cx={x(i)} cy={y(r.rr)} r="7" fill={r.colour} />
            <text x={x(i) + 14} y={y(r.rr) + 4} fontSize="12" fill="currentColor">
              {r.rr.toFixed(2)}
            </text>
            <text x={x(i)} y={H - 18} fontSize="12" fill="currentColor" textAnchor="middle">
              {r.label}
            </text>
          </g>
        ))}
        <text x="12" y="14" fontSize="11" fill={C.soft}>
          relative risk of death
        </text>
      </svg>
    </Frame>
  );
}
