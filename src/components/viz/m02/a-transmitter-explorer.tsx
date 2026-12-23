"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Cls = "Amino acid" | "Monoamine" | "Acetylcholine" | "Neuropeptide";

type Tx = {
  id: string;
  name: string;
  cls: Cls;
  effect: "excites" | "inhibits" | "depends on the receptor";
  roles: string[];
  where?: string;
  receptors?: string;
  drugs?: string;
  clinical: string;
  slogan?: { says: string; better: string };
  modulator?: boolean;
};

const TX: Tx[] = [
  {
    id: "glu",
    name: "Glutamate",
    cls: "Amino acid",
    effect: "excites",
    roles: ["The main excitatory transmitter in the brain", "Carries most fast excitation", "Involved in many learning-related changes at synapses"],
    receptors: "AMPA and NMDA receptor types",
    clinical: "Too much glutamate activity can damage cells (excitotoxicity), which matters in stroke.",
  },
  {
    id: "gaba",
    name: "GABA",
    cls: "Amino acid",
    effect: "inhibits",
    roles: ["The main inhibitory transmitter in the adult brain"],
    receptors: "GABA-A receptors, among others",
    drugs: "Benzodiazepines and alcohol enhance GABA-A receptor activity, which helps explain their calming and sedating effects.",
    clinical: "Too little inhibition contributes to seizures.",
  },
  {
    id: "ach",
    name: "Acetylcholine",
    cls: "Acetylcholine",
    effect: "depends on the receptor",
    roles: ["Drives skeletal muscle at the nerve-muscle junction", "Slows the heart (Loewi's experiment)", "Acts in the brain's attention and memory systems"],
    drugs: "Curare and botulinum toxin block its action at muscle.",
    clinical: "Loss of acetylcholine-releasing neurons features in Alzheimer's disease; some drugs boost acetylcholine, with modest effect.",
    modulator: true,
  },
  {
    id: "da",
    name: "Dopamine",
    cls: "Monoamine",
    effect: "depends on the receptor",
    roles: ["Movement: a pathway from the substantia nigra to the striatum", "Reward learning and motivation: pathways from the midbrain to the ventral striatum and prefrontal cortex", "Hormone control"],
    clinical: "Loss of the substantia nigra pathway causes Parkinson's disease.",
    slogan: { says: "The pleasure chemical", better: "More closely tied to motivation, learning and movement. Rats with almost all of their dopamine removed in key areas still showed normal 'liking' reactions to sweet tastes." },
    modulator: true,
  },
  {
    id: "5ht",
    name: "Serotonin (5-HT)",
    cls: "Monoamine",
    effect: "depends on the receptor",
    roles: ["Acts widely: mood, sleep, appetite and more", "Works through many receptor subtypes with different actions"],
    where: "About 90 percent of the body's serotonin is made in the gut, where it affects digestion.",
    clinical: "Drugs that act on serotonin are used for depression, but the simple 'low serotonin' story is not supported (next lesson).",
    slogan: { says: "The happiness chemical", better: "Its roles are many and depend on the receptor subtype. The simple version, low serotonin causes depression, is not supported by the best reviews." },
    modulator: true,
  },
  {
    id: "na",
    name: "Noradrenaline",
    cls: "Monoamine",
    effect: "depends on the receptor",
    roles: ["Increases arousal and alertness", "Supports attention and the stress response"],
    where: "Released from the locus coeruleus, a small cluster of cells in the brainstem.",
    clinical: "Part of the body's stress response, covered later in the course.",
    modulator: true,
  },
  {
    id: "endo",
    name: "Endorphins",
    cls: "Neuropeptide",
    effect: "depends on the receptor",
    roles: ["Opioid peptides that reduce pain"],
    drugs: "Mimicked by morphine and heroin.",
    clinical: "The body's own versions of the opioid drugs.",
  },
  {
    id: "oxt",
    name: "Oxytocin and vasopressin",
    cls: "Neuropeptide",
    effect: "depends on the receptor",
    roles: ["Roles in birth, bonding and water balance"],
    clinical: "Oxytocin acts in birth; vasopressin in water balance.",
    slogan: { says: "The love hormone, or the trust chemical", better: "The simplest finding, that a nasal spray of oxytocin raises trust, has not replicated well, and large genetic studies found no consistent link." },
  },
];

