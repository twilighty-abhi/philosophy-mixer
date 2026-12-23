"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Pos = {
  id: string;
  label: string;
  parent?: string;
  says: string;
  who?: string;
  problem?: string;
  lesson: string;
};

// Content follows the module 10 research briefs for weeks 1 to 3.
const POSITIONS: Pos[] = [
  { id: "root", label: "The mind-body problem", says: "How do mental things (thoughts, feelings, sensations, intentions) relate to physical things (brains, bodies, matter)?", lesson: "Week 1, lesson 1" },
  { id: "dualism", label: "Dualism", parent: "root", says: "Mind and body are two different kinds of thing, or have two different kinds of property.", lesson: "Week 1, lesson 1" },
  { id: "monism", label: "Monism", parent: "root", says: "There is only one basic kind of stuff. The views below disagree about what that stuff is like.", lesson: "Week 1, lessons 2 and 3" },
  { id: "mysterianism", label: "Mysterianism", parent: "root", who: "Colin McGinn", says: "A stance, not a theory of what exists: we are cognitively closed to the answer, because of how our minds are built.", lesson: "Week 2, lesson 3" },
  { id: "substance", label: "Substance dualism", parent: "dualism", says: "A mind is a non-physical substance (a basic item that can exist on its own) and a body is a physical one.", problem: "The interaction problem: how could something with no size or place push a body around?", lesson: "Week 1, lesson 1" },
  { id: "property", label: "Property dualism", parent: "dualism", who: "David Chalmers is a secular defender", says: "One kind of stuff, but two kinds of property: physical and mental. Most modern dualists defend this, not Descartes's version.", problem: "Whether non-physical properties can cause anything, or are idle.", lesson: "Weeks 1 and 2" },
  { id: "interactionism", label: "Interactionism", parent: "substance", who: "René Descartes", says: "Mind and body are distinct substances that act on each other.", problem: "Princess Elisabeth's question (1643), and causal closure: if physics is a closed system, there is no room for a non-physical push.", lesson: "Week 1, lesson 1" },
  { id: "parallelism", label: "Parallelism", parent: "substance", who: "Leibniz", says: "Mind and body never interact; they are kept in step by God.", lesson: "Week 1, lesson 1" },
  { id: "occasionalism", label: "Occasionalism", parent: "substance", who: "Malebranche", says: "Mind and body never interact; they are kept in step by God.", lesson: "Week 1, lesson 1" },
  { id: "epiphenomenalism", label: "Epiphenomenalism", parent: "property", who: "Jackson drew this conclusion in 1982", says: "Mental states are caused by the brain but cause nothing in turn.", problem: "If experiences do nothing, why do we talk about them?", lesson: "Weeks 1 and 2" },
  { id: "physicalism", label: "Physicalism", parent: "monism", says: "Everything that exists is physical, or depends on the physical. Mental states are physical states, or are fully determined by them.", problem: "Whether it can handle experience is the hard problem (week 2). Defining \"physical\" is also hard (Hempel's dilemma).", lesson: "Week 1, lesson 2" },
  { id: "idealism", label: "Idealism", parent: "monism", says: "Only mind exists.", problem: "Not covered in this module.", lesson: "Mentioned in week 1, lesson 1" },
  { id: "builtin", label: "Experience in matter", parent: "monism", says: "Experience, or something like it, is built into matter itself (Chalmers's \"Type-F\").", problem: "Hard to test, and some find it extravagant.", lesson: "Week 2, lesson 3" },
  { id: "behaviourism", label: "Logical behaviourism", parent: "physicalism", who: "Gilbert Ryle, 1949", says: "Talk about mental states is really talk about behaviour and dispositions to behave. A claim about meaning, not about brains.", problem: "Hidden pain; circular definitions; it leaves out what pain feels like.", lesson: "Week 1, lesson 2" },
  { id: "identity", label: "Identity theory", parent: "physicalism", who: "Place 1956, Feigl 1958, Smart 1959", says: "Mental states are brain states, as lightning is an electrical discharge. An empirical discovery, not a matter of meaning.", problem: "Multiple realisability: creatures with very different brains seem able to feel pain.", lesson: "Week 1, lesson 2" },
  { id: "functionalism", label: "Functionalism", parent: "physicalism", who: "Putnam, around 1967; Lewis; Armstrong", says: "A mental state is defined by its causal role, by what it does, not by what it is made of.", problem: "The China brain and absent or inverted qualia: function may leave out experience.", lesson: "Week 1, lesson 3" },
  { id: "eliminativism", label: "Eliminative materialism", parent: "physicalism", who: "Paul and Patricia Churchland", says: "Everyday categories such as \"belief\" and \"desire\" may turn out as mistaken as phlogiston, and be replaced by neuroscience.", lesson: "Week 1, lesson 2" },
  { id: "illusionism", label: "Illusionism", parent: "physicalism", who: "Keith Frankish; related to Daniel Dennett", says: "Phenomenal properties, as people describe them, do not exist; it only seems that they do.", problem: "The seeming of experience seems itself to be an experience.", lesson: "Week 3, lesson 3" },
  { id: "panpsychism", label: "Panpsychism", parent: "builtin", says: "Mind, or some very simple form of experience, is a basic feature of matter.", problem: "The combination problem: how do many tiny experiences combine into one unified mind?", lesson: "Week 2, lesson 3" },
  { id: "russellian", label: "Russellian monism", parent: "builtin", who: "Inspired by Bertrand Russell", says: "Physics tells us what matter does (structure and relations), not what it is intrinsically. That intrinsic nature may be experiential or proto-experiential.", problem: "Like panpsychism, hard to test, and some find it extravagant.", lesson: "Week 2, lesson 3" },
];

