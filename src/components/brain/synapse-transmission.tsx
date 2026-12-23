"use client";

import { useMemo, useState } from "react";
import { C, Frame, rng } from "../viz/shared";
import { Btn, halo } from "./ui";
import { useModelClock, useReducedMotion } from "./use-reduced-motion";

// Sequence and drug actions from the module 2 briefs w2-l1, w2-l2 and w2-l3.
// All rates and amounts below are illustrative model settings, not measurements.

type DrugId = "none" | "reuptake" | "antagonist" | "agonist" | "enzyme" | "forced" | "release";

const DRUGS: Record<DrugId, { label: string; term: string; examples: string; synapse: string; downstream: string; note?: string }> = {
  none: {
    label: "No drug",
    term: "Normal transmission",
    examples: "",
    synapse: "Transmitter is released, binds receptors briefly, and is cleared by reuptake and by enzymes.",
    downstream: "The receiving cell gives a short response that rises and fades.",
  },
  reuptake: {
    label: "Block reuptake",
    term: "Reuptake inhibitor",
    examples: "Cocaine (at dopamine transporters); SSRIs (at serotonin transporters).",
    synapse: "The transporters that pull transmitter back into the terminal are blocked, so transmitter stays in the cleft longer.",
    downstream: "Receptors keep being activated, so the receiving cell's response is larger and lasts longer.",
  },
  antagonist: {
    label: "Block receptors",
    term: "Antagonist",
    examples: "Naloxone (at opioid receptors; it reverses opioid overdose); caffeine (at adenosine receptors).",
    synapse: "The drug sits in the receptors without activating them, so the released transmitter cannot bind.",
    downstream: "The receiving cell barely responds, even though transmitter was released normally.",
  },
  agonist: {
    label: "Mimic the transmitter",
    term: "Agonist",
    examples: "Morphine (at opioid receptors); nicotine (mimics acetylcholine at nicotinic receptors).",
    synapse: "The drug binds the receptors and activates them itself.",
    downstream: "The receiving cell is already active before any signal arrives, and released transmitter adds to it.",
  },
  enzyme: {
    label: "Block breakdown",
    term: "Enzyme inhibitor",
    examples: "MAO inhibitors.",
    synapse: "The enzyme that breaks transmitter down is blocked, so clearing relies on reuptake.",
    downstream: "In this model transmitter lingers a little longer and the response is somewhat larger.",
    note: "Where the breakdown enzyme works differs between transmitters; this picture draws it in the cleft for simplicity.",
  },
  forced: {
    label: "Force extra release",
    term: "Releasing drug",
    examples:
      "Amphetamine. The lesson describes stimulants as raising dopamine and noradrenaline signalling by blocking reuptake or forcing release; this option shows the forcing-release route.",
    synapse: "Extra transmitter is pushed out of the terminal.",
    downstream: "More transmitter reaches the receptors, so the response is larger.",
  },
  release: {
    label: "Block release",
    term: "Release blocker",
    examples: "Botulinum toxin (blocks acetylcholine release at the neuromuscular junction).",
    synapse: "The spike arrives and calcium still enters, but the vesicles cannot release their transmitter.",
    downstream: "No transmitter, no response. At the neuromuscular junction, acetylcholine is what drives the muscle.",
  },
};

