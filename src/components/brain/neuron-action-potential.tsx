"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider } from "../viz/shared";
import { Btn, Check, Segmented, halo } from "./ui";
import { useModelClock, useReducedMotion } from "./use-reduced-motion";

// Values from the module 2 briefs (w1-l2): rest about -70 mV, threshold about -55 mV,
// peak about +30 to +40 mV, sodium channels inactivate within about a millisecond,
// absolute refractory period about 1 ms. The undershoot depth (-80 mV) and every time
// constant below are illustrative choices for this simplified model, not measurements.
const REST = -70;
const THRESH = -55;
const PEAK = 35;
const UNDERSHOOT = -80;
const TAU = 1.5; // ms, how fast the membrane follows its input below threshold
const DT = 0.01; // ms
const STIM_START = 1;
const PULSE_LEN = 0.6;
const RISE = 0.5; // ms from threshold to peak
const FALL_END = 1.4; // ms after threshold when the voltage is back at rest level
const SPIKE_END = 2.0; // ms after threshold when the undershoot is deepest
const MS_REAL_PER_MODEL_MS = 300;

type Phase = "rest" | "graded" | "fading" | "rising" | "falling" | "undershoot";

type Sim = {
  T: number;
  v: number[];
  spikes: number[];
  stimEnd: number;
  held: boolean;
  blocked: boolean;
  events: { t: number; phase: Phase }[];
};

const smooth = (x: number) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, x)))) / 2;

/** Voltage during a spike, d ms after threshold was crossed at voltage vc. */
function spikeShape(d: number, vc: number) {
  if (d < RISE) return vc + (PEAK - vc) * smooth(d / RISE);
  if (d < FALL_END) return PEAK - (PEAK - REST) * smooth((d - RISE) / (FALL_END - RISE));
  return REST - (REST - UNDERSHOOT) * Math.sin(((d - FALL_END) / (SPIKE_END - FALL_END)) * (Math.PI / 2));
}

function simulate(drive: number, held: boolean, blocked: boolean): Sim {
  const T = held ? 24 : 12;
  const stimEnd = held ? T - 1 : STIM_START + PULSE_LEN;
  // A brief pulse is scaled so its peak depolarisation equals `drive` mV; a held input
  // settles at rest + drive.
  const amp = held ? drive : drive / (1 - Math.exp(-PULSE_LEN / TAU));
  const n = Math.round(T / DT) + 1;
  const v: number[] = new Array(n);
  const spikes: number[] = [];
  let V = REST;
  let spikeAt = -Infinity;
  let vc = THRESH;
  const decay = Math.exp(-DT / TAU);
  for (let i = 0; i < n; i++) {
    const t = i * DT;
    const since = t - spikeAt;
    if (since >= 0 && since < SPIKE_END) {
      V = spikeShape(since, vc);
      v[i] = V;
      continue;
    }
    const target = REST + (t >= STIM_START && t < stimEnd ? amp : 0);
    V = target + (V - target) * decay;
    // After a spike the threshold is raised and relaxes back: the relative refractory period.
    const thr = THRESH + (Number.isFinite(spikeAt) ? 20 * Math.exp(-(t - spikeAt - SPIKE_END) / 1.2) : 0);
    if (!blocked && V >= thr - 1e-9) {
      spikeAt = t;
      vc = V;
      spikes.push(t);
    }
    v[i] = V;
  }

  const events: { t: number; phase: Phase }[] = [{ t: 0, phase: "rest" }];
  if (spikes.length === 0 || spikes[0] - STIM_START > 0.35) events.push({ t: STIM_START + 0.25, phase: "graded" });
  for (const s of spikes) {
    events.push({ t: s + 0.25, phase: "rising" }, { t: s + 0.95, phase: "falling" }, { t: s + 1.9, phase: "undershoot" });
  }
  if (spikes.length === 0) {
    events.push({ t: held ? 8 : stimEnd + 1.2, phase: held ? "graded" : "fading" });
    if (!held) events.push({ t: 9, phase: "rest" });
  } else if (!held) {
    events.push({ t: spikes[spikes.length - 1] + 7, phase: "rest" });
  }
  return { T, v, spikes, stimEnd, held, blocked, events: events.filter((e) => e.t <= T).sort((a, b) => a.t - b.t) };
}

