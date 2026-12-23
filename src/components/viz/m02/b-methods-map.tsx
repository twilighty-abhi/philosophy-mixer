"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Kind = "record" | "change";
type Method = {
  id: string;
  short: string;
  name: string;
  kind: Kind;
  invasive: boolean;
  box: [number, number, number, number]; // x0, x1, y0, y1 in grid units
  what: string;
  good: string;
  limits: string;
};

// Positions are qualitative: they place the methods relative to each other, not at measured values.
const METHODS: Method[] = [
  { id: "single", short: "Single neurons", name: "Single-neuron recording", kind: "record", invasive: true, box: [0.1, 1.0, 0.1, 0.9], what: "Fine electrodes record the spikes of individual neurons.", good: "Superb detail in space and time.", limits: "Samples a tiny sliver of neurons. In humans, only in rare patients with clinical implants." },
  { id: "opto", short: "Optogenetics", name: "Optogenetics", kind: "change", invasive: true, box: [1.1, 2.0, 0.1, 0.9], what: "Chosen cell types are made sensitive to light, then switched on or off with flashes.", good: "Sharp causal tests of specific cell types, with millisecond timing.", limits: "Needs animal models; findings may not carry over to humans." },
  { id: "meg", short: "MEG", name: "Magnetoencephalography (MEG)", kind: "record", invasive: false, box: [2.6, 3.7, 0.1, 0.9], what: "Sensors in a shielded room pick up the tiny magnetic fields made by brain currents.", good: "Millisecond timing, and better localisation than EEG for some sources.", limits: "Expensive and less widely available. Records; does not show cause." },
  { id: "eeg", short: "EEG", name: "Electroencephalography (EEG)", kind: "record", invasive: false, box: [3.75, 4.9, 0.1, 0.9], what: "Scalp electrodes record tiny voltages from the summed activity of many neurons.", good: "Millisecond timing. Cheap, safe and portable.", limits: "Weak at locating where signals come from. Records; does not show cause." },
  { id: "fmri", short: "fMRI", name: "Functional MRI (fMRI)", kind: "record", invasive: false, box: [2.0, 2.95, 1.1, 1.9], what: "A strong magnet tracks changes in blood oxygen that follow neural activity.", good: "Maps the whole brain, including deep areas, at a scale of millimetres.", limits: "Slow (the blood response peaks seconds after the activity) and indirect. Records; does not show cause." },
  { id: "dcs", short: "Surgery mapping", name: "Direct cortical stimulation", kind: "change", invasive: true, box: [3.05, 3.95, 1.1, 1.9], what: "During awake brain surgery, surgeons stimulate the cortex to find language and movement areas.", good: "Direct causal evidence in the human cortex.", limits: "Only possible in patients who need surgery." },
  { id: "tms", short: "TMS", name: "Transcranial magnetic stimulation (TMS)", kind: "change", invasive: false, box: [4.05, 4.9, 1.1, 2.9], what: "A magnetic pulse from a coil on the scalp induces small currents in the cortex below. Repeated pulses can change excitability for a period.", good: "A temporary, reversible 'virtual lesion' in healthy people.", limits: "Mostly reaches the cortical surface, spatially blunt, and hard to fake convincingly for a sham condition." },
  { id: "dbs", short: "DBS", name: "Deep brain stimulation (DBS)", kind: "change", invasive: true, box: [2.0, 2.95, 2.1, 2.9], what: "Surgically implanted electrodes deliver continuous pulses to deep structures.", good: "Treats conditions such as Parkinson's disease and allows rare direct tests of deep structures.", limits: "Requires surgery; only in patients, with strict ethical limits." },
  { id: "lesion", short: "Human lesions", name: "Human lesion studies", kind: "change", invasive: true, box: [3.05, 4.9, 3.1, 3.9], what: "Patients with damage from stroke, tumour, surgery or injury are tested.", good: "Tests whether a region is necessary for a function.", limits: "Damage is uncontrolled and often large, follows blood vessel territories, and the brain reorganises afterwards." },
];

const XL = ["one cell", "groups of cells", "millimetres", "centimetres", "large regions"];
const YL = ["milliseconds", "seconds", "minutes to hours", "permanent"];

const QUESTIONS: { q: string; ok: string[]; why: string }[] = [
  { q: "In healthy volunteers, is a particular patch of cortex needed for a task?", ok: ["tms"], why: "TMS can briefly disrupt a patch of cortex in healthy people and see whether the task suffers." },
  { q: "How many milliseconds after an odd word appears does the brain's response change?", ok: ["eeg", "meg"], why: "EEG and MEG both track changes at the millisecond scale." },
  { q: "Which millimetre-scale areas, anywhere in the brain, respond more to faces than to houses?", ok: ["fmri"], why: "fMRI maps the whole brain, including deep areas, at a scale of millimetres." },
  { q: "In mice, does one specific type of cell drive a behaviour?", ok: ["opto"], why: "Optogenetics switches chosen cell types on or off, giving a sharp causal test in animals." },
  { q: "Does a single cell in a patient's medial temporal lobe respond to one particular person?", ok: ["single"], why: "Only single-neuron recording can see individual cells, and in humans only in patients with clinical implants." },
  { q: "Which areas must a surgeon avoid to protect a patient's speech?", ok: ["dcs"], why: "Direct stimulation during awake surgery finds language and movement areas to avoid." },
];