const STAGES: { start: number; show: number; name: string; short: string; text: string }[] = [
  { start: 0, show: 0.5, short: "Rest", name: "At rest", text: "Transmitter waits inside vesicles, small membrane packets in the axon terminal." },
  { start: 1, show: 1.6, short: "Spike arrives", name: "1. The action potential arrives", text: "A spike travels down the axon and reaches the terminal." },
  {
    start: 2,
    show: 2.6,
    short: "Calcium enters",
    name: "2. Calcium enters",
    text: "The voltage change opens voltage-gated calcium channels, and calcium (Ca2+) flows into the terminal.",
  },
  {
    start: 3,
    show: 3.55,
    short: "Release",
    name: "3. Vesicles release transmitter",
    text: "Calcium triggers vesicles to fuse with the membrane and empty their transmitter into the cleft. Each vesicle releases one packet (a quantum).",
  },
  { start: 4, show: 4.5, short: "Binding", name: "4. Transmitter binds receptors", text: "Transmitter crosses the narrow cleft and binds receptors on the receiving cell." },
  {
    start: 5,
    show: 5.6,
    short: "Signal passes",
    name: "5. The signal passes",
    text: "Bound receptors open and let charged particles in, changing the receiving cell's voltage: an excitatory postsynaptic potential (EPSP).",
  },
  {
    start: 6.5,
    show: 7.6,
    short: "Clearance",
    name: "6. Transmitter is cleared",
    text: "Transmitter is taken back into the terminal by transporters (reuptake) or broken down by enzymes, which ends the signal.",
  },
];

const OVERRIDE: Partial<Record<DrugId, Partial<Record<number, string>>>> = {
  release: { 3: "Vesicles reach the membrane but cannot fuse, so no transmitter is released.", 4: "There is no transmitter to bind.", 5: "No receptors open: the signal does not pass.", 6: "Nothing to clear." },
  antagonist: {
    0: "The drug is already sitting in the receptors.",
    4: "Transmitter crosses the cleft, but the drug occupies the receptors, so it cannot bind.",
    5: "Almost no receptors open, so the receiving cell barely responds.",
  },
  agonist: { 0: "The drug is already binding and activating some receptors before any signal arrives.", 5: "Released transmitter opens more receptors on top of the drug's effect." },
  reuptake: { 6: "The transporters are blocked, so transmitter is cleared only slowly and lingers in the cleft, keeping receptors active." },
  enzyme: { 6: "The enzyme is blocked, so only reuptake clears the transmitter, and it lingers a little longer." },
  forced: { 3: "Vesicles release, and extra transmitter is forced out as well." },
};

const T_END = 16;
const MS_PER_UNIT = 520;
const W = 640;
const H = 330;
const CLEFT_TOP = 160;
const CLEFT_BOT = 196;
const VES_X = [252, 280, 308, 336, 364, 392];
const RECEPTORS = [222, 260, 298, 336, 374, 412];
const OPEN_ORDER = [2, 4, 0, 5, 1, 3];
const CA_X = [214, 426];
const TRANSPORTERS = [{ x: 190, y: 150 }, { x: 450, y: 150 }];
const ENZYMES = [{ x: 205, y: 180 }, { x: 435, y: 180 }];
const PER_VESICLE = 6;
const NORMAL_N = VES_X.length * PER_VESICLE;

type Mol = { vx: number; r: number; tx: number; ty: number; cl: number; route: "reuptake" | "enzyme" | "diffuse"; ph: number; dest: { x: number; y: number } };

function buildModel(drug: DrugId) {
  const rand = rng(7);
  const kRe = drug === "reuptake" ? 0 : 0.55;
  const kEn = drug === "enzyme" ? 0 : 0.2;
  const kDi = 0.06;
  const kAll = kRe + kEn + kDi;
  const perVes = drug === "forced" ? 10 : PER_VESICLE;
  const mols: Mol[] = [];
  if (drug !== "release") {
    VES_X.forEach((vx, i) => {
      const r0 = 3.3 + i * 0.08;
      for (let k = 0; k < perVes; k++) {
        const r = r0 + rand() * 0.25;
        const dwell = -Math.log(1 - rand() * 0.999) / kAll;
        const u = rand() * kAll;
        const route = u < kRe ? "reuptake" : u < kRe + kEn ? "enzyme" : "diffuse";
        const tx = 210 + rand() * 220;
        const dest =
          route === "reuptake"
            ? TRANSPORTERS[tx < 320 ? 0 : 1]
            : route === "enzyme"
              ? ENZYMES[tx < 320 ? 0 : 1]
              : { x: tx < 320 ? 120 : 520, y: 178 };
        mols.push({ vx, r, tx, ty: 167 + rand() * 22, cl: r + 0.45 + dwell, route, ph: rand() * 6.28, dest });
      }
    });
  }
  // Sampled curves: transmitter in the cleft (relative to a normal release) and receptor activation.
  const step = 0.02;
  const n = Math.round(T_END / step) + 1;
  const cleft: number[] = new Array(n);
  const resp: number[] = new Array(n);
  const occ: number[] = new Array(n);
  const base = drug === "agonist" ? 0.55 : 0;
  let e = base;
  for (let i = 0; i < n; i++) {
    const t = i * step;
    let c = 0;
    for (const m of mols) if (t >= m.r && t < m.cl) c++;
    const cn = c / NORMAL_N;
    let o = cn / (cn + 0.3);
    if (drug === "antagonist") o *= 0.06;
    if (base) o = 1 - (1 - o) * (1 - base);
    e += ((o - e) / 0.9) * step;
    cleft[i] = cn;
    occ[i] = o;
    resp[i] = e;
  }
  return { mols, cleft, resp, occ, step };
}

