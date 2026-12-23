"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Tradition = {
  key: string;
  name: string;
  who: string;
  self: string;
  trouble: string;
  path: string;
  statement: string;
};

// Content drawn from the research briefs for lessons w7-l1 and w7-l3. Each row is a broad
// summary of one strand; every tradition named here contains internal disagreement.
const T: Tradition[] = [
  {
    key: "buddhist",
    name: "Buddhism",
    who: "The Buddha, Pali canon (c. 5th century BCE)",
    self: "No permanent, unified, independent self. A person is five changing aggregates; persons exist only in the conventional sense.",
    trouble: "Craving, and clinging to a self, produce dukkha.",
    path: "The eightfold path: ethics, mental training and insight.",
    statement: "Look closely and none of the parts you call \"me\" is a lasting self. Clinging to one is what causes suffering.",
  },
  {
    key: "samkhya",
    name: "Samkhya and Yoga",
    who: "Samkhya school; Yoga Sutras attributed to Patanjali",
    self: "Purusha: pure witnessing consciousness, distinct from prakriti, which is nature, including body, thought and emotion.",
    trouble: "Confusing the witness with body, thought and emotion.",
    path: "Stilling the fluctuations of the mind through eight limbs, including ethics, posture, breath control and concentration.",
    statement: "Your thoughts and emotions belong to nature. The true self is the pure consciousness that witnesses them.",
  },
  {
    key: "advaita",
    name: "Advaita Vedanta",
    who: "Shankara (8th century CE)",
    self: "Atman, the self, is identical with Brahman, ultimate reality. There is one self, not many.",
    trouble: "Ignorance produces the sense of being a separate self.",
    path: "Seeing through the sense of a separate self.",
    statement: "The self is real, but it is not separate: your innermost self and ultimate reality are one and the same.",
  },
  {
    key: "confucian",
    name: "Confucian thought",
    who: "Confucius (551-479 BCE); Mencius (4th century BCE); Xunzi (c. 3rd century BCE)",
    self: "Relational: you are a child, parent, friend, subject. A self is something built up through practice.",
    trouble: "Mencius: good sprouts left uncultivated. Xunzi: crude, self-seeking nature left unshaped.",
    path: "Ren (humaneness), li (ritual propriety), learning, and following good models.",
    statement: "You are your roles and relationships, and who you become depends on cultivating character through practice.",
  },
  {
    key: "daoist",
    name: "Daoism (Zhuangzi)",
    who: "The Zhuangzi (Zhuangzi flourished late 4th century BCE; a composite text)",
    self: "Not as fixed as we assume: the butterfly dream asks whether you can be sure who is dreaming whom.",
    trouble: "Straining against the situation: the opposite of the wu-wei ideal.",
    path: "Wu-wei: effortless, unforced action, like Cook Ding carving an ox.",
    statement: "Stop straining. Act the way a master craftsman moves, in tune with the situation, and ask whether the self is as fixed as you assume.",
  },
  {
    key: "hume",
    name: "Hume (for comparison)",
    who: "David Hume, A Treatise of Human Nature (1739)",
    self: "A bundle of perceptions, and nothing more.",
    trouble: "Not framed as a problem to be cured: a claim about what introspection shows.",
    path: "No path of practice: the claim is about knowledge.",
    statement: "When I look inward I find only particular perceptions, never a self apart from them.",
  },
];

// Shuffled order for the matching game, fixed so it is the same on every visit.
const ORDER = [2, 5, 0, 3, 1, 4];