function vAt(sim: Sim, t: number) {
  const i = Math.max(0, Math.min(sim.v.length - 1, Math.round(t / DT)));
  return sim.v[i];
}

function phaseAt(sim: Sim, t: number): Phase {
  let last: number | undefined;
  for (const s of sim.spikes) if (s <= t) last = s;
  if (last !== undefined) {
    const d = t - last;
    if (d < RISE) return "rising";
    if (d < FALL_END) return "falling";
    if (d < SPIKE_END) return "undershoot";
  }
  const V = vAt(sim, t);
  const stimOn = t >= STIM_START && t < sim.stimEnd;
  if (last !== undefined && V < REST - 0.7) return "undershoot";
  if (stimOn) return "graded";
  if (V > REST + 0.5) return "fading";
  return "rest";
}

type ChannelState = "closed" | "open" | "inactivated" | "blocked";

const PHASES: Record<Phase, { name: string; text: string; na: ChannelState; k: ChannelState; refractory?: string }> = {
  rest: {
    name: "Resting potential",
    text: "The inside sits at about -70 mV. Potassium leaks out through always-open leak channels, leaving the inside negative.",
    na: "closed",
    k: "closed",
  },
  graded: {
    name: "Graded depolarisation",
    text: "The stimulus pushes the voltage up (less negative). A small change like this fades away unless it reaches threshold, about -55 mV.",
    na: "closed",
    k: "closed",
  },
  fading: {
    name: "Below threshold: the change fades",
    text: "The voltage did not reach about -55 mV, so there is no action potential. The small local change dies away.",
    na: "closed",
    k: "closed",
  },
  rising: {
    name: "Depolarisation (rising phase)",
    text: "At threshold, voltage-gated sodium channels open. Na+ rushes in, which opens more sodium channels: a burst of positive feedback up to about +30 to +40 mV.",
    na: "open",
    k: "closed",
    refractory: "Absolute refractory period: no second spike can start now.",
  },
  falling: {
    name: "Repolarisation (falling phase)",
    text: "Within about a millisecond the sodium channels inactivate (a built-in timer) and voltage-gated potassium channels open. K+ flows out and the voltage falls.",
    na: "inactivated",
    k: "open",
    refractory: "Absolute refractory period: the sodium channels are inactivated.",
  },
  undershoot: {
    name: "Undershoot (afterhyperpolarisation)",
    text: "The outflow of K+ carries the voltage below rest before it settles back.",
    na: "closed",
    k: "open",
    refractory: "Relative refractory period: a new spike needs a stronger input.",
  },
};

// ---------- neuron and axon drawing ----------

const NW = 720;
const NH = 160;
const AY = 82;
const AXON_START = 140;
const AXON_END = 624;
const NODES = Array.from({ length: 8 }, (_, k) => 152 + k * 67);
const TRAVEL = { myelinated: 1.2, unmyelinated: 6 }; // model ms to cross the drawn axon (compressed, see caption)

