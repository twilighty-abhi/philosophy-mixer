"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Two textbook models of categorisation applied to the same training items.
// Prototype: store each category's average and pick the nearer average.
// Exemplar: store every item; evidence for a category is the summed similarity
// exp(-c * distance) to its items (in the style of Medin and Schaffer, Nosofsky).
type Pt = { x: number; y: number; cat: 0 | 1 };

function cluster(cx: number, cy: number, sd: number, n: number, cat: 0 | 1, seed: number): Pt[] {
  const r = rng(seed);
  return Array.from({ length: n }, () => ({
    x: Math.min(0.97, Math.max(0.03, cx + gauss(r) * sd)),
    y: Math.min(0.97, Math.max(0.03, cy + gauss(r) * sd)),
    cat,
  }));
}

const PRESETS: Record<string, { label: string; pts: Pt[]; note: string }> = {
  tidy: {
    label: "Two tidy groups",
    pts: [...cluster(0.3, 0.38, 0.07, 7, 0, 1), ...cluster(0.7, 0.62, 0.07, 7, 1, 2)],
    note: "When each category is one compact group, the two models agree almost everywhere.",
  },
  subtypes: {
    label: "A category with two sub-types",
    pts: [...cluster(0.14, 0.18, 0.05, 5, 0, 3), ...cluster(0.14, 0.82, 0.05, 5, 0, 4), ...cluster(0.45, 0.5, 0.05, 6, 1, 5)],
    note: "Category A is two separate clumps, like a category with two quite different kinds of member. Its average sits in empty space between them, where no A item has ever been seen. The prototype model still calls that region A; the exemplar model does not.",
  },
  spread: {
    label: "Narrow versus wide category",
    pts: [...cluster(0.36, 0.5, 0.035, 7, 0, 6), ...cluster(0.66, 0.5, 0.16, 9, 1, 7)],
    note: "Category A varies very little, category B varies a lot. The prototype model splits the space halfway between the averages. The exemplar model is sensitive to the spread, so it keeps A to a tight region around its items.",
  },
};

const W = 640;
const H = 400;
const GX = 40;
const GY = 25;

