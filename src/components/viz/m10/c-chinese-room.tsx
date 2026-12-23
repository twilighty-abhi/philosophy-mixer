"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Made-up symbols, each drawn from a few strokes in a 20 x 20 box. They are not Chinese
// characters, so that the learner, like Searle in the room, has no way to read them.
const GLYPHS: Record<string, [number, number, number, number][]> = {
  a: [[3, 4, 17, 4], [10, 4, 10, 17], [4, 17, 16, 12]],
  b: [[4, 3, 4, 17], [4, 10, 16, 10], [16, 3, 16, 17], [8, 15, 13, 15]],
  c: [[3, 16, 10, 3], [10, 3, 17, 16], [6, 11, 14, 11]],
  d: [[4, 4, 16, 16], [16, 4, 4, 16], [10, 2, 10, 18]],
  e: [[3, 6, 17, 6], [3, 14, 17, 14], [7, 2, 7, 18], [13, 6, 13, 14]],
  f: [[10, 2, 3, 10], [3, 10, 10, 18], [10, 18, 17, 10], [10, 6, 10, 14]],
};

function Glyph({ id, size = 28, stroke = "currentColor" }: { id: string; size?: number; stroke?: string }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      {GLYPHS[id].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

// The "meanings" are invented for this exercise and shown only at the end, as the
// people outside the room would read the exchange.
const ROUNDS = [
  { input: ["a", "b"], output: ["c", "d"], q: "Hello, how are you today?", r: "Very well, thank you. And you?" },
  { input: ["e", "a"], output: ["f"], q: "Do you like tea?", r: "Yes, very much." },
  { input: ["b", "f", "c"], output: ["d", "e"], q: "What did you dream about last night?", r: "I dreamed I was flying over mountains." },
];

const RW = 520;
const RH = 170;

function Seq({ ids, size }: { ids: string[]; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-line px-1 py-0.5 align-middle">
      {ids.map((g, i) => (
        <Glyph key={i} id={g} size={size} />
      ))}
    </span>
  );
}

export function ChineseRoomWalkthrough() {
  const [round, setRound] = useState(0);
  const [built, setBuilt] = useState<string[]>([]);
  const [sent, setSent] = useState<boolean[]>([false, false, false]);
  const [wrong, setWrong] = useState(false);
  const [understand, setUnderstand] = useState<boolean | null>(null);
  const [systems, setSystems] = useState(false);
  const done = sent.every(Boolean);
  const r = ROUNDS[Math.min(round, ROUNDS.length - 1)];

  function send() {
    if (built.join("") === r.output.join("")) {
      setSent((s) => s.map((v, i) => (i === round ? true : v)));
      setBuilt([]);
      setWrong(false);
      if (round < ROUNDS.length - 1) setRound(round + 1);
    } else {
      setWrong(true);
    }
  }

  return (
    <Frame
      title="Step inside: the Chinese room"
      caption="A simplified version of Searle's 1980 thought experiment. The symbols and their meanings are made up for this exercise; in Searle's version the symbols are Chinese and the rulebook is vast."
    >
      <svg
        viewBox={`0 0 ${RW} ${RH}`}
        className="w-full"
        role="img"
        aria-label={
          systems
            ? "The systems view: the whole room, including the person, the rulebook and the slips of paper, is highlighted as one system."
            : `The room: a person with a rulebook, an input slot on the left and an output slot on the right. ${sent.filter(Boolean).length} of 3 replies sent.`
        }
      >
        <rect
          x={110}
          y={14}
          width={300}
          height={142}
          rx={8}
          fill={systems ? C.a : "none"}
          fillOpacity={systems ? 0.12 : 0}
          stroke={systems ? C.a : "currentColor"}
          strokeOpacity={systems ? 1 : 0.6}
          strokeWidth={systems ? 3 : 2}
        />
        <text x={260} y={32} textAnchor="middle" fontSize="12" fill={systems ? C.a : C.soft} fontWeight={systems ? 700 : 400}>
          {systems ? "The whole system: person + rulebook + paper" : "The room"}
        </text>
        <rect x={100} y={70} width={20} height={30} fill="none" stroke={C.soft} />
        <rect x={400} y={70} width={20} height={30} fill="none" stroke={C.soft} />
        <text x={50} y={90} textAnchor="middle" fontSize="11" fill={C.soft}>
          slips in
        </text>
        <text x={470} y={90} textAnchor="middle" fontSize="11" fill={C.soft}>
          slips out
        </text>
        <line x1={20} x2={96} y1={85} y2={85} stroke={C.soft} markerEnd="url(#cr-arrow)" />
        <line x1={424} x2={500} y1={85} y2={85} stroke={C.soft} markerEnd="url(#cr-arrow)" />
        <defs>
          <marker id="cr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        <circle cx={220} cy={74} r={12} fill="none" stroke={systems ? C.soft : C.b} strokeWidth="2.5" />
        <line x1={220} x2={220} y1={86} y2={124} stroke={systems ? C.soft : C.b} strokeWidth="2.5" />
        <line x1={204} x2={250} y1={100} y2={110} stroke={systems ? C.soft : C.b} strokeWidth="2.5" />
        <line x1={220} x2={208} y1={124} y2={148} stroke={systems ? C.soft : C.b} strokeWidth="2.5" />
        <line x1={220} x2={232} y1={124} y2={148} stroke={systems ? C.soft : C.b} strokeWidth="2.5" />
        <text x={220} y={56} textAnchor="middle" fontSize="11" fill="currentColor">
          you
        </text>
        <rect x={262} y={96} width={70} height={46} rx={3} fill="none" stroke="currentColor" strokeOpacity="0.6" />
        <line x1={297} x2={297} y1={96} y2={142} stroke={C.grid} />
        <text x={297} y={156} textAnchor="middle" fontSize="11" fill="currentColor">
          rulebook (in English)
        </text>
      </svg>

      {!done && (
        <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-md border border-line p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Slip {round + 1} of 3 comes in</p>
            <div className="mt-2">
              <Seq ids={r.input} size={34} />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Your rulebook says</p>
            <ul className="mt-1 space-y-1">
              {ROUNDS.map((x, i) => (
                <li key={i}>
                  If you receive <Seq ids={x.input} size={18} />, send out <Seq ids={x.output} size={18} />.
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-line p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Build your reply</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {Object.keys(GLYPHS).map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-label={`Add symbol ${g.toUpperCase()}`}
                  className="rounded border border-line p-1 hover:border-foreground/40"
                  onClick={() => {
                    setBuilt((b) => (b.length < 4 ? [...b, g] : b));
                    setWrong(false);
                  }}
                >
                  <Glyph id={g} />
                </button>
              ))}
            </div>
            <p className="mt-2 min-h-10">
              Your slip: {built.length ? <Seq ids={built} size={24} /> : <span className="text-muted">(empty)</span>}
            </p>
            <div className="mt-2 flex gap-2">
              <button type="button" className="rounded-md border border-line px-3 py-1" onClick={send} disabled={!built.length}>
                Push slip out
              </button>
              <button type="button" className="rounded-md border border-line px-3 py-1" onClick={() => setBuilt([])}>
                Clear
              </button>
            </div>
            {wrong && (
              <p className="mt-2" style={{ color: C.bad }} aria-live="polite">
                That does not match the rule. Look up the incoming shapes again.
              </p>
            )}
          </div>
        </div>
      )}

      {done && (
        <div className="mt-3 space-y-3 text-sm" aria-live="polite">
          <p className="rounded-md border border-line p-3">
            A note arrives from outside: <em>&ldquo;What a lovely conversation. You write like a native speaker!&rdquo;</em>
          </p>
          <div className="rounded-md border border-line p-3">
            <p className="font-medium">Did you understand any of the conversation you just took part in?</p>
            <div className="mt-2 flex gap-2">
              {[true, false].map((b) => (
                <button
                  key={String(b)}
                  type="button"
                  aria-pressed={understand === b}
                  onClick={() => setUnderstand(b)}
                  className={`rounded-full border px-3 py-1 ${understand === b ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {b ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </div>
          {understand !== null && (
            <>
              <div className="rounded-md border border-line p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">What the people outside read</p>
                <ul className="mt-2 space-y-1">
                  {ROUNDS.map((x, i) => (
                    <li key={i}>
                      <Seq ids={x.input} size={16} /> &ldquo;{x.q}&rdquo; &rarr; <Seq ids={x.output} size={16} /> &ldquo;{x.r}&rdquo;
                    </li>
                  ))}
                </ul>
                <p className="mt-2">
                  You matched shapes to shapes. You had the <strong>syntax</strong>, the rules for which symbols follow which. You had none of the{" "}
                  <strong>semantics</strong>, what the symbols mean. You even &ldquo;described a dream&rdquo; you never had. Searle&rsquo;s claim is that a computer running a program is in exactly your position.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  aria-pressed={systems}
                  className={`rounded-md border px-3 py-1 ${systems ? "border-foreground bg-foreground text-background" : "border-line"}`}
                  onClick={() => setSystems((s) => !s)}
                >
                  {systems ? "Back to the person's view" : "Show the systems view"}
                </button>
                <button
                  type="button"
                  className="text-accent underline underline-offset-2"
                  onClick={() => {
                    setRound(0);
                    setSent([false, false, false]);
                    setBuilt([]);
                    setUnderstand(null);
                    setSystems(false);
                  }}
                >
                  Start again
                </button>
              </div>
              {systems && (
                <p className="rounded-md border border-line p-3">
                  <strong>The systems reply:</strong> you are only one part of the room, like the processor in a computer. Perhaps the whole system, you plus the rulebook plus the paper, understands, even though you do not. <strong>Searle&rsquo;s answer:</strong> memorise the rulebook and do it all in your head. Now you are the whole system, and you still understand nothing.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </Frame>
  );
}