function NeuronDrawing({ sim, t, myelinated }: { sim: Sim; t: number; myelinated: boolean }) {
  const travel = myelinated ? TRAVEL.myelinated : TRAVEL.unmyelinated;
  const inFlight = sim.spikes
    .map((s) => (t - s) / travel)
    .filter((p) => p >= 0 && p <= 1.45);
  const arriving = inFlight.some((p) => p >= 1 && p <= 1.45);
  const stimOn = t >= STIM_START && t < sim.stimEnd;
  const label = sim.blocked
    ? "Sodium channels are blocked, so no action potential starts and nothing travels along the axon."
    : inFlight.some((p) => p < 1)
      ? `An action potential is travelling along the ${myelinated ? "myelinated axon, jumping from node to node" : "unmyelinated axon as a continuous wave"}.`
      : arriving
        ? "The action potential has reached the axon terminals."
        : `A neuron with a ${myelinated ? "myelinated" : "unmyelinated"} axon. No signal is travelling.`;

  return (
    <svg viewBox={`0 0 ${NW} ${NH}`} className="w-full" role="img" aria-label={label}>
      {/* dendrites */}
      <g stroke="currentColor" strokeOpacity={0.55} strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M70 70 C 50 50, 40 40, 22 30" />
        <path d="M40 42 C 36 30, 34 22, 36 12" strokeWidth={2} />
        <path d="M66 92 C 48 112, 36 122, 18 132" />
        <path d="M36 120 C 28 112, 18 108, 8 108" strokeWidth={2} />
        <path d="M60 80 C 40 82, 24 80, 8 74" />
        <path d="M80 60 C 82 40, 90 28, 100 16" strokeWidth={2.5} />
        <path d="M80 104 C 84 122, 92 134, 104 146" strokeWidth={2.5} />
      </g>
      {/* soma */}
      <ellipse cx={82} cy={AY} rx={26} ry={22} fill="color-mix(in oklab, currentColor 10%, transparent)" stroke="currentColor" strokeOpacity={0.6} strokeWidth={2} />
      <circle cx={80} cy={AY} r={7} fill="color-mix(in oklab, currentColor 22%, transparent)" />
      <text x={82} y={AY + 42} textAnchor="middle" fontSize={11} fill={C.soft}>
        cell body
      </text>
      {/* stimulus electrode */}
      <line x1={60} y1={4} x2={72} y2={64} stroke={stimOn ? C.b : C.soft} strokeWidth={stimOn ? 3 : 1.5} />
      <text x={56} y={12} textAnchor="end" fontSize={11} fill={stimOn ? C.b : C.soft}>
        stimulus
      </text>
      {/* axon initial segment */}
      <path d={`M106 ${AY - 5} L ${AXON_START} ${AY - 3} L ${AXON_START} ${AY + 3} L 106 ${AY + 5} Z`} fill={C.a} fillOpacity={0.55} />
      <line x1={122} y1={AY - 6} x2={150} y2={30} stroke={C.soft} strokeWidth={1} />
      <text x={152} y={26} fontSize={11} fill={C.soft}>
        axon initial segment: spike starts here, voltage recorded here
      </text>
      {/* axon */}
      <line x1={AXON_START} y1={AY} x2={AXON_END} y2={AY} stroke="currentColor" strokeOpacity={0.6} strokeWidth={myelinated ? 4 : 3} />
      {myelinated && (
        <g>
          {NODES.slice(0, -1).map((x, k) => (
            <rect key={k} x={x + 5} y={AY - 9} width={67 - 10} height={18} rx={9} fill="color-mix(in oklab, currentColor 16%, transparent)" stroke={C.soft} strokeWidth={1} />
          ))}
          <text x={(NODES[1] + NODES[2]) / 2} y={AY + 30} textAnchor="middle" fontSize={11} fill={C.soft}>
            myelin
          </text>
          <line x1={NODES[4]} y1={AY + 10} x2={NODES[4]} y2={AY + 20} stroke={C.soft} />
          <text x={NODES[4]} y={AY + 32} textAnchor="middle" fontSize={11} fill={C.soft}>
            node of Ranvier
          </text>
        </g>
      )}
      {!myelinated && (
        <text x={(AXON_START + AXON_END) / 2} y={AY + 28} textAnchor="middle" fontSize={11} fill={C.soft}>
          unmyelinated axon: sodium channels all along the membrane
        </text>
      )}
      {/* terminals */}
      <g stroke="currentColor" strokeOpacity={0.6} strokeWidth={2.5} fill="none">
        <path d={`M${AXON_END} ${AY} C 650 ${AY}, 660 50, 684 46`} />
        <path d={`M${AXON_END} ${AY} L 690 ${AY}`} />
        <path d={`M${AXON_END} ${AY} C 650 ${AY}, 660 114, 684 118`} />
      </g>
      {[46, AY, 118].map((y, i) => (
        <circle key={i} cx={i === 1 ? 696 : 690} cy={y} r={7} fill={arriving ? C.a : "color-mix(in oklab, currentColor 14%, transparent)"} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />
      ))}
      <text x={700} y={146} textAnchor="end" fontSize={11} fill={C.soft}>
        axon terminals
      </text>

      {/* travelling spikes */}
      {inFlight
        .filter((p) => p < 1)
        .map((p, i) => {
          if (myelinated) {
            const k = Math.min(NODES.length - 1, Math.floor(p * NODES.length));
            const x = NODES[k];
            return (
              <g key={i}>
                {k > 0 && <circle cx={NODES[k - 1]} cy={AY} r={6} fill="color-mix(in oklab, currentColor 30%, transparent)" />}
                <circle cx={x} cy={AY} r={14} fill={C.a} fillOpacity={0.25} />
                <circle cx={x} cy={AY} r={7} fill={C.a} />
              </g>
            );
          }
          const x = AXON_START + p * (AXON_END - AXON_START);
          return (
            <g key={i}>
              <rect x={Math.max(AXON_START, x - 46)} y={AY - 5} width={Math.max(0, x - 8 - Math.max(AXON_START, x - 46))} height={10} rx={5} fill="color-mix(in oklab, currentColor 28%, transparent)" />
              <ellipse cx={x} cy={AY} rx={16} ry={9} fill={C.a} fillOpacity={0.3} />
              <ellipse cx={x} cy={AY} rx={8} ry={5} fill={C.a} />
            </g>
          );
        })}
      {!myelinated && inFlight.some((p) => p > 0.1 && p < 1) && (
        <text x={AXON_START + 4} y={AY - 14} fontSize={10} fill={C.soft}>
          grey: recovering membrane behind the spike (refractory), so it cannot travel backwards
        </text>
      )}
    </svg>
  );
}

