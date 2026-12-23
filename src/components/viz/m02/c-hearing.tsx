"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const FMIN = 50;
const FMAX = 12000;
const MAX_GAIN = 0.12; // kept deliberately quiet

const toFreq = (v: number) => FMIN * Math.pow(FMAX / FMIN, v / 1000);
const toSlider = (f: number) => (1000 * Math.log(f / FMIN)) / Math.log(FMAX / FMIN);
const fmtHz = (f: number) => (f >= 1000 ? `${(f / 1000).toFixed(f >= 10000 ? 0 : 1)} kHz` : `${Math.round(f)} Hz`);

type AudioRefs = { ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null;

function makeContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  const Ctor = W.AudioContext ?? W.webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

/** A tone generator with a waveform view and an unrolled basilar membrane. */
export function SoundExplorer() {
  const [sv, setSv] = useState(toSlider(440));
  const [loud, setLoud] = useState(50);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const [noAudio, setNoAudio] = useState(false);
  const audio = useRef<AudioRefs>(null);

  const f = toFreq(sv);
  const amp = loud / 100;

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.osc.frequency.setTargetAtTime(f, a.ctx.currentTime, 0.02);
    a.gain.gain.setTargetAtTime(playing ? MAX_GAIN * amp * amp : 0, a.ctx.currentTime, 0.03);
  }, [f, amp, playing]);

  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = (t: number) => {
      setPhase(t / 1000);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  useEffect(
    () => () => {
      audio.current?.ctx.close();
    },
    [],
  );

  function toggle() {
    if (!audio.current) {
      const ctx = makeContext();
      if (!ctx) {
        setNoAudio(true);
        setPlaying((p) => !p);
        return;
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      osc.type = "sine";
      osc.frequency.value = f;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      audio.current = { ctx, osc, gain };
    }
    audio.current.ctx.resume();
    setPlaying((p) => !p);
  }

  // Waveform: a 10 ms window.
  const W = 640;
  const WH = 120;
  const wave: string[] = [];
  const N = 1200;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * 0.01;
    wave.push(`${((i / N) * W).toFixed(1)},${(WH / 2 - amp * 46 * Math.sin(2 * Math.PI * f * t)).toFixed(1)}`);
  }

  // Basilar membrane: position 0 = stiff end (high frequencies), 1 = floppy end (low frequencies).
  const place = 1 - Math.log(f / 20) / Math.log(20000 / 20);
  const BW = 640;
  const BH = 150;
  const bx = (p: number) => 30 + p * (BW - 60);
  const env = (p: number) => {
    const d = p - place;
    return d < 0 ? Math.exp(-(d * d) / (2 * 0.12 * 0.12)) : Math.exp(-(d * d) / (2 * 0.035 * 0.035));
  };
  const mem: string[] = [];
  for (let i = 0; i <= 300; i++) {
    const p = i / 300;
    const k = 60 + 40 * p;
    const e = env(p) * amp * 30;
    mem.push(`${bx(p).toFixed(1)},${(BH / 2 - e * Math.sin(k * p - 9 * phase)).toFixed(1)}`);
  }
  const cells = Array.from({ length: 40 }, (_, i) => (i + 0.5) / 40);

  return (
    <Frame
      title="Try it: frequency, loudness and the cochlea"
      caption="A simplified model. Frequency is heard as pitch and amplitude as loudness. Along the basilar membrane, each frequency makes the vibration peak at a different place (the place code), so different hair cells are bent. The volume here is capped low; keep your device volume low too, and note that small speakers cannot play very low or very high tones."
    >
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={toggle} className="rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background">
          {playing ? "Stop tone" : "Play tone"}
        </button>
        {[100, 440, 1000, 4000, 10000].map((hz) => (
          <Pill key={hz} active={Math.abs(f - hz) / hz < 0.02} onClick={() => setSv(toSlider(hz))}>
            {fmtHz(hz)}
          </Pill>
        ))}
      </div>
      {noAudio && <p className="mt-2 text-sm text-muted">Sound is not available in this browser, but the pictures still work.</p>}
      <div className="mt-3 flex flex-col gap-2">
        <Slider label="Frequency (pitch)" value={sv} min={0} max={1000} step={1} onChange={setSv} format={() => fmtHz(f)} />
        <Slider label="Amplitude (loudness)" value={loud} min={0} max={100} step={1} onChange={setLoud} format={(v) => `${v}%`} />
      </div>
      <p className="mt-3 text-sm text-muted">Pressure wave over 10 milliseconds: {Math.round(f * 0.01)} cycles</p>
      <svg viewBox={`0 0 ${W} ${WH}`} className="w-full" role="img" aria-label={`Sine wave at ${fmtHz(f)} and ${loud}% amplitude, showing ${Math.round(f * 0.01)} cycles in 10 milliseconds.`}>
        <line x1="0" x2={W} y1={WH / 2} y2={WH / 2} stroke={C.grid} />
        <polyline points={wave.join(" ")} fill="none" stroke={C.a} strokeWidth="1.6" />
      </svg>
      <p className="mt-3 text-sm text-muted">The cochlea unrolled: where the basilar membrane vibrates most</p>
      <svg
        viewBox={`0 0 ${BW} ${BH}`}
        className="w-full"
        role="img"
        aria-label={`Unrolled basilar membrane. A ${fmtHz(f)} tone makes the vibration peak ${Math.round(place * 100)}% of the way from the stiff end to the floppy end.`}
      >
        <path d={`M ${bx(0)} ${BH / 2 - 8} L ${bx(1)} ${BH / 2 - 26} L ${bx(1)} ${BH / 2 + 26} L ${bx(0)} ${BH / 2 + 8} Z`} fill={C.grid} />
        <polyline points={mem.join(" ")} fill="none" stroke={C.b} strokeWidth="2.5" />
        {cells.map((p) => {
          const lit = env(p) * amp;
          return <circle key={p} cx={bx(p)} cy={BH / 2 + 40} r={3 + 3 * lit} fill={lit > 0.25 ? C.good : C.soft} opacity={0.35 + 0.65 * Math.min(1, lit * 1.4)} />;
        })}
        <text x={bx(0)} y={18} fontSize="11" fill={C.soft}>
          stiff, narrow end: high pitches
        </text>
        <text x={bx(1)} y={18} fontSize="11" fill={C.soft} textAnchor="end">
          floppy, wide end: low pitches
        </text>
        <text x={bx(0.5)} y={BH - 6} fontSize="11" fill={C.soft} textAnchor="middle">
          hair cells (green = bent most)
        </text>
      </svg>
    </Frame>
  );
}