const W = 640;
const H = 300;
const PAD = { l: 100, r: 10, t: 10, b: 44 };

export function MethodsMap({ highlight }: { highlight?: string[] }) {
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const [sel, setSel] = useState<string>(highlight?.[0] ?? "fmri");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const gx = (u: number) => PAD.l + (u / 5) * (W - PAD.l - PAD.r);
  const gy = (u: number) => PAD.t + (u / 4) * (H - PAD.t - PAD.b);
  const m = METHODS.find((k) => k.id === sel)!;
  const q = QUESTIONS[qi];
  const hl = new Set(highlight ?? []);

  return (
    <Frame
      title="Brain methods compared: scale in space and time"
      caption="Positions are rough and qualitative: they compare the methods with each other and are not measurements. For methods that change the brain, the time axis shows how long the effect lasts. Blue records activity, orange changes the brain; a dashed border means surgery or an implant is needed."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={filter === "all"} onClick={() => setFilter("all")}>All methods</Pill>
        <Pill active={filter === "record"} onClick={() => setFilter("record")}>Records activity</Pill>
        <Pill active={filter === "change"} onClick={() => setFilter("change")}>Changes the brain</Pill>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Chart of brain methods by spatial scale and time scale. Selected: ${m.name}.`}>
        {XL.map((l, i) => (
          <g key={l}>
            <line x1={gx(i)} x2={gx(i)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={gx(i + 0.5)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>{l}</text>
          </g>
        ))}
        {YL.map((l, i) => (
          <g key={l}>
            <line x1={PAD.l} x2={W - PAD.r} y1={gy(i)} y2={gy(i)} stroke={C.grid} />
            <text x={PAD.l - 8} y={gy(i + 0.5) + 4} textAnchor="end" fontSize="11" fill={C.soft}>{l}</text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>size of the area measured or affected →</text>
        {METHODS.map((k) => {
          const shown = filter === "all" || filter === k.kind;
          const strong = hl.size === 0 || hl.has(k.id);
          const colour = k.kind === "record" ? C.a : C.b;
          const [x0, x1, y0, y1] = k.box;
          const active = sel === k.id;
          return (
            <g
              key={k.id}
              role="button"
              tabIndex={shown ? 0 : -1}
              aria-label={k.name}
              aria-pressed={active}
              onClick={() => shown && setSel(k.id)}
              onKeyDown={(e) => {
                if (shown && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setSel(k.id);
                }
              }}
              style={{ cursor: shown ? "pointer" : "default", opacity: shown ? (strong ? 1 : 0.35) : 0.08 }}
            >
              <rect
                x={gx(x0)}
                y={gy(y0)}
                width={gx(x1) - gx(x0)}
                height={gy(y1) - gy(y0)}
                rx="8"
                fill={colour}
                fillOpacity={active ? 0.45 : 0.2}
                stroke={colour}
                strokeWidth={active ? 2.5 : 1.2}
                strokeDasharray={k.invasive ? "5 3" : undefined}
              />
              <text x={(gx(x0) + gx(x1)) / 2} y={(gy(y0) + gy(y1)) / 2 + 4} textAnchor="middle" fontSize="11" fontWeight={active ? 700 : 500} fill="currentColor">
                {k.short}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-semibold">
          {m.name} <span className="font-normal text-muted">· {m.kind === "record" ? "records activity" : "changes the brain"} · {m.invasive ? "needs surgery or an implant" : "from outside the head"}</span>
        </p>
        <p className="mt-1">{m.what}</p>
        <p className="mt-1"><span className="text-muted">Good at:</span> {m.good}</p>
        <p className="mt-1"><span className="text-muted">Limits:</span> {m.limits}</p>
      </div>

      <div className="mt-4 text-sm">
        <p className="font-semibold">Pick the tool ({qi + 1} of {QUESTIONS.length})</p>
        <p className="mt-1">{q.q}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {METHODS.map((k) => (
            <Pill key={k.id} active={picked === k.id} onClick={() => setPicked(k.id)}>
              {k.short}
            </Pill>
          ))}
        </div>
        {picked && (
          <p className="mt-2">
            <strong style={{ color: q.ok.includes(picked) ? C.good : C.bad }}>{q.ok.includes(picked) ? "Good choice." : "Not the best fit."}</strong> {q.why}
          </p>
        )}
        <button
          type="button"
          className="mt-2 text-accent underline underline-offset-2"
          onClick={() => {
            setQi((qi + 1) % QUESTIONS.length);
            setPicked(null);
          }}
        >
          Next question
        </button>
      </div>
    </Frame>
  );
}