// ---------- membrane channels ----------

const NA_COLOR = C.a;
const K_COLOR = "#8b5cf6";

function Channel({ x, kind, state, t, motion }: { x: number; kind: "na" | "k"; state: ChannelState; t: number; motion: boolean }) {
  const color = kind === "na" ? NA_COLOR : K_COLOR;
  const open = state === "open";
  const gap = open ? 12 : 4;
  const ion = kind === "na" ? "Na+" : "K+";
  // Ions drift inward for sodium (down), outward for potassium (up).
  const dir = kind === "na" ? 1 : -1;
  const ions = open
    ? [0, 1, 2].map((k) => {
        const f = motion ? (t * 1.6 + k / 3) % 1 : (k + 0.5) / 3;
        return { y: 95 + dir * (f - 0.5) * 120, o: 1 - Math.abs(f - 0.5) * 1.2 };
      })
    : [];
  const stateLabel =
    state === "inactivated" ? "inactivated" : state === "blocked" ? "blocked" : state === "open" ? "open" : "closed";
  return (
    <g>
      <rect x={x - gap / 2 - 14} y={74} width={14} height={42} rx={4} fill={color} fillOpacity={0.35} stroke={color} />
      <rect x={x + gap / 2} y={74} width={14} height={42} rx={4} fill={color} fillOpacity={0.35} stroke={color} />
      {state === "closed" && <rect x={x - 8} y={72} width={16} height={5} rx={2} fill={color} />}
      {state === "inactivated" && (
        <g>
          <path d={`M${x + 12} 116 C ${x + 14} 126, ${x + 6} 128, ${x} 122`} stroke={color} fill="none" strokeWidth={1.5} />
          <circle cx={x} cy={118} r={5} fill={color} />
        </g>
      )}
      {state === "blocked" && (
        <g>
          <rect x={x - 8} y={72} width={16} height={5} rx={2} fill={color} />
          <path d={`M${x - 11} 70 L ${x + 11} 70 L ${x} 56 Z`} fill={C.bad} />
          <text x={x} y={48} textAnchor="middle" fontSize={10} fill={C.bad}>
            toxin
          </text>
        </g>
      )}
      {ions.map((p, i) => (
        <text key={i} x={x} y={p.y} textAnchor="middle" fontSize={10} fontWeight={600} fill={color} opacity={Math.max(0, p.o)}>
          {ion}
        </text>
      ))}
      <text x={x} y={150} textAnchor="middle" fontSize={11} fill="currentColor">
        {kind === "na" ? "Sodium channel" : "Potassium channel"}
      </text>
      <text x={x} y={165} textAnchor="middle" fontSize={11} fontWeight={600} fill={state === "open" ? color : state === "blocked" ? C.bad : C.soft}>
        {stateLabel}
      </text>
    </g>
  );
}