export function SelfTraditions() {
  const [mode, setMode] = useState<"match" | "table">("match");
  const [round, setRound] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [focus, setFocus] = useState<"self" | "trouble" | "path">("self");

  const target = T[ORDER[round] ?? 0];
  const done = round >= ORDER.length;
  const W = 640;
  const rowH = 30;

  return (
    <Frame
      title="What is the self? Six answers compared"
      caption="Broad summaries of one strand of each tradition, in the terms used in this course. Each tradition contains schools that disagree with each other, so treat every row as a starting point, not the final word."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "match"} onClick={() => setMode("match")}>
          Match the statement
        </Pill>
        <Pill active={mode === "table"} onClick={() => setMode("table")}>
          Compare side by side
        </Pill>
      </div>

      {mode === "match" && !done && (
        <div className="mt-4">
          <p className="text-sm text-muted">
            Statement {round + 1} of {ORDER.length}. Which tradition says this?
          </p>
          <blockquote className="mt-2 rounded-lg border border-line p-3 text-base italic">{target.statement}</blockquote>
          <div className="mt-3 flex flex-wrap gap-2">
            {T.map((t) => {
              const right = guess !== null && t.key === target.key;
              const wrong = guess === t.key && t.key !== target.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  disabled={guess !== null}
                  onClick={() => {
                    setGuess(t.key);
                    if (t.key === target.key) setScore((s) => s + 1);
                  }}
                  className="rounded-md border px-3 py-1 text-sm"
                  style={{ borderColor: right ? C.good : wrong ? C.bad : undefined, color: right ? C.good : wrong ? C.bad : undefined }}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
          {guess !== null && (
            <div className="mt-3 text-sm" aria-live="polite">
              <p>
                <strong>{guess === target.key ? "Right." : `Not quite: this is ${target.name}.`}</strong> {target.who}. {target.self}
              </p>
              <button type="button" className="mt-2 rounded-md border border-line px-3 py-1" onClick={() => { setRound((r) => r + 1); setGuess(null); }}>
                {round + 1 < ORDER.length ? "Next statement" : "See your result"}
              </button>
            </div>
          )}
        </div>
      )}

      {mode === "match" && done && (
        <div className="mt-4 text-sm" aria-live="polite">
          <p>
            You matched <strong>{score} of {ORDER.length}</strong>. A pair worth separating carefully is Buddhism and Advaita. Both say ordinary selfhood is something to see through, but they disagree about whether a true self lies beyond it.
          </p>
          <div className="mt-2 flex gap-3">
            <button type="button" className="rounded-md border border-line px-3 py-1" onClick={() => setMode("table")}>
              Compare side by side
            </button>
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => { setRound(0); setScore(0); setGuess(null); }}>
              Try again
            </button>
          </div>
        </div>
      )}

      {mode === "table" && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="text-muted">Compare on:</span>
            <Pill active={focus === "self"} onClick={() => setFocus("self")}>
              What the self is
            </Pill>
            <Pill active={focus === "trouble"} onClick={() => setFocus("trouble")}>
              What goes wrong
            </Pill>
            <Pill active={focus === "path"} onClick={() => setFocus("path")}>
              What to do about it
            </Pill>
          </div>
          <svg viewBox={`0 0 ${W} ${40 + rowH * 3}`} className="mt-3 w-full" role="img" aria-label="Where each tradition places the self: Buddhism, no permanent self; Hume, a bundle of perceptions; Samkhya and Yoga, a witnessing consciousness distinct from nature; Advaita, one self identical with ultimate reality; Confucian thought, a relational self built through practice; Zhuangzi, a self less fixed than we assume.">
            <line x1={20} x2={W - 20} y1={30} y2={30} stroke={C.grid} strokeWidth="4" strokeLinecap="round" />
            <text x={20} y={16} fontSize="11" fill={C.soft}>
              No lasting self beyond experiences
            </text>
            <text x={W - 20} y={16} textAnchor="end" fontSize="11" fill={C.soft}>
              A true self beyond ordinary experience
            </text>
            {[
              { x: 70, label: "Buddhism", c: C.a },
              { x: 200, label: "Hume", c: C.soft },
              { x: 460, label: "Samkhya-Yoga", c: C.b },
              { x: 580, label: "Advaita", c: C.b },
            ].map((p, i) => (
              <g key={p.label}>
                <circle cx={p.x} cy={30} r="7" fill={p.c} />
                <text x={p.x} y={52 + (i % 2) * 14} textAnchor="middle" fontSize="12" fill="currentColor">
                  {p.label}
                </text>
              </g>
            ))}
            <text x={20} y={40 + rowH * 3 - 8} fontSize="11.5" fill={C.soft}>
              Confucian and Daoist thought ask a different question: how a self is shaped and how it acts, not what it is made of.
            </text>
          </svg>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-2 pr-3">Tradition</th>
                  <th className="py-2">{focus === "self" ? "What the self is" : focus === "trouble" ? "What goes wrong" : "What to do about it"}</th>
                </tr>
              </thead>
              <tbody>
                {T.map((t) => (
                  <tr key={t.key} className="border-b border-line align-top">
                    <td className="py-2 pr-3">
                      <strong>{t.name}</strong>
                      <div className="text-xs text-muted">{t.who}</div>
                    </td>
                    <td className="py-2">{t[focus]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Frame>
  );
}