export function PrototypeExemplar() {
  const [preset, setPreset] = useState("subtypes");
  const [pts, setPts] = useState<Pt[]>(PRESETS.subtypes.pts);
  const [view, setView] = useState<"proto" | "exemplar" | "disagree">("disagree");
  const [tool, setTool] = useState<"test" | 0 | 1>("test");
  const [test, setTest] = useState<{ x: number; y: number } | null>({ x: 0.22, y: 0.5 });
  const [c, setC] = useState(12);

  const means = useMemo(() => {
    return [0, 1].map((k) => {
      const s = pts.filter((p) => p.cat === k);
      if (!s.length) return null;
      return { x: s.reduce((a, p) => a + p.x, 0) / s.length, y: s.reduce((a, p) => a + p.y, 0) / s.length };
    });
  }, [pts]);

  const classify = useMemo(() => {
    return (x: number, y: number) => {
      const d = (m: { x: number; y: number } | null) => (m ? Math.hypot(x - m.x, y - m.y) : Infinity);
      const proto: 0 | 1 = d(means[0]) <= d(means[1]) ? 0 : 1;
      const ev = [0, 0];
      for (const p of pts) ev[p.cat] += Math.exp(-c * Math.hypot(x - p.x, y - p.y));
      const pA = ev[0] + ev[1] > 0 ? ev[0] / (ev[0] + ev[1]) : 0.5;
      const exemplar: 0 | 1 = pA >= 0.5 ? 0 : 1;
      return { proto, exemplar, pA };
    };
  }, [means, pts, c]);

  const cells = useMemo(() => {
    const out: { i: number; j: number; proto: 0 | 1; exemplar: 0 | 1 }[] = [];
    for (let i = 0; i < GX; i++)
      for (let j = 0; j < GY; j++) {
        const r = classify((i + 0.5) / GX, (j + 0.5) / GY);
        out.push({ i, j, proto: r.proto, exemplar: r.exemplar });
      }
    return out;
  }, [classify]);

  const disagreeShare = cells.filter((k) => k.proto !== k.exemplar).length / cells.length;
  const t = test ? classify(test.x, test.y) : null;
  const col = [C.a, C.b];
  const name = ["A", "B"];

  function onClick(e: MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    if (tool === "test") setTest({ x, y });
    else {
      setPts((p) => [...p, { x, y, cat: tool }]);
      setPreset("custom");
    }
  }

  return (
    <Frame
      title="Prototype or exemplar? Two ways to sort the same items"
      caption="A model, not data. The two axes stand for any two features (say, size and colour). Shading shows how each model would classify a new item at that spot. The exemplar model's sensitivity setting controls how quickly similarity falls off with distance."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setPreset(k);
              setPts(p.pts);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <span className="self-center text-muted">Shading:</span>
        <Pill active={view === "proto"} onClick={() => setView("proto")}>
          Prototype model
        </Pill>
        <Pill active={view === "exemplar"} onClick={() => setView("exemplar")}>
          Exemplar model
        </Pill>
        <Pill active={view === "disagree"} onClick={() => setView("disagree")}>
          Where they disagree
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <span className="self-center text-muted">Click the plane to:</span>
        <Pill active={tool === "test"} onClick={() => setTool("test")}>
          Place a new item
        </Pill>
        <Pill active={tool === 0} onClick={() => setTool(0)}>
          Add a training A
        </Pill>
        <Pill active={tool === 1} onClick={() => setTool(1)}>
          Add a training B
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full cursor-crosshair rounded-lg border border-line"
        role="img"
        aria-label={`Feature plane with ${pts.filter((p) => p.cat === 0).length} training items in category A and ${pts.filter((p) => p.cat === 1).length} in category B. The models disagree on ${Math.round(disagreeShare * 100)}% of the plane.${t ? ` The new item is classified ${name[t.proto]} by the prototype model and ${name[t.exemplar]} by the exemplar model.` : ""}`}
        onClick={onClick}
      >
        {cells.map((k) => {
          const fill = view === "disagree" ? (k.proto !== k.exemplar ? C.bad : "transparent") : col[view === "proto" ? k.proto : k.exemplar];
          return <rect key={`${k.i}-${k.j}`} x={(k.i * W) / GX} y={(k.j * H) / GY} width={W / GX + 0.5} height={H / GY + 0.5} fill={fill} opacity={view === "disagree" ? 0.3 : 0.16} />;
        })}
        {pts.map((p, i) => (
          <circle key={i} cx={p.x * W} cy={p.y * H} r="7" fill={col[p.cat]} stroke="white" strokeWidth="1.5" />
        ))}
        {means.map(
          (m, k) =>
            m && (
              <g key={k}>
                <path d={`M${m.x * W - 9},${m.y * H - 9}L${m.x * W + 9},${m.y * H + 9}M${m.x * W + 9},${m.y * H - 9}L${m.x * W - 9},${m.y * H + 9}`} stroke={col[k]} strokeWidth="4" />
                <text x={m.x * W + 12} y={m.y * H - 10} fontSize="12" fill="currentColor">
                  prototype {name[k]}
                </text>
              </g>
            ),
        )}
        {test && (
          <g>
            <circle cx={test.x * W} cy={test.y * H} r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <text x={test.x * W} y={test.y * H + 4} textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">
              ?
            </text>
          </g>
        )}
      </svg>
      <div className="mt-3">
        <Slider label="Exemplar sensitivity" value={c} min={2} max={30} step={1} onChange={setC} />
      </div>
      <div className="mt-2 space-y-1 text-sm">
        {t && (
          <p>
            New item: prototype model says <strong style={{ color: col[t.proto] }}>{name[t.proto]}</strong> (nearer average). Exemplar model says{" "}
            <strong style={{ color: col[t.exemplar] }}>{name[t.exemplar]}</strong> ({Math.round((t.exemplar === 0 ? t.pA : 1 - t.pA) * 100)}% of the similarity comes from {name[t.exemplar]} items).
          </p>
        )}
        <p className="text-muted">
          The models disagree on <strong className="tabular-nums">{Math.round(disagreeShare * 100)}%</strong> of the plane. {preset !== "custom" ? PRESETS[preset].note : "You have added your own items."}
        </p>
      </div>
    </Frame>
  );
}
