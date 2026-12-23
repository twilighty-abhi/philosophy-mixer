"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Node = "ltm" | "decl" | "nondecl" | "epi" | "sem" | "proc" | "prime" | "cond";
const LEAVES: Node[] = ["epi", "sem", "proc", "prime", "cond"];

const NODES: Record<Node, { name: string; sub?: string; x: number; y: number; w: number; def: string; example: string; brain?: string; patients?: string }> = {
  ltm: { name: "Long-term memory", x: 320, y: 30, w: 170, def: "Everything kept beyond the last few seconds. The evidence from patients and imaging suggests it is several systems, not one.", example: "All the examples below." },
  decl: { name: "Declarative", sub: "explicit", x: 170, y: 110, w: 150, def: "Memory you can consciously bring to mind and state: facts and events.", example: "\"I know that...\" or \"I remember when...\"", brain: "Medial temporal lobe, including the hippocampus, for forming new memories." },
  nondecl: { name: "Non-declarative", sub: "implicit", x: 470, y: 110, w: 170, def: "Memory shown in what you do rather than what you can say.", example: "Doing something better or faster because of past experience, without needing to recall that experience.", brain: "Systems outside the medial temporal lobe." },
  epi: { name: "Episodic", x: 95, y: 200, w: 110, def: "Memory for personally experienced events tied to a time and place, with a sense of re-experiencing them. Tulving called it mental time travel.", example: "Your last birthday: where you were, who was there.", brain: "Leans on the hippocampus and prefrontal cortex (simplified).", patients: "New episodic memories are what H.M. could no longer form." },
  sem: { name: "Semantic", x: 245, y: 200, w: 110, def: "General knowledge about the world: facts, word meanings, concepts. You usually cannot say when or where you learned it.", example: "Paris is the capital of France.", brain: "Temporal and other association areas of the cortex (simplified).", patients: "Some patients with severe hippocampal damage can learn a few new facts slowly, though often poorly." },
  proc: { name: "Procedural", sub: "skills, habits", x: 390, y: 200, w: 120, def: "Knowing how to do things. It builds slowly with practice and is hard to put into words.", example: "Riding a bike, typing without looking.", brain: "Basal ganglia and cerebellum, among others (simplified).", patients: "H.M. improved at mirror drawing without recalling the sessions (known from a secondary source)." },
  prime: { name: "Priming", x: 510, y: 200, w: 96, def: "An earlier exposure changes later processing without awareness. When the earlier exposure is to the same item, it is called repetition priming.", example: "Seeing \"doctor\" makes \"nurse\" quicker to recognise.", brain: "Sensory areas of the cortex (simplified)." },
  cond: { name: "Conditioning", x: 618, y: 200, w: 100, def: "Learning that one thing predicts another, shown in responses rather than recall. Covered in week 5.", example: "A dog drooling at the sound of its food tin.", brain: "Covered in week 5." },
};

const PARENT: Partial<Record<Node, Node>> = { decl: "ltm", nondecl: "ltm", epi: "decl", sem: "decl", proc: "nondecl", prime: "nondecl", cond: "nondecl" };

const ITEMS: { text: string; answer: Node }[] = [
  { text: "Your memory of your first day at school", answer: "epi" },
  { text: "Knowing what the word \"harbour\" means", answer: "sem" },
  { text: "Tying your shoelaces without thinking about it", answer: "proc" },
  { text: "Recognising \"nurse\" faster just after reading \"doctor\"", answer: "prime" },
  { text: "Remembering where you parked this morning", answer: "epi" },
  { text: "Knowing that water boils when heated enough", answer: "sem" },
  { text: "Typing a familiar password without looking at the keys", answer: "proc" },
  { text: "A dog drooling when it hears its food tin open", answer: "cond" },
];