function ChannelPanel({ phase, t, blocked, motion }: { phase: Phase; t: number; blocked: boolean; motion: boolean }) {
  const p = PHASES[phase];
  const na: ChannelState = blocked ? "blocked" : p.na;
  return (
    <svg
      viewBox="0 0 300 172"
      className="w-full max-w-sm"
      role="img"
      aria-label={`Membrane at the axon initial segment. Sodium channel ${na}, potassium channel ${p.k}.`}
    >
      <text x={8} y={22} fontSize={11} fill={C.soft}>
        outside the cell
      </text>
      <text x={8} y={140} fontSize={11} fill={C.soft}>
        inside
      </text>
      <rect x={0} y={84} width={300} height={22} fill="color-mix(in oklab, currentColor 10%, transparent)" />
      <line x1={0} y1={84} x2={300} y2={84} stroke={C.grid} strokeWidth={2} />
      <line x1={0} y1={106} x2={300} y2={106} stroke={C.grid} strokeWidth={2} />
      <Channel x={95} kind="na" state={na} t={t} motion={motion} />
      <Channel x={215} kind="k" state={p.k} t={t} motion={motion} />
    </svg>
  );
}

// ---------- voltage trace ----------

const TW = 720;
const TH = 270;
const PAD = { l: 54, r: 16, t: 14, b: 58 };
const VMIN = -90;
const VMAX = 50;

