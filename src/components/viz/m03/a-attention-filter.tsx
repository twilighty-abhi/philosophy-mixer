"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Model = "early" | "atten" | "late";

const ATTENDED = ["The", "boat", "left", "the", "harbour", "before", "the", "storm", "reached", "the", "coast"];
const IGNORED_BASE = ["seven", "carpet", "window", "@name", "orange", "pencil", "fire", "garden", "river", "table", "cloud"];

const MODELS: Record<Model, { label: string; rule: string; who: string }> = {
  early: {
    label: "Early filter",
    who: "Broadbent",
    rule: "The filter lets through one ear only, chosen by physical features. Ignored words never reach meaning.",
  },
  atten: {
    label: "Attenuator",
    who: "Treisman",
    rule: "The ignored ear is turned down, not off. Words with a low threshold (your name, \"fire\") can still break through.",
  },
  late: {
    label: "Late selection",
    who: "Deutsch and Deutsch",
    rule: "Every word is processed for meaning. Selection happens later, when deciding what to respond to and remember.",
  },
};

const W = 640;
const H = 380;

type Chip = { text: string; colour: string; bold?: boolean; faint?: boolean };

// Lays chips out left to right inside a box, wrapping onto new lines.
function flow(chips: Chip[], x0: number, y0: number, width: number) {
  const out: (Chip & { x: number; y: number; w: number })[] = [];
  let x = x0;
  let y = y0;
  for (const c of chips) {
    const w = c.text.length * 7.2 + 14;
    if (x + w > x0 + width) {
      x = x0;
      y += 24;
    }
    out.push({ ...c, x, y, w });
    x += w + 6;
  }
  return out;
}

export function AttentionFilterModels() {
  const [model, setModel] = useState<Model>("early");
  const [name, setName] = useState("Alex");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const N = ATTENDED.length;
  const running = playing && step < N;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), 750);
    return () => window.clearTimeout(id);
  }, [running, step]);

  const shownName = name.trim() || "your name";
  const ignored = IGNORED_BASE.map((w) => (w === "@name" ? shownName : w));
  const isSpecial = (i: number) => IGNORED_BASE[i] === "@name" || IGNORED_BASE[i] === "fire";

  const heard = ATTENDED.slice(0, step);
  const heardIgnored = ignored.slice(0, step);

  const meaning: Chip[] = [];
  heard.forEach((w, i) => {
    meaning.push({ text: w, colour: C.a });
    if (model === "atten" && isSpecial(i)) meaning.push({ text: heardIgnored[i], colour: C.b, bold: true });
    if (model === "late") meaning.push({ text: heardIgnored[i], colour: C.b, faint: true });
  });
  const kept: Chip[] = heard.map((w) => ({ text: w, colour: C.a }));
  if (model === "atten") heardIgnored.forEach((w, i) => isSpecial(i) && kept.push({ text: w, colour: C.b, bold: true }));

  const earA = flow(ATTENDED.map((w, i) => ({ text: w, colour: C.a, faint: i >= step })), 150, 30, 480);
  const earB = flow(ignored.map((w, i) => ({ text: w, colour: C.b, faint: i >= step, bold: isSpecial(i) && model === "atten" })), 150, 92, 480);
  const meaningChips = flow(meaning, 30, 222, 580);
  const keptChips = flow(kept, 30, 322, 580);

  const brokeThrough = model === "atten" ? heardIgnored.filter((_, i) => isSpecial(i)) : [];
  const summary =
    model === "early"
      ? "No ignored words reached meaning."
      : model === "atten"
        ? `Ignored words that broke through to meaning: ${brokeThrough.join(", ") || "none yet"}.`
        : "All ignored words reached meaning, but only the attended message is kept.";

  const renderChip = (c: Chip & { x: number; y: number; w: number }, k: string) => (
    <g key={k} opacity={c.faint ? 0.35 : 1}>
      <rect x={c.x} y={c.y - 14} width={c.w} height={20} rx={10} fill="none" stroke={c.colour} strokeWidth={c.bold ? 2.5 : 1.2} />
      <text x={c.x + c.w / 2} y={c.y} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={c.bold ? 700 : 400}>
        {c.text}
      </text>
    </g>
  );

  return (
    <Frame
      title="Try it: three ideas about where the filter sits"
      caption="A teaching diagram of three theories, not data. Pick a theory, type your name, and press Play. Watch which words from the ignored ear reach the meaning stage."
    >
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(MODELS) as Model[]).map((m) => (
          <Pill key={m} active={model === m} onClick={() => setModel(m)}>
            {MODELS[m].label} ({MODELS[m].who})
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          <span className="text-muted">Your name</span>
          <input
            value={name}
            maxLength={14}
            onChange={(e) => setName(e.target.value)}
            className="w-32 rounded border border-line bg-transparent px-2 py-1"
          />
        </label>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40"
          onClick={() => {
            if (running) {
              setPlaying(false);
              return;
            }
            if (step >= N) setStep(0);
            setPlaying(true);
          }}
        >
          {running ? "Pause" : step >= N ? "Play again" : "Play"}
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => { setPlaying(false); setStep(N); }}>
          Show all
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => { setPlaying(false); setStep(0); }}>
          Reset
        </button>
      </div>
      <p className="mt-3 text-sm">{MODELS[model].rule}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`${MODELS[model].label} model, ${step} of ${N} word pairs heard. ${summary}`}>
        <text x={20} y={34} fontSize="12" fill={C.soft}>Left ear</text>
        <text x={20} y={50} fontSize="12" fill={C.soft}>(shadowed)</text>
        {earA.map((c, i) => renderChip(c, `a${i}`))}
        <text x={20} y={96} fontSize="12" fill={C.soft}>Right ear</text>
        <text x={20} y={112} fontSize="12" fill={C.soft}>(ignored)</text>
        {earB.map((c, i) => renderChip(c, `b${i}`))}

        <rect x={20} y={150} width={600} height={34} rx={6} fill="none" stroke={C.grid} strokeWidth={2} />
        <text x={320} y={166} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={600}>
          {model === "early" ? "Filter: left ear passes, right ear blocked" : model === "atten" ? "Attenuator: right ear turned down" : "No early filter: both ears pass"}
        </text>
        <text x={320} y={180} textAnchor="middle" fontSize="11" fill={C.soft}>
          Physical features of the ignored voice (male or female, a tone) get through in every model.
        </text>

        <text x={20} y={204} fontSize="12" fill={C.soft}>Reached meaning</text>
        <line x1={20} x2={620} y1={290} y2={290} stroke={C.grid} />
        {meaningChips.map((c, i) => renderChip(c, `m${i}`))}
        <text x={20} y={304} fontSize="12" fill={C.soft}>Kept for response and memory</text>
        {keptChips.map((c, i) => renderChip(c, `k${i}`))}
      </svg>
      <p className="mt-1 text-sm">{summary}</p>
    </Frame>
  );
}