export function MemorySystemsTree() {
  const [mode, setMode] = useState<"explore" | "sort">("explore");
  const [sel, setSel] = useState<Node>("ltm");
  const [item, setItem] = useState(0);
  const [score, setScore] = useState({ right: 0, tried: 0 });
  const [feedback, setFeedback] = useState("");

  function clickNode(n: Node) {
    if (mode === "explore") {
      setSel(n);
      return;
    }
    if (item >= ITEMS.length) return;
    if (!LEAVES.includes(n)) {
      setFeedback("Pick one of the bottom-row boxes: the most specific kind of memory.");
      return;
    }
    const ok = ITEMS[item].answer === n;
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), tried: s.tried + 1 }));
    setFeedback(ok ? `Right: ${NODES[n].name.toLowerCase()}.` : `Not quite. That one is ${NODES[ITEMS[item].answer].name.toLowerCase()}: ${NODES[ITEMS[item].answer].def.split(". ")[0].toLowerCase()}.`);
    setItem(item + 1);
  }

  const N = NODES[sel];
  const highlight = mode === "explore" ? sel : null;
  const onPath = (n: Node) => {
    let k: Node | undefined = highlight ?? undefined;
    while (k) {
      if (k === n) return true;
      k = PARENT[k];
    }
    return false;
  };

  return (
    <Frame
      title="Explore: the family tree of long-term memory"
      caption="A simplified version of the standard taxonomy. The brain areas are rough guides, and where the lines between systems fall is still debated."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "explore"} onClick={() => setMode("explore")}>Explore the tree</Pill>
        <Pill
          active={mode === "sort"}
          onClick={() => {
            setMode("sort");
            setItem(0);
            setScore({ right: 0, tried: 0 });
            setFeedback("");
          }}
        >
          Sort some memories
        </Pill>
      </div>
      {mode === "sort" && (
        <p className="mt-3 text-sm" aria-live="polite">
          {item < ITEMS.length ? (
            <>
              <span className="text-muted">Which kind of memory is this? Click a box in the bottom row.</span>
              <br />
              <strong>&ldquo;{ITEMS[item].text}&rdquo;</strong>
            </>
          ) : (
            <strong>
              Done: {score.right} of {score.tried} right.
            </strong>
          )}
          {feedback && <span className="mt-1 block text-muted">{feedback}</span>}
        </p>
      )}
      <svg viewBox="0 0 680 240" className="mt-3 w-full" role="img" aria-label={mode === "explore" ? `Memory systems tree. Selected: ${N.name}.` : "Memory systems tree, sorting mode."}>
        {(Object.keys(PARENT) as Node[]).map((n) => {
          const p = NODES[PARENT[n] as Node];
          const c = NODES[n];
          const lit = onPath(n);
          return <line key={n} x1={p.x} y1={p.y + 18} x2={c.x} y2={c.y - 18} stroke={lit ? C.a : C.soft} strokeWidth={lit ? 2.5 : 1.2} />;
        })}
        {(Object.keys(NODES) as Node[]).map((n) => {
          const d = NODES[n];
          const on = highlight === n;
          return (
            <g key={n} onClick={() => clickNode(n)} className="cursor-pointer">
              <rect x={d.x - d.w / 2} y={d.y - 18} width={d.w} height={d.sub ? 42 : 36} rx={8} fill={on ? C.a : "transparent"} fillOpacity={on ? 0.18 : 0} stroke={on || onPath(n) ? C.a : C.soft} strokeWidth={on ? 2.5 : 1.3} />
              <text x={d.x} y={d.y + 4} textAnchor="middle" fontSize={d.w < 80 ? 10 : 13} fontWeight={600} fill="currentColor">
                {d.name}
              </text>
              {d.sub && (
                <text x={d.x} y={d.y + 18} textAnchor="middle" fontSize="10" fill={C.soft}>
                  {d.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(NODES) as Node[]).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => clickNode(n)}
            aria-pressed={mode === "explore" ? sel === n : undefined}
            className={`rounded-full border px-2.5 py-0.5 text-xs ${mode === "explore" && sel === n ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {NODES[n].name}
          </button>
        ))}
      </div>
      {mode === "explore" && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm">
          <p className="font-semibold">{N.name}</p>
          <p className="mt-1">{N.def}</p>
          <p className="mt-1"><span className="text-muted">Example:</span> {N.example}</p>
          {N.brain && <p className="mt-1"><span className="text-muted">Brain areas:</span> {N.brain}</p>}
          {N.patients && <p className="mt-1"><span className="text-muted">In amnesia:</span> {N.patients}</p>}
        </div>
      )}
    </Frame>
  );
}