const at = (arr: number[], step: number, t: number) => arr[Math.max(0, Math.min(arr.length - 1, Math.round(t / step)))];
const lerp = (a: number, b: number, f: number) => a + (b - a) * Math.max(0, Math.min(1, f));

function stageAt(t: number) {
  let s = 0;
  for (let i = 0; i < STAGES.length; i++) if (t >= STAGES[i].start) s = i;
  return s;
}

function SynapseScene({ drug, model, t, motion }: { drug: DrugId; model: ReturnType<typeof buildModel>; t: number; motion: boolean }) {
  const o = at(model.occ, model.step, t);
  const e = at(model.resp, model.step, t);
  const nOpen = Math.round(o * RECEPTORS.length);
  const openSet = new Set(OPEN_ORDER.slice(0, nOpen));
  const stage = stageAt(t);
  const jit = motion ? 1 : 0;

  const apY = t >= 1 && t < 2 ? lerp(0, 120, t - 1) : null;
  const membraneGlow = t >= 1.8 && t < 2.8;
  const caOn = t >= 2 && t < 3.5;

  const vesicles = VES_X.map((vx, i) => {
    const restY = 92 + (i % 2) * 24;
    const dockY = 144;
    const yy = lerp(restY, dockY, (t - 2.8) / 0.45);
    const r0 = 3.3 + i * 0.08;
    const fused = drug !== "release" && t >= r0;
    const rad = fused ? Math.max(0, 12 * (1 - (t - r0) / 0.4)) : 12;
    return { vx, y: yy, rad, fused, docked: t >= 3.25 };
  });

  const inCleft = model.mols.filter((m) => t >= m.r && t < m.cl).length;
  const label = `${STAGES[stage].name}. ${drug === "none" ? "" : `${DRUGS[drug].term} applied. `}${inCleft} transmitter molecules in the cleft, ${nOpen} of ${RECEPTORS.length} receptors active.`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      {/* presynaptic terminal */}
      <path
        d="M292 0 L 292 28 C 292 44, 150 40, 150 100 C 150 138, 170 158, 204 160 L 436 160 C 470 158, 490 138, 490 100 C 490 40, 348 44, 348 28 L 348 0 Z"
        fill="color-mix(in oklab, currentColor 7%, transparent)"
        stroke={membraneGlow ? C.a : "currentColor"}
        strokeOpacity={membraneGlow ? 1 : 0.55}
        strokeWidth={membraneGlow ? 3 : 2}
      />
      <text x={500} y={64} fontSize={11} fill={C.soft}>
        axon terminal
      </text>
      <text x={500} y={78} fontSize={11} fill={C.soft}>
        (sending cell)
      </text>
      {/* postsynaptic cell */}
      <path
        d="M110 330 L 110 232 C 110 206, 140 196, 180 196 L 460 196 C 500 196, 530 206, 530 232 L 530 330 Z"
        fill="color-mix(in oklab, currentColor 7%, transparent)"
        stroke="currentColor"
        strokeOpacity={0.55}
        strokeWidth={2}
      />
      <ellipse cx={320} cy={262} rx={180} ry={52} fill={C.a} fillOpacity={Math.min(0.55, e * 0.6)} />
      <text x={540} y={250} fontSize={11} fill={C.soft}>
        receiving cell
      </text>
      <text x={540} y={182} fontSize={11} fill={C.soft}>
        synaptic cleft
      </text>
      <text x={540} y={196} fontSize={10} fill={C.soft}>
        (not to scale)
      </text>

      {/* action potential arriving */}
      {apY !== null && (
        <g>
          <ellipse cx={320} cy={apY + 10} rx={26} ry={12} fill={C.a} fillOpacity={0.3} />
          <ellipse cx={320} cy={apY + 10} rx={14} ry={7} fill={C.a} />
        </g>
      )}

      {/* calcium channels */}
      {CA_X.map((x, i) => (
        <g key={i}>
          <rect x={x - 9} y={153} width={6} height={14} rx={2} fill="#0d9488" />
          <rect x={x + 3} y={153} width={6} height={14} rx={2} fill="#0d9488" />
          {!caOn && <rect x={x - 3} y={153} width={6} height={3} fill="#0d9488" />}
        </g>
      ))}
      {caOn &&
        CA_X.flatMap((x, i) =>
          [0, 1, 2, 3].map((k) => {
            const f = motion ? (((t - 2) * 1.4 + k / 4) % 1) : (k + 0.5) / 4;
            return (
              <text key={`${i}-${k}`} x={x + (k % 2 ? 6 : -6) * f} y={lerp(178, 118, f)} textAnchor="middle" fontSize={9} fontWeight={600} fill="#0d9488">
                Ca²⁺
              </text>
            );
          }),
        )}
      <text x={CA_X[0] - 12} y={140} textAnchor="end" fontSize={10} fill="#0d9488" style={halo}>
        calcium channel
      </text>

      {/* reuptake transporters */}
      {TRANSPORTERS.map((p, i) => (
        <g key={i}>
          <path d={`M${p.x - 9} ${p.y} L ${p.x - 9} ${p.y + 16} Q ${p.x} ${p.y + 24}, ${p.x + 9} ${p.y + 16} L ${p.x + 9} ${p.y}`} fill="none" stroke={C.good} strokeWidth={4} />
          {drug === "reuptake" && <circle cx={p.x} cy={p.y + 14} r={6} fill={C.b} />}
        </g>
      ))}
      <text x={TRANSPORTERS[0].x - 14} y={TRANSPORTERS[0].y + 6} textAnchor="end" fontSize={10} fill={C.good} style={halo}>
        reuptake
      </text>
      <text x={TRANSPORTERS[0].x - 14} y={TRANSPORTERS[0].y + 18} textAnchor="end" fontSize={10} fill={C.good} style={halo}>
        transporter
      </text>

      {/* enzymes in the cleft */}
      {ENZYMES.map((p, i) => (
        <g key={i}>
          <path d={`M${p.x} ${p.y} m -8 0 a 8 8 0 1 0 16 0 l -8 0 z`} fill="#a16207" fillOpacity={0.85} transform={`rotate(-30 ${p.x} ${p.y})`} />
          {drug === "enzyme" && <rect x={p.x - 4} y={p.y - 5} width={8} height={8} fill={C.b} transform={`rotate(45 ${p.x} ${p.y - 1})`} />}
        </g>
      ))}
      <text x={ENZYMES[1].x + 14} y={ENZYMES[1].y + 18} fontSize={10} fill="#a16207" style={halo}>
        enzyme
      </text>

      {/* vesicles */}
      {vesicles.map((v, i) =>
        v.rad > 0.5 ? (
          <g key={i}>
            <circle cx={v.vx} cy={v.y} r={v.rad} fill="color-mix(in oklab, currentColor 6%, transparent)" stroke="currentColor" strokeOpacity={0.6} />
            {!v.fused &&
              [0, 1, 2, 3, 4].map((k) => (
                <circle key={k} cx={v.vx + Math.cos(k * 1.26) * 5} cy={v.y + Math.sin(k * 1.26) * 5} r={1.8} fill={C.a} />
              ))}
            {drug === "release" && v.docked && (
              <path d={`M${v.vx - 5} ${v.y + 9} l 10 10 m 0 -10 l -10 10`} stroke={C.bad} strokeWidth={2} />
            )}
          </g>
        ) : null,
      )}
      <text x={VES_X[0] - 20} y={92} textAnchor="end" fontSize={10} fill={C.soft} style={halo}>
        vesicle
      </text>

      {/* receptors */}
      {RECEPTORS.map((x, j) => {
        const open = openSet.has(j);
        return (
          <g key={j}>
            <rect x={x - (open ? 10 : 7)} y={190} width={6} height={18} rx={2} fill={C.a} fillOpacity={open ? 0.9 : 0.45} />
            <rect x={x + (open ? 4 : 1)} y={190} width={6} height={18} rx={2} fill={C.a} fillOpacity={open ? 0.9 : 0.45} />
            {open && drug !== "agonist" && <circle cx={x} cy={188} r={3} fill={C.a} />}
            {open && drug === "agonist" && j < 3 && <path d={`M${x - 4} 191 L ${x + 4} 191 L ${x} 184 Z`} fill={C.b} />}
            {open && drug === "agonist" && j >= 3 && <circle cx={x} cy={188} r={3} fill={C.a} />}
            {drug === "antagonist" && <rect x={x - 5} y={181} width={10} height={9} rx={1} fill={C.b} />}
            {open &&
              [0, 1].map((k) => {
                const f = motion ? (t * 1.2 + k / 2 + j * 0.13) % 1 : 0.4 + k * 0.3;
                return (
                  <text key={k} x={x} y={lerp(206, 246, f)} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.a} opacity={1 - f * 0.7}>
                    +
                  </text>
                );
              })}
          </g>
        );
      })}
      <text x={RECEPTORS[0] - 18} y={216} textAnchor="end" fontSize={10} fill={C.a} style={halo}>
        receptor
      </text>

      {/* free drug molecules for the agonist */}
      {drug === "agonist" &&
        [0, 1, 2].map((k) => {
          const x = 240 + k * 70 + Math.sin(t * 2 * jit + k) * 8;
          const y = 174 + Math.cos(t * 1.7 * jit + k) * 4;
          return <path key={k} d={`M${x - 4} ${y + 3} L ${x + 4} ${y + 3} L ${x} ${y - 4} Z`} fill={C.b} />;
        })}

      {/* transmitter molecules */}
      {model.mols.map((m, i) => {
        if (t < m.r) return null;
        if (t < m.r + 0.45) {
          const f = (t - m.r) / 0.45;
          return <circle key={i} cx={lerp(m.vx, m.tx, f)} cy={lerp(CLEFT_TOP - 4, m.ty, f)} r={2.6} fill={C.a} />;
        }
        if (t < m.cl) {
          const x = Math.max(205, Math.min(435, m.tx + Math.sin(t * 2.6 * jit + m.ph) * 7));
          const y = Math.max(CLEFT_TOP + 4, Math.min(CLEFT_BOT - 6, m.ty + Math.cos(t * 2.1 * jit + m.ph) * 4));
          return <circle key={i} cx={x} cy={y} r={2.6} fill={C.a} />;
        }
        const f = (t - m.cl) / 0.5;
        if (f >= 1) return null;
        if (m.route === "enzyme" && f > 0.6) {
          const g = (f - 0.6) / 0.4;
          return (
            <g key={i} opacity={1 - g}>
              <circle cx={m.dest.x - 3 - g * 6} cy={m.dest.y + 8 + g * 4} r={1.6} fill="#a16207" />
              <circle cx={m.dest.x + 3 + g * 6} cy={m.dest.y + 8 + g * 4} r={1.6} fill="#a16207" />
            </g>
          );
        }
        const ff = m.route === "enzyme" ? f / 0.6 : f;
        return <circle key={i} cx={lerp(m.tx, m.dest.x, ff)} cy={lerp(m.ty, m.dest.y, ff)} r={2.6} fill={C.a} opacity={m.route === "diffuse" ? 1 - ff : 1 - ff * 0.4} />;
      })}
    </svg>
  );
}

