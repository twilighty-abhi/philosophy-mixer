"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

const DELAYS = [0, 150, 300, 600];
const PERIOD = 1400; // ms between strokes
const STROKE = 450; // ms the brush takes to sweep the finger

function makeContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  const Ctor = W.AudioContext ?? W.webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

function beep(ctx: AudioContext) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.value = 880;
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.14);
}

/** Screen version of the rubber hand illusion: a beep cues the real stroke, the screen hand is stroked after a chosen delay. */
export function RubberHandLab() {
  const [delay, setDelay] = useState(0);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [rating, setRating] = useState(5);
  const [results, setResults] = useState<Record<number, number[]>>({});
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!running) return;
    let id = 0;
    const start = performance.now();
    let lastBeep = -1;
    const tick = (now: number) => {
      const t = now - start;
      const k = Math.floor(t / PERIOD);
      if (k !== lastBeep) {
        lastBeep = k;
        if (ctxRef.current) beep(ctxRef.current);
      }
      setElapsed(t);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]);

  useEffect(
    () => () => {
      ctxRef.current?.close();
    },
    [],
  );

  function toggle() {
    if (!running) {
      if (!ctxRef.current) ctxRef.current = makeContext();
      ctxRef.current?.resume();
      setElapsed(0);
    }
    setRunning((r) => !r);
  }

  // Brush position along the index finger, delayed after each beep.
  const local = running ? (elapsed - delay + PERIOD * 10) % PERIOD : -1;
  const sweeping = local >= 0 && local < STROKE;
  const prog = sweeping ? local / STROKE : 0;
  const brushY = 170 - prog * 110;
  const seconds = Math.floor(elapsed / 1000);

  const avg = (d: number) => {
    const r = results[d] ?? [];
    return r.length ? r.reduce((a, b) => a + b, 0) / r.length : null;
  };

  return (
    <Frame
      title="Lab: a screen version of the rubber hand illusion"
      caption="A rough home version, not the laboratory method. In the real experiment a rubber hand sits in front of you and both hands are stroked by brushes. Here, a beep cues the stroke on your hidden hand and the screen hand is stroked after the delay you choose. Audio and screen timing add a few tens of milliseconds of error, and many people feel only a weak effect on a screen, or none."
    >
      <ol className="list-decimal space-y-1 pl-5 text-sm">
        <li>Put your left hand flat on the table, hidden behind a book or under a cloth, roughly where the screen hand is.</li>
        <li>On each beep, a friend strokes your hidden index finger from knuckle to tip with a soft brush or pencil. You can do it yourself with your other hand, though that weakens the effect.</li>
        <li>Watch only the screen hand for about a minute, then rate how much it felt like your own hand.</li>
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Delay before the screen stroke:</span>
        {DELAYS.map((d) => (
          <Pill key={d} active={delay === d} onClick={() => setDelay(d)}>
            {d} ms
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 200 260" className="mx-auto w-full max-w-[220px]" role="img" aria-label={`A left hand on screen being stroked on the index finger, ${delay} milliseconds after each beep. ${running ? `Running for ${seconds} seconds.` : "Stopped."}`}>
          <g fill="#e8c4a0" stroke="#8a6a4f" strokeWidth="2">
            <rect x="40" y="140" width="120" height="100" rx="30" />
            <rect x="130" y="58" width="24" height="110" rx="12" />
            <rect x="102" y="40" width="24" height="120" rx="12" />
            <rect x="74" y="48" width="24" height="115" rx="12" />
            <rect x="46" y="70" width="24" height="100" rx="12" />
            <rect x="148" y="150" width="26" height="70" rx="13" transform="rotate(-35 160 185)" />
          </g>
          <g transform={`translate(${142 - 10} ${brushY})`} opacity={sweeping ? 1 : 0.25}>
            <rect x="0" y="-36" width="20" height="30" rx="3" fill={C.b} />
            <rect x="3" y="-6" width="14" height="12" rx="2" fill="#555" />
          </g>
        </svg>
        <div className="text-sm">
          <button type="button" onClick={toggle} className="rounded-full border border-foreground bg-foreground px-4 py-1 text-background">
            {running ? "Stop" : "Start stroking"}
          </button>
          <p className="mt-2 text-muted">{running ? `Running: ${seconds} s. Keep your eyes on the screen hand.` : "Press start, then watch the screen hand."}</p>
          <label className="mt-4 block">
            <span className="text-muted">&quot;It felt as if the screen hand were my hand&quot;: </span>
            <strong className="tabular-nums">{rating}</strong>
            <span className="text-muted"> (0 = not at all, 10 = completely)</span>
            <input type="range" min={0} max={10} step={1} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-1 block w-full accent-[#2f7ed8]" />
          </label>
          <button
            type="button"
            className="mt-2 text-accent underline underline-offset-2"
            onClick={() => {
              setResults((r) => ({ ...r, [delay]: [...(r[delay] ?? []), rating] }));
              setRunning(false);
            }}
          >
            Save rating for {delay} ms
          </button>
        </div>
      </div>
      <svg viewBox="0 0 640 170" className="mt-4 w-full" role="img" aria-label={`Your average ownership ratings: ${DELAYS.map((d) => `${d} ms ${avg(d)?.toFixed(1) ?? "no rating"}`).join(", ")}.`}>
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1="50" x2="620" y1={140 - v * 12} y2={140 - v * 12} stroke={C.grid} />
            <text x="42" y={144 - v * 12} fontSize="11" fill={C.soft} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {DELAYS.map((d, i) => {
          const v = avg(d);
          const x = 90 + i * 140;
          return (
            <g key={d}>
              {v !== null && <rect x={x} y={140 - v * 12} width="70" height={v * 12} rx="3" fill={C.a} />}
              {v !== null && (
                <text x={x + 35} y={134 - v * 12} fontSize="12" fill="currentColor" textAnchor="middle">
                  {v.toFixed(1)}
                </text>
              )}
              <text x={x + 35} y="160" fontSize="12" fill="currentColor" textAnchor="middle">
                {d} ms delay
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
