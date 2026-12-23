"use client";

import Link from "next/link";
import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { C, Frame } from "../viz/shared";
import { BRAIN_REGION_IDS, LESSON_TITLES, REGIONS, type BrainRegionId } from "./brain-regions";
import { CEREBELLUM_CLIP, CEREBRUM, VIEWS, type Shape } from "./brain-shapes";
import { Btn, Segmented, halo } from "./ui";

export { BRAIN_REGION_IDS } from "./brain-regions";
export type { BrainRegionId } from "./brain-regions";

type View = "lateral" | "medial";
type Layer = "lobes" | "areas";

const MODULE_PATH = "/modules/02-brain-biology";

function isRegion(id: string): id is BrainRegionId {
  return (BRAIN_REGION_IDS as readonly string[]).includes(id);
}

function shapesIn(view: View, layer: Layer): Shape[] {
  const v = VIEWS[view];
  return [...v.under, ...(layer === "lobes" ? v.lobes : v.areas), ...v.over];
}

function regionsInView(view: View): BrainRegionId[] {
  const v = VIEWS[view];
  const ids = [...v.under, ...v.lobes, ...v.areas, ...v.over].map((s) => s.id);
  return BRAIN_REGION_IDS.filter((id) => ids.includes(id));
}

function layerFor(id: BrainRegionId, current: Layer): Layer {
  const l = REGIONS[id].layer;
  return l === "structures" ? current : l;
}

function viewFor(id: BrainRegionId, preferred: View): View {
  if (regionsInView(preferred).includes(id)) return preferred;
  return preferred === "lateral" ? "medial" : "lateral";
}

const lowerName = (n: string) => (/^(Broca|Wernicke)/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1));

type Quiz = { target: BrainRegionId; picked: BrainRegionId | null; right: number; asked: number };