const CW = 300;
const CH = 130;
const CP = { l: 10, r: 10, t: 22, b: 22 };

function MiniChart({ title, data, ref0, step, t, max }: { title: string; data: number[]; ref0: number[]; step: number; t: number; max: number }) {
  const x = (tt: number) => CP.l + (tt / T_END) * (CW - CP.l - CP.r);
  const y = (v: number) => CP.t + (1 - Math.min(1, v / max)) * (CH - CP.t - CP.b);
  const line = (arr: number[], upTo: number) => {
    const out: string[] = [];
    const end = Math.round(upTo / step);
    for (let i = 0; i <= end && i < arr.length; i += 5) out.push(`${x(i * step).toFixed(1)},${y(arr[i]).toFixed(1)}`);
    return out.join(" ");
  };
  const peak = Math.max(...data);
  const peak0 = Math.max(...ref0);
  return (
    <svg
      viewBox={`0 0 ${CW} ${CH}`}
      className="w-full"
      role="img"
      aria-label={`${title}. Peak ${peak0 > 0 ? Math.round((peak / peak0) * 100) : 0} percent of the no-drug peak. The dashed line shows no drug.`}
    >
      <text x={CP.l} y={14} fontSize={11} fill="currentColor" fontWeight={600}>
        {title}
      </text>
      <line x1={CP.l} x2={CW - CP.r} y1={CH - CP.b} y2={CH - CP.b} stroke={C.grid} />
      <polyline fill="none" stroke={C.soft} strokeDasharray="4 3" strokeWidth={1.5} points={line(ref0, T_END)} />
      <polyline fill="none" stroke={C.a} strokeWidth={2.5} points={line(data, t)} />
      <line x1={x(t)} x2={x(t)} y1={CP.t} y2={CH - CP.b} stroke={C.b} strokeWidth={1} />
      <text x={CW - CP.r} y={CH - 6} textAnchor="end" fontSize={10} fill={C.soft}>
        time (slowed, not to scale)
      </text>
      <text x={CP.l} y={CH - 6} fontSize={10} fill={C.soft}>
        dashed: no drug
      </text>
    </svg>
  );
}