function Trace({ sim, t }: { sim: Sim; t: number }) {
  const x = (ms: number) => PAD.l + (ms / sim.T) * (TW - PAD.l - PAD.r);
  const y = (mv: number) => PAD.t + ((VMAX - mv) / (VMAX - VMIN)) * (TH - PAD.t - PAD.b);
  const iEnd = Math.min(sim.v.length - 1, Math.round(t / DT));
  const stride = 4;
  const pts: string[] = [];
  for (let i = 0; i <= iEnd; i += stride) pts.push(`${x(i * DT).toFixed(1)},${y(sim.v[i]).toFixed(1)}`);
  pts.push(`${x(iEnd * DT).toFixed(1)},${y(sim.v[iEnd]).toFixed(1)}`);
  const V = sim.v[iEnd];
  const ticks = Array.from({ length: Math.floor(sim.T / (sim.held ? 4 : 2)) + 1 }, (_, k) => k * (sim.held ? 4 : 2));
  const first = sim.spikes[0];
  const stimY0 = TH - 24;
  const stimY1 = TH - 10;
  const phase = phaseAt(sim, t);

  return (
    <svg
      viewBox={`0 0 ${TW} ${TH}`}
      className="w-full"
      role="img"
      aria-label={`Membrane voltage over ${sim.T} milliseconds at the axon initial segment. ${
        sim.spikes.length === 0 ? "No action potential." : `${sim.spikes.length} action potential${sim.spikes.length > 1 ? "s" : ""}, each peaking near +35 mV.`
      } At ${t.toFixed(1)} ms the voltage is ${V.toFixed(0)} mV: ${PHASES[phase].name}.`}
    >
      {/* refractory shading, revealed up to the current time */}
      {sim.spikes.map((s, i) => {
        const a0 = x(s);
        const a1 = x(Math.min(t, s + FALL_END));
        const r1 = x(Math.min(t, s + 4));
        return (
          <g key={i}>
            {t > s && <rect x={a0} y={PAD.t} width={Math.max(0, a1 - a0)} height={TH - PAD.t - PAD.b} fill={C.bad} fillOpacity={0.1} />}
            {t > s + FALL_END && <rect x={x(s + FALL_END)} y={PAD.t} width={Math.max(0, r1 - x(s + FALL_END))} height={TH - PAD.t - PAD.b} fill={C.bad} fillOpacity={0.045} />}
          </g>
        );
      })}
      {/* grid */}
      {[40, 0, -40, -80].map((g) => (
        <g key={g}>
          <line x1={PAD.l} x2={TW - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
          <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize={11} fill={C.soft}>
            {g > 0 ? `+${g}` : g}
          </text>
        </g>
      ))}
      <text x={12} y={PAD.t + (TH - PAD.t - PAD.b) / 2} fontSize={11} fill={C.soft} transform={`rotate(-90 12 ${PAD.t + (TH - PAD.t - PAD.b) / 2})`} textAnchor="middle">
        millivolts (mV)
      </text>
      <line x1={PAD.l} x2={TW - PAD.r} y1={y(REST)} y2={y(REST)} stroke={C.soft} strokeDasharray="2 4" />
      <text x={TW - PAD.r - 4} y={y(REST) + 14} textAnchor="end" fontSize={11} fill={C.soft} style={halo}>
        resting potential, about -70 mV
      </text>
      <line x1={PAD.l} x2={TW - PAD.r} y1={y(THRESH)} y2={y(THRESH)} stroke={C.b} strokeDasharray="6 4" />
      <text x={TW - PAD.r - 4} y={y(THRESH) - 6} textAnchor="end" fontSize={11} fill={C.b} style={halo}>
        threshold, about -55 mV
      </text>
      {ticks.map((ms) => (
        <text key={ms} x={x(ms)} y={TH - PAD.b + 16} textAnchor="middle" fontSize={11} fill={C.soft}>
          {ms}
        </text>
      ))}
      <text x={TW - PAD.r} y={TH - PAD.b + 30} textAnchor="end" fontSize={11} fill={C.soft}>
        time (ms)
      </text>
      {/* stimulus row */}
      <text x={PAD.l - 8} y={stimY1 - 2} textAnchor="end" fontSize={10} fill={C.soft}>
        stimulus
      </text>
      <line x1={PAD.l} x2={TW - PAD.r} y1={stimY1} y2={stimY1} stroke={C.grid} />
      {t >= STIM_START && (
        <rect x={x(STIM_START)} y={stimY0} width={Math.max(0, x(Math.min(t, sim.stimEnd)) - x(STIM_START))} height={stimY1 - stimY0} fill={C.b} fillOpacity={0.7} />
      )}

      {/* the trace */}
      <polyline fill="none" stroke={C.a} strokeWidth={2.5} strokeLinejoin="round" points={pts.join(" ")} />
      <circle cx={x(iEnd * DT)} cy={y(V)} r={5} fill={C.a} />

      {/* phase labels on the first spike */}
      {first !== undefined && t > first + 0.3 && (
        <text x={x(first) - 6} y={y(-5)} textAnchor="end" fontSize={11} fill="currentColor" style={halo}>
          depolarisation
        </text>
      )}
      {first !== undefined && t > first + 0.5 && (
        <text x={x(first + RISE) + 10} y={y(PEAK) + 4} fontSize={11} fill="currentColor" style={halo}>
          peak, about +30 to +40 mV
        </text>
      )}
      {first !== undefined && t > first + 1 && (
        <text x={x(first + 1.1) + 8} y={y(0)} fontSize={11} fill="currentColor" style={halo}>
          repolarisation
        </text>
      )}
      {first !== undefined && t > first + 2.1 && (
        <text x={x(first + SPIKE_END)} y={y(UNDERSHOOT) + 16} textAnchor="middle" fontSize={11} fill="currentColor" style={halo}>
          undershoot
        </text>
      )}
    </svg>
  );
}

// ---------- the visual ----------

export function NeuronActionPotential() {
  const reduced = useReducedMotion();
  const [drive, setDrive] = useState(20);
  const [held, setHeld] = useState(false);
  const [myelinated, setMyelinated] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const sim = useMemo(() => simulate(drive, held, blocked), [drive, held, blocked]);
  const { t, playing, setPlaying, seek } = useModelClock(sim.T, MS_REAL_PER_MODEL_MS);

  const phase = started ? phaseAt(sim, t) : "rest";
  const info = PHASES[phase];
  const na: ChannelState = blocked ? "blocked" : info.na;

  function reset() {
    setPlaying(false);
    setStarted(false);
    seek(0);
  }
  function change(fn: () => void) {
    fn();
    reset();
  }
  function stimulate() {
    setStarted(true);
    if (reduced) {
      setPlaying(false);
      const next = sim.events.find((e) => e.t > STIM_START);
      seek(next ? next.t : STIM_START);
    } else {
      seek(0);
      setPlaying(true);
    }
  }
  function step(dir: 1 | -1) {
    setStarted(true);
    setPlaying(false);
    const ev = sim.events;
    const target = dir > 0 ? ev.find((e) => e.t > t + 1e-6) : [...ev].reverse().find((e) => e.t < t - 1e-6);
    seek(target ? target.t : dir > 0 ? sim.T : 0);
  }

  const spikesSoFar = started ? sim.spikes.filter((s) => s <= t).length : 0;
  const shownT = started ? t : 0;

  return (
    <Frame
      title="Try it: fire an action potential"
      caption={
        <>
          A simplified model, not a recording. The voltages follow the lesson (rest about -70 mV, threshold about -55 mV, peak about +30 to +40
          mV), but the curve is drawn from a few simple rules, not the full Hodgkin-Huxley equations, and the undershoot depth is illustrative.
          Time is slowed: 1 ms plays over 0.3 seconds. Travel along the axon is slowed further and the speed gap between the two axon types is
          shrunk so both can be seen; real neurons also fire far more slowly than the held stimulus here, typically up to tens of spikes per
          second.
        </>
      }
    >
      <NeuronDrawing sim={sim} t={shownT} myelinated={myelinated} />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Btn primary onClick={stimulate}>
          Stimulate
        </Btn>
        {!reduced && (
          <Btn
            onClick={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              setStarted(true);
              if (t >= sim.T) seek(0);
              setPlaying(true);
            }}
            disabled={!started}
          >
            {playing ? "Pause" : t >= sim.T ? "Replay" : "Play"}
          </Btn>
        )}
        <Btn onClick={() => step(-1)} label="Previous phase">
          ← Previous phase
        </Btn>
        <Btn onClick={() => step(1)} label="Next phase">
          Next phase →
        </Btn>
        <Btn onClick={reset}>Reset</Btn>
        {reduced && <span className="text-sm text-muted">Animation is off because your device asks for reduced motion. Step through the phases instead.</span>}
      </div>

      <Trace sim={sim} t={shownT} />
      {sim.spikes.length > 0 && (
        <p className="flex flex-wrap gap-4 text-xs text-muted">
          <span>
            <span className="mr-1 inline-block h-3 w-3 align-middle" style={{ background: "color-mix(in oklab, #c2410c 22%, transparent)" }} aria-hidden="true" />
            absolute refractory period: no new spike possible
          </span>
          <span>
            <span className="mr-1 inline-block h-3 w-3 align-middle" style={{ background: "color-mix(in oklab, #c2410c 10%, transparent)" }} aria-hidden="true" />
            relative refractory period: a new spike needs a stronger input
          </span>
        </p>
      )}

      <label className="mt-1 flex flex-wrap items-center gap-3 text-sm">
        <span className="w-40 text-muted">Scrub through time</span>
        <input
          type="range"
          min={0}
          max={sim.T}
          step={0.05}
          value={shownT}
          onChange={(e) => {
            setStarted(true);
            setPlaying(false);
            seek(Number(e.target.value));
          }}
          className="min-w-40 flex-1 accent-[#2f7ed8]"
        />
        <span className="w-16 text-right font-mono tabular-nums">{shownT.toFixed(1)} ms</span>
      </label>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <ChannelPanel phase={phase} t={shownT} blocked={blocked} motion={!reduced} />
        </div>
        <div className="text-sm">
          <p className="font-semibold" aria-live="polite">
            {info.name}
          </p>
          <p className="mt-1">{blocked && (phase === "graded" || phase === "fading") ? `${info.text} With sodium channels blocked, no action potential can start, however strong the stimulus.` : info.text}</p>
          {info.refractory && <p className="mt-1 text-muted">{info.refractory}</p>}
          <p className="mt-2 text-muted">
            Sodium channel: <strong className="text-foreground">{na}</strong> · Potassium channel: <strong className="text-foreground">{info.k}</strong>
          </p>
          <p className="mt-2 text-muted">
            Spikes so far: <strong className="tabular-nums text-foreground">{spikesSoFar}</strong>
            {sim.spikes.length > 0 && " · every spike has the same size and shape (all or none)"}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-3 border-t border-line pt-4">
        <Slider
          label="Stimulus strength"
          value={drive}
          min={0}
          max={30}
          step={1}
          onChange={(v) => change(() => setDrive(v))}
          format={(v) => `+${v} mV`}
        />
        <p className="text-xs text-muted">
          How far the stimulus pushes the voltage up from rest. From -70 mV it takes about +15 mV to reach threshold. Above that, a stronger
          stimulus does not make a bigger spike.
        </p>
        <Segmented
          label="Stimulus"
          value={held ? "held" : "pulse"}
          options={[
            { value: "pulse", label: "Brief pulse" },
            { value: "held", label: "Held on" },
          ]}
          onChange={(v) => change(() => setHeld(v === "held"))}
        />
        {held && (
          <p className="text-xs text-muted">
            Held on, a stronger stimulus gives more spikes in the same time, not bigger ones: this is rate coding.
          </p>
        )}
        <Segmented
          label="Axon"
          value={myelinated ? "m" : "u"}
          options={[
            { value: "m", label: "Myelinated" },
            { value: "u", label: "Unmyelinated" },
          ]}
          onChange={(v) => change(() => setMyelinated(v === "m"))}
        />
        <p className="text-xs text-muted">
          {myelinated
            ? "Myelin insulates the axon; the spike regenerates only at the gaps (nodes of Ranvier), so it jumps from node to node (saltatory conduction). Large myelinated fibres conduct at roughly 50 to 120 m/s: a 1 metre trip takes about 8 to 20 ms."
            : "Without myelin the spike regenerates patch by patch along the whole axon. Thin unmyelinated fibres conduct at about 0.5 to 2 m/s: a 1 metre trip takes about 0.5 to 2 seconds."}{" "}
          The voltage trace is the same for both, because it is recorded where the spike starts.
        </p>
        <Check checked={blocked} onChange={(v) => change(() => setBlocked(v))}>
          Block voltage-gated sodium channels (as tetrodotoxin, the pufferfish toxin, does)
        </Check>
      </div>
    </Frame>
  );
}