export function BrainExplorer({ highlight, view: viewProp }: { highlight?: string[]; view?: View }) {
  const marks = useMemo(() => (highlight ?? []).filter(isRegion), [highlight]);
  const first = marks[0];
  const startView: View = viewProp ?? (first ? viewFor(first, "lateral") : "lateral");
  const [view, setView] = useState<View>(startView);
  const firstLayered = marks.find((id) => REGIONS[id].layer !== "structures");
  const [layer, setLayer] = useState<Layer>(firstLayered ? layerFor(firstLayered, "lobes") : "lobes");
  const [selected, setSelected] = useState<BrainRegionId | null>(first && regionsInView(startView).includes(first) ? first : null);
  const [hover, setHover] = useState<BrainRegionId | null>(null);
  const [focus, setFocus] = useState<BrainRegionId | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const clipCerebrum = `${uid}-cerebrum`;
  const clipCerebellum = `${uid}-cerebellum`;

  const def = VIEWS[view];
  const shapes = shapesIn(view, layer);
  const available = regionsInView(view);
  const showLabels = !quiz || quiz.picked !== null;

  function pickTarget(v: View, avoid?: BrainRegionId) {
    const pool = regionsInView(v).filter((id) => id !== avoid);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function startQuiz() {
    const target = pickTarget(view);
    setLayer((l) => layerFor(target, l));
    setSelected(null);
    setQuiz({ target, picked: null, right: 0, asked: 0 });
  }

  function nextQuestion() {
    if (!quiz) return;
    const target = pickTarget(view, quiz.target);
    setLayer((l) => layerFor(target, l));
    setSelected(null);
    setQuiz({ ...quiz, target, picked: null });
  }

  function choose(id: BrainRegionId) {
    if (quiz) {
      if (quiz.picked) return;
      const ok = id === quiz.target;
      setQuiz({ ...quiz, picked: id, right: quiz.right + (ok ? 1 : 0), asked: quiz.asked + 1 });
      setSelected(quiz.target);
      return;
    }
    setSelected(id);
  }

  function switchView(v: View) {
    setView(v);
    setHover(null);
    setFocus(null);
    if (selected && !regionsInView(v).includes(selected)) setSelected(null);
    if (quiz) {
      const target = pickTarget(v);
      setLayer((l) => layerFor(target, l));
      setSelected(null);
      setQuiz({ ...quiz, target, picked: null });
    }
  }

  function jump(id: BrainRegionId) {
    setLayer((l) => layerFor(id, l));
    setSelected(id);
  }

  function onKey(e: KeyboardEvent, id: BrainRegionId) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(id);
    }
  }

  function styleFor(s: Shape) {
    const hue = REGIONS[s.id].hue;
    const isSel = selected === s.id;
    const isMark = marks.includes(s.id);
    const isHover = hover === s.id;
    const isFocus = focus === s.id;
    const wrong = quiz?.picked && quiz.picked !== quiz.target && quiz.picked === s.id;
    const pct = isSel ? 62 : isHover || isFocus ? 46 : isMark ? 44 : s.deep ? 26 : 30;
    return {
      fill: `color-mix(in oklab, ${hue} ${pct}%, transparent)`,
      stroke: wrong ? C.bad : isSel || isFocus ? "currentColor" : isMark ? hue : `color-mix(in oklab, ${hue} 70%, currentColor)`,
      strokeWidth: isSel || isFocus || wrong ? 2.5 : isMark ? 2.5 : 1,
      strokeDasharray: s.deep ? "5 3" : isFocus && !isSel ? "6 3" : undefined,
    };
  }

  const selInfo = selected ? REGIONS[selected] : null;
  const ariaLabel = `Schematic ${view === "lateral" ? "side view of the left hemisphere" : "midline view of the brain"}, showing ${
    layer === "lobes" ? "the lobes" : "functional areas"
  }${view === "medial" ? " and inner structures" : ", the cerebellum and the brainstem"}. ${
    quiz ? `Quiz: find the ${REGIONS[quiz.target].name}.` : selInfo ? `Selected: ${selInfo.name}.` : "Nothing selected."
  }`;

  const renderShape = (s: Shape) => {
    const st = styleFor(s);
    const name = REGIONS[s.id].name;
    const solid = !s.clip && !s.deep;
    return (
      <g key={`${view}-${s.id}`}>
        {solid && <path d={s.d} fill="var(--card)" pointerEvents="none" />}
          <path
        d={s.d}
        clipPath={s.clip ? `url(#${clipCerebrum})` : undefined}
        fill={st.fill}
        stroke={st.stroke}
        strokeWidth={st.strokeWidth}
        strokeDasharray={st.strokeDasharray}
        strokeLinejoin="round"
        tabIndex={0}
        role="button"
        aria-label={quiz && !quiz.picked ? `Region: ${name}` : name}
        aria-pressed={selected === s.id}
        className="cursor-pointer outline-none"
        onClick={() => choose(s.id)}
        onKeyDown={(e) => onKey(e, s.id)}
        onMouseEnter={() => setHover(s.id)}
        onMouseLeave={() => setHover((h) => (h === s.id ? null : h))}
        onFocus={() => setFocus(s.id)}
        onBlur={() => setFocus((f) => (f === s.id ? null : f))}
        />
      </g>
    );
  };

  const renderLabel = (s: Shape) => {
    const l = s.label;
    const isSel = selected === s.id;
    const anchor = l.anchor ?? "middle";
    return (
      <g key={`label-${s.id}`} pointerEvents="none">
        {l.leader && (
          <line x1={l.x + (anchor === "end" ? 4 : anchor === "start" ? -4 : 0)} y1={l.y - 4} x2={l.leader[0]} y2={l.leader[1]} stroke={C.soft} strokeWidth={1} />
        )}
        <text
          x={l.x}
          y={l.y}
          textAnchor={anchor}
          fontSize={13}
          fontWeight={isSel ? 700 : 500}
          fill="currentColor"
          style={halo}
          transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
        >
          {l.text.map((t, i) => (
            <tspan key={i} x={l.x} dy={i === 0 ? 0 : 15}>
              {t}
            </tspan>
          ))}
        </text>
      </g>
    );
  };

  const decorStroke = (kind: string) =>
    kind === "major"
      ? { stroke: "color-mix(in oklab, currentColor 55%, transparent)", strokeWidth: 2 }
      : kind === "sulcus"
        ? { stroke: "color-mix(in oklab, currentColor 28%, transparent)", strokeWidth: 1.4 }
        : { stroke: "color-mix(in oklab, currentColor 35%, transparent)", strokeWidth: 1 };

  const decor = def.decor.map((dc, i) => (
    <path
      key={i}
      d={dc.d}
      fill={dc.kind === "fill" ? "color-mix(in oklab, currentColor 18%, transparent)" : "none"}
      {...(dc.kind === "fill" ? { stroke: C.soft, strokeWidth: 1 } : decorStroke(dc.kind))}
      strokeLinecap="round"
      clipPath={dc.clip === "cerebrum" ? `url(#${clipCerebrum})` : dc.clip === "cerebellum" ? `url(#${clipCerebellum})` : undefined}
      pointerEvents="none"
    />
  ));

  const lobeOrArea = shapes.filter((s) => !def.under.includes(s) && !def.over.includes(s));

  return (
    <Frame
      title="Explore the brain"
      caption={
        <>
          A schematic atlas, not a scan: shapes, sizes and boundaries are simplified and approximate, and dashed outlines mark deep
          structures drawn as if seen through the surface. The front of the head is on the left. The side view shows the left hemisphere, where
          language areas usually sit in right-handed people. Functions are spread across networks; each description summarises what damage or
          activation most often shows, not a region that does one job alone.
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Segmented
          label="View"
          value={view}
          options={[
            { value: "lateral", label: "Side (lateral)" },
            { value: "medial", label: "Midline (medial)" },
          ]}
          onChange={switchView}
        />
        <Segmented
          label="Cortex layer"
          value={layer}
          options={[
            { value: "lobes", label: "Lobes" },
            { value: "areas", label: "Functional areas" },
          ]}
          onChange={(l) => {
            setLayer(l);
            if (selected && REGIONS[selected].layer !== "structures" && REGIONS[selected].layer !== l) setSelected(null);
          }}
        />
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox="0 0 800 520" className="w-full select-none" role="img" aria-label={ariaLabel}>
            <defs>
              <clipPath id={clipCerebrum}>
                <path d={CEREBRUM} />
              </clipPath>
              <clipPath id={clipCerebellum}>
                <path d={CEREBELLUM_CLIP[view]} />
              </clipPath>
            </defs>

            {def.under.map(renderShape)}
            <path d={CEREBRUM} fill="var(--card)" stroke="none" pointerEvents="none" />
            <path d={CEREBRUM} fill="color-mix(in oklab, currentColor 6%, transparent)" stroke="none" pointerEvents="none" />
            {lobeOrArea.map(renderShape)}
            {def.core && <path d={def.core} fill="color-mix(in oklab, currentColor 9%, var(--card))" stroke={C.grid} />}
            {def.over.filter((s) => !s.deep).map(renderShape)}
            {decor}
            {def.over.filter((s) => s.deep).map(renderShape)}
            <path d={CEREBRUM} fill="none" stroke="color-mix(in oklab, currentColor 60%, transparent)" strokeWidth={2} pointerEvents="none" />

            {showLabels && (
              <>
                {shapes.map(renderLabel)}
                {def.smallLabels.filter((l) => !l.layer || l.layer === layer).map((l, i) => (
                  <text
                    key={i}
                    x={l.x}
                    y={l.y}
                    textAnchor={l.anchor ?? "start"}
                    fontSize={11}
                    fontStyle={l.italic ? "italic" : undefined}
                    fill={C.soft}
                    style={halo}
                    pointerEvents="none"
                    transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
                  >
                    {l.text}
                  </text>
                ))}
              </>
            )}
            {!showLabels &&
              def.smallLabels
                .filter((l) => l.text === "front")
                .map((l, i) => (
                  <text key={i} x={l.x} y={l.y} fontSize={11} fill={C.soft} pointerEvents="none">
                    {l.text}
                  </text>
                ))}
            <path d="M118 482 l -12 0 m 0 0 l 6 -4 m -6 4 l 6 4" stroke={C.soft} fill="none" pointerEvents="none" />
          </svg>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-2">
              <span className="text-muted">Or pick from a list</span>
              <select
                value={quiz ? "" : (selected ?? "")}
                disabled={!!quiz}
                onChange={(e) => {
                  if (isRegion(e.target.value)) jump(e.target.value);
                }}
                className="rounded-md border border-line bg-card px-2 py-1"
              >
                <option value="">Choose a region…</option>
                {available.map((id) => (
                  <option key={id} value={id}>
                    {REGIONS[id].name}
                  </option>
                ))}
              </select>
            </label>
            {!quiz ? (
              <Btn onClick={startQuiz}>Quiz me</Btn>
            ) : (
              <Btn
                onClick={() => {
                  setQuiz(null);
                  setSelected(null);
                }}
              >
                End quiz
              </Btn>
            )}
          </div>
        </div>

        <div className="text-sm" aria-live="polite">
          {quiz && (
            <div className="mb-4 rounded-lg border border-line p-3">
              <p className="text-muted">
                Quiz · {quiz.right} of {quiz.asked} right
              </p>
              <p className="mt-1 text-base font-semibold">Click the {lowerName(REGIONS[quiz.target].name)}.</p>
              {REGIONS[quiz.target].layer !== "structures" && (
                <p className="mt-1 text-xs text-muted">Showing the {layer === "lobes" ? "lobes" : "functional areas"} layer.</p>
              )}
              {quiz.picked && (
                <p className="mt-2" style={{ color: quiz.picked === quiz.target ? C.good : C.bad }}>
                  {quiz.picked === quiz.target
                    ? "Right."
                    : `Not quite: that is the ${REGIONS[quiz.picked].name}. The ${REGIONS[quiz.target].name} is outlined now.`}
                </p>
              )}
              {quiz.picked && (
                <div className="mt-2">
                  <Btn primary onClick={nextQuestion}>
                    Next region
                  </Btn>
                </div>
              )}
            </div>
          )}

          {selInfo && selected && (!quiz || quiz.picked) ? (
            <div>
              <p className="text-base font-semibold">
                <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: selInfo.hue }} aria-hidden="true" />
                {selInfo.name}
              </p>
              <p className="mt-2">{selInfo.what}</p>
              <div className="mt-3 rounded-lg border border-amber-500/50 bg-amber-500/5 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">How sure is this?</p>
                <p className="mt-1">{selInfo.caveat}</p>
              </div>
              <p className="mt-3 text-muted">Covered in:</p>
              <ul className="mt-1 space-y-1">
                {selInfo.lessons.map((id) => (
                  <li key={id}>
                    <Link href={`${MODULE_PATH}/${id}`} className="text-accent underline underline-offset-2">
                      {LESSON_TITLES[id] ?? id}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            !quiz && (
              <p className="text-muted">
                Click a region, or press Tab to move between regions and Enter to select one. Switch views to see the inner structures, and
                switch the cortex layer between lobes and functional areas.
              </p>
            )
          )}
        </div>
      </div>
    </Frame>
  );
}