const byId = Object.fromEntries(POSITIONS.map((p) => [p.id, p]));
const kids = (id: string) => POSITIONS.filter((p) => p.parent === id);
const depthOf = (p: Pos): number => (p.parent ? depthOf(byId[p.parent]) + 1 : 0);

const W = 648;
const ROW = 24;
const COLX = [4, 152, 316, 494];
const BOX = 150;

// Leaves get consecutive rows; parents sit at the middle of their children.
function computeLayout() {
  const y: Record<string, number> = {};
  let row = 0;
  const place = (id: string): number => {
    const ch = kids(id);
    if (!ch.length) {
      y[id] = 16 + row * ROW;
      row++;
      return y[id];
    }
    const ys = ch.map((c) => place(c.id));
    y[id] = (Math.min(...ys) + Math.max(...ys)) / 2;
    return y[id];
  };
  place("root");
  return { y, height: 16 + row * ROW };
}
const LAYOUT = computeLayout();

export function MindBodyMap({ title = "A map of positions on the mind-body problem", caption, highlight = [], start }: { title?: string; caption?: string; highlight?: string[]; start?: string }) {
  const [sel, setSel] = useState<string>(start ?? highlight[0] ?? "root");
  const s = byId[sel] ?? byId.root;
  const lineage = new Set<string>();
  for (let p: Pos | undefined = s; p; p = p.parent ? byId[p.parent] : undefined) lineage.add(p.id);

  const groups = [
    { head: "Dualism", ids: ["dualism", "substance", "interactionism", "parallelism", "occasionalism", "property", "epiphenomenalism"] },
    { head: "Physicalism", ids: ["monism", "physicalism", "behaviourism", "identity", "functionalism", "eliminativism", "illusionism"] },
    { head: "Other options", ids: ["builtin", "panpsychism", "russellian", "idealism", "mysterianism", "root"] },
  ];

  return (
    <Frame
      title={title}
      caption={caption ?? "Each branch is a family of views. Highlighted boxes are the ones this lesson covers. Pick any position to see what it says and its main problem."}
    >
      <svg viewBox={`0 0 ${W} ${LAYOUT.height}`} className="w-full" role="img" aria-label={`Tree of mind-body positions. Selected: ${s.label}, which sits under ${[...lineage].reverse().map((id) => byId[id].label).join(" then ")}.`}>
        {POSITIONS.filter((p) => p.parent).map((p) => {
          const par = byId[p.parent!];
          const x1 = COLX[depthOf(par)] + BOX;
          const x2 = COLX[depthOf(p)];
          const on = lineage.has(p.id);
          return (
            <path
              key={p.id}
              d={`M${x1} ${LAYOUT.y[par.id]} C ${(x1 + x2) / 2} ${LAYOUT.y[par.id]}, ${(x1 + x2) / 2} ${LAYOUT.y[p.id]}, ${x2} ${LAYOUT.y[p.id]}`}
              fill="none"
              stroke={on ? C.a : C.grid}
              strokeWidth={on ? 2.5 : 1.5}
            />
          );
        })}
        {POSITIONS.map((p) => {
          const x = COLX[depthOf(p)];
          const yy = LAYOUT.y[p.id];
          const isSel = p.id === sel;
          const hi = highlight.includes(p.id);
          return (
            <g key={p.id} onClick={() => setSel(p.id)} style={{ cursor: "pointer" }}>
              <rect
                x={x}
                y={yy - 10}
                width={BOX}
                height="20"
                rx="5"
                fill={isSel ? C.a : hi ? "color-mix(in oklab, #2f7ed8 18%, transparent)" : "transparent"}
                stroke={isSel || hi ? C.a : C.grid}
              />
              <text x={x + BOX / 2} y={yy + 4} textAnchor="middle" fontSize="10.5" fill={isSel ? "#fff" : "currentColor"}>
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {groups.map((g) => (
          <div key={g.head}>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{g.head}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {g.ids.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={sel === id}
                  onClick={() => setSel(id)}
                  className={`rounded-full border px-2.5 py-0.5 text-xs ${sel === id ? "border-foreground bg-foreground text-background" : highlight.includes(id) ? "border-accent" : "border-line hover:border-foreground/40"}`}
                >
                  {byId[id].label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg bg-foreground/5 p-4 text-sm" aria-live="polite">
        <p className="font-semibold">
          {s.label}
          {s.who && <span className="font-normal text-muted"> · {s.who}</span>}
        </p>
        <p className="mt-1">{s.says}</p>
        {s.problem && (
          <p className="mt-1">
            <span className="font-medium">Main problem: </span>
            <span className="text-muted">{s.problem}</span>
          </p>
        )}
        <p className="mt-1 text-xs text-muted">Covered in: {s.lesson}</p>
      </div>
    </Frame>
  );
}