/** Headphone demo: the same click reaches the two ears a fraction of a millisecond apart. */
export function EarDelayLab() {
  const [delay, setDelay] = useState(0.4); // ms, positive = right ear later
  const [guess, setGuess] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(
    () => () => {
      ctxRef.current?.close();
    },
    [],
  );

  function play(d: number) {
    if (!ctxRef.current) ctxRef.current = makeContext();
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.resume();
    const len = Math.floor(ctx.sampleRate * 0.012);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len / 6));
    const merger = ctx.createChannelMerger(2);
    const out = ctx.createGain();
    out.gain.value = 0.25;
    merger.connect(out).connect(ctx.destination);
    const t0 = ctx.currentTime + 0.05;
    for (let rep = 0; rep < 3; rep++) {
      for (const ch of [0, 1]) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(merger, 0, ch);
        const lag = ch === 1 ? Math.max(0, d) : Math.max(0, -d);
        src.start(t0 + rep * 0.35 + lag / 1000);
      }
    }
  }

  function mystery() {
    const opts = [-0.5, -0.25, 0, 0.25, 0.5];
    const d = opts[Math.floor(Math.random() * opts.length)];
    setDelay(d);
    setHidden(true);
    setGuess(null);
    play(d);
  }

  const side = delay > 0.02 ? "left" : delay < -0.02 ? "right" : "centre";
  const dotX = 160 - (delay / 0.7) * 120;

  return (
    <Frame
      title="Headphone lab: hearing direction from tiny delays"
      caption="Wear headphones. The same click is sent to both ears, but one ear gets it a fraction of a millisecond later. Nothing else differs, yet most people hear the click move towards the ear that hears it first. Your brainstem is comparing arrival times between the ears."
    >
      <Slider
        label="Delay to the right ear"
        value={delay}
        min={-0.7}
        max={0.7}
        step={0.05}
        onChange={(v) => {
          setDelay(v);
          setHidden(false);
        }}
        format={(v) => (hidden ? "?" : `${v.toFixed(2)} ms`)}
      />
      <p className="mt-1 text-xs text-muted">Negative values mean the left ear hears it later.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => play(delay)} className="rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background">
          Play clicks
        </button>
        <Pill onClick={mystery}>Play a mystery delay</Pill>
      </div>
      {hidden && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Where did it sound?</span>
          {["left", "centre", "right"].map((s) => (
            <Pill key={s} active={guess === s} onClick={() => setGuess(s)}>
              {s}
            </Pill>
          ))}
          {guess && (
            <span aria-live="polite">
              {guess === side ? "Right." : "Not quite."} The delay was {delay.toFixed(2)} ms, which puts it {side === "centre" ? "in the centre" : `towards the ${side}`}.
            </span>
          )}
        </div>
      )}
      <svg viewBox="0 0 320 160" className="mx-auto mt-3 w-full max-w-sm" role="img" aria-label={hidden && !guess ? "Head seen from above. Position hidden until you guess." : `Head seen from above, with the sound placed towards the ${side}.`}>
        <ellipse cx="160" cy="100" rx="44" ry="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 150 50 L 160 38 L 170 50" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="114" cy="100" rx="6" ry="12" fill="none" stroke="currentColor" />
        <ellipse cx="206" cy="100" rx="6" ry="12" fill="none" stroke="currentColor" />
        <text x="100" y="140" fontSize="10" fill={C.soft} textAnchor="middle">
          left ear
        </text>
        <text x="220" y="140" fontSize="10" fill={C.soft} textAnchor="middle">
          right ear
        </text>
        {!(hidden && !guess) && <circle cx={dotX} cy="20" r="8" fill={C.b} />}
      </svg>
    </Frame>
  );
}