export function SynapseTransmission() {
  const reduced = useReducedMotion();
  const [drug, setDrug] = useState<DrugId>("none");
  const model = useMemo(() => buildModel(drug), [drug]);
  const normal = useMemo(() => buildModel("none"), []);
  const { t, playing, setPlaying, seek } = useModelClock(T_END, MS_PER_UNIT);
  const stage = stageAt(t);
  const d = DRUGS[drug];
  const stageText = OVERRIDE[drug]?.[stage] ?? STAGES[stage].text;

  const peak = Math.max(...model.resp);
  const peak0 = Math.max(...normal.resp);
  const cleared = (arr: number[]) => {
    let last = 0;
    arr.forEach((v, i) => {
      if (v > 0.05) last = i;
    });
    return last * model.step;
  };
  const linger0 = cleared(normal.cleft) - 3.3;
  const linger = cleared(model.cleft) - 3.3;

  function step(dir: 1 | -1) {
    setPlaying(false);
    const next = dir > 0 ? STAGES.find((s) => s.show > t + 1e-6) : [...STAGES].reverse().find((s) => s.show < t - 1e-6);
    seek(next ? next.show : dir > 0 ? T_END : 0);
  }
  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (t >= T_END) seek(0);
    setPlaying(true);
  }
  function choose(id: DrugId) {
    setDrug(id);
    setPlaying(false);
    seek(reduced ? STAGES[0].show : 0);
  }

  return (
    <Frame
      title="Try it: inside a chemical synapse"
      caption={
        <>
          A simplified model of a generic excitatory synapse, not data. Sizes, times and amounts are not to scale: the real cleft is about 20
          to 40 nanometres wide, and at the frog neuromuscular junction release follows the spike&apos;s arrival by about 0.5 ms (at 20 °C).
          Each drug acts on a particular transmitter system; here they are all shown on one generic synapse. One synapse&apos;s response is
          tiny in a real neuron (typically well under a millivolt), so many inputs have to add up.
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        {!reduced && (
          <Btn primary onClick={play}>
            {playing ? "Pause" : t >= T_END ? "Replay" : "Play"}
          </Btn>
        )}
        <Btn onClick={() => step(-1)} label="Previous step">
          ← Step back
        </Btn>
        <Btn onClick={() => step(1)} label="Next step" primary={reduced}>
          Step forward →
        </Btn>
        <Btn
          onClick={() => {
            setPlaying(false);
            seek(0);
          }}
        >
          Reset
        </Btn>
        {reduced && <span className="text-sm text-muted">Animation is off because your device asks for reduced motion. Use the step buttons.</span>}
      </div>

      <ol className="mt-3 flex flex-wrap gap-1.5 text-xs" aria-label="Steps">
        {STAGES.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                seek(s.show);
              }}
              aria-current={i === stage ? "step" : undefined}
              className={`rounded-full border px-2.5 py-1 ${i === stage ? "border-foreground bg-foreground text-background" : "border-line text-muted hover:border-foreground/40"}`}
            >
              {i === 0 ? s.short : `${i}. ${s.short}`}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <SynapseScene drug={drug} model={model} t={t} motion={!reduced} />
        </div>
        <div className="text-sm">
          <p className="font-semibold" aria-live="polite">
            {STAGES[stage].name}
          </p>
          <p className="mt-1">{stageText}</p>
          <div className="mt-3 grid gap-2">
            <MiniChart title="Transmitter in the cleft" data={model.cleft} ref0={normal.cleft} step={model.step} t={t} max={1.7} />
            <MiniChart title="Receiving cell's response (EPSP)" data={model.resp} ref0={normal.resp} step={model.step} t={t} max={1} />
          </div>
          <p className="mt-2 text-muted">
            Peak response: <strong className="tabular-nums text-foreground">{peak0 > 0 ? Math.round((peak / peak0) * 100) : 0}%</strong> of no-drug
            {drug !== "release" && drug !== "antagonist" && linger0 > 0 && (
              <>
                {" "}
                · transmitter lingers <strong className="tabular-nums text-foreground">{(linger / linger0).toFixed(1)}×</strong> as long
              </>
            )}
          </p>
        </div>
      </div>

      <fieldset className="mt-4 border-t border-line pt-4">
        <legend className="sr-only">Apply a drug action</legend>
        <p className="text-sm text-muted">Apply a drug action:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(Object.keys(DRUGS) as DrugId[]).map((id) => (
            <label
              key={id}
              className={`cursor-pointer rounded-full border px-3 py-1 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                drug === id ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"
              }`}
            >
              <input type="radio" name="synapse-drug" value={id} checked={drug === id} onChange={() => choose(id)} className="sr-only" />
              {DRUGS[id].label}
            </label>
          ))}
        </div>
        <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <p className="font-semibold">{d.term}</p>
            {d.examples && <p className="mt-1 text-muted">Examples from the lesson: {d.examples}</p>}
          </div>
          <div>
            <p>
              <span className="text-muted">At the synapse: </span>
              {d.synapse}
            </p>
            <p className="mt-1">
              <span className="text-muted">Downstream: </span>
              {d.downstream}
            </p>
            {d.note && <p className="mt-1 text-xs text-muted">{d.note}</p>}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          This shows a single dose. With repeated use the brain adapts, for example by reducing receptors, so the same dose does less
          (tolerance), and stopping can produce effects opposite to the drug (withdrawal).
        </p>
      </fieldset>
    </Frame>
  );
}