const CLASSES: (Cls | "All")[] = ["All", "Amino acid", "Monoamine", "Acetylcholine", "Neuropeptide"];
const EFFECT_COLOUR = { excites: C.good, inhibits: C.bad, "depends on the receptor": C.b };

export function TransmitterExplorer() {
  const [cls, setCls] = useState<Cls | "All">("All");
  const [id, setId] = useState("glu");
  const list = TX.filter((t) => cls === "All" || t.cls === cls);
  const tx = TX.find((t) => t.id === id) ?? list[0];

  return (
    <Frame
      title="Neurotransmitter explorer"
      caption="Eight of the more than 100 known transmitters. Roles are simplified: each transmitter acts in many places, and its effect depends on the receptor it meets."
    >
      <div className="flex flex-wrap gap-2">
        {CLASSES.map((c) => (
          <Pill
            key={c}
            active={cls === c}
            onClick={() => {
              setCls(c);
              const first = TX.find((t) => c === "All" || t.cls === c);
              if (first && !(c === "All" || tx.cls === c)) setId(first.id);
            }}
          >
            {c === "Acetylcholine" ? "Acetylcholine (own class)" : c === "All" ? "All classes" : `${c}s`}
          </Pill>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-[12rem_1fr]">
        <div className="flex flex-col gap-1" role="list" aria-label="Transmitters">
          {list.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === tx.id}
              onClick={() => setId(t.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm ${t.id === tx.id ? "border-foreground" : "border-line hover:border-foreground/40"}`}
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true">
                <circle cx="6" cy="6" r="5" fill={EFFECT_COLOUR[t.effect]} />
              </svg>
              {t.name}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-line p-4 text-sm" aria-live="polite">
          <p className="text-base font-semibold">{tx.name}</p>
          <p className="mt-1 text-muted">
            {tx.cls === "Acetylcholine" ? "A class of its own" : tx.cls}
            {tx.modulator ? " · often acts as a neuromodulator" : ""}
          </p>
          <p className="mt-2">
            <span className="font-medium" style={{ color: EFFECT_COLOUR[tx.effect] }}>
              {tx.effect === "depends on the receptor" ? "Excites or inhibits, depending on the receptor" : tx.effect === "excites" ? "Mainly excites" : "Mainly inhibits"}
            </span>
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {tx.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {tx.where && <p className="mt-2">{tx.where}</p>}
          {tx.receptors && (
            <p className="mt-2">
              <span className="text-muted">Receptors: </span>
              {tx.receptors}
            </p>
          )}
          {tx.drugs && (
            <p className="mt-2">
              <span className="text-muted">Drugs and toxins: </span>
              {tx.drugs}
            </p>
          )}
          <p className="mt-2">
            <span className="text-muted">Clinical link: </span>
            {tx.clinical}
          </p>
          {tx.slogan && (
            <div className="mt-3 rounded-md border border-line p-3">
              <p>
                <span className="text-muted">Headline: </span>&ldquo;{tx.slogan.says}&rdquo;
              </p>
              <p className="mt-1">
                <span className="text-muted">Evidence: </span>
                {tx.slogan.better}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
        {Object.entries(EFFECT_COLOUR).map(([k, c]) => (
          <span key={k} className="flex items-center gap-1">
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill={c} />
            </svg>
            {k === "depends on the receptor" ? "excites or inhibits, by receptor" : `mainly ${k}`}
          </span>
        ))}
      </div>
    </Frame>
  );
}
