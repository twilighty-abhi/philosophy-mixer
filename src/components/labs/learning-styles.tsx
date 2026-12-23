"use client";

import { useEffect, useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  BarChart,
  Btn,
  Caveat,
  Card,
  focusStage,
  Intro,
  PastAttempts,
  SaveNote,
  shuffle,
  Stage,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
} from "./kit";

// ---------------------------------------------------------------------------
// Material: two made-up plants with the same structure (eight part-and-function
// facts each), so neither can be known in advance. One is shown as a labelled
// diagram and the other as plain text; which is which is random.
// ---------------------------------------------------------------------------

type Pref = "seeing" | "hearing" | "doing" | "reading";
type Format = "diagram" | "text";
type Expect = Format | "same";
type PlantId = "ombrel" | "vessmoor";
type Fact = { part: string; does: string; q: string };
type Plant = { id: PlantId; name: string; kind: string; facts: Fact[]; prose: string[] };

const PLANTS: Record<PlantId, Plant> = {
  ombrel: {
    id: "ombrel",
    name: "The ombrel",
    kind: "a made-up shrub",
    facts: [
      { part: "Crown", does: "closes when it rains", q: "What does the ombrel's crown do?" },
      { part: "Petals", does: "glow faintly at dusk", q: "What do the ombrel's petals do?" },
      { part: "Thorns", does: "give off a bitter smell", q: "What do the ombrel's thorns do?" },
      { part: "Upper leaves", does: "turn red in a drought", q: "What do the ombrel's upper leaves do?" },
      { part: "Lower leaves", does: "trap small insects", q: "What do the ombrel's lower leaves do?" },
      { part: "Bark", does: "peels off every spring", q: "What does the ombrel's bark do?" },
      { part: "Seed pods", does: "burst open after a frost", q: "What do the ombrel's seed pods do?" },
      { part: "Roots", does: "grow towards iron in the soil", q: "What do the ombrel's roots do?" },
    ],
    prose: [
      "The ombrel is a shrub that exists only in this exercise. At the very top, its crown closes when it rains, and its petals glow faintly at dusk. Along the branches, the thorns give off a bitter smell.",
      "Its leaves come in two kinds. The upper leaves turn red in a drought, while the lower leaves trap small insects. The bark peels off every spring.",
      "Lower down, the seed pods burst open after a frost, and underground the roots grow towards iron in the soil.",
    ],
  },
  vessmoor: {
    id: "vessmoor",
    name: "The vessmoor",
    kind: "a made-up water plant",
    facts: [
      { part: "Flowers", does: "open for one hour at noon", q: "What do the vessmoor's flowers do?" },
      { part: "Float", does: "fills with air at night", q: "What does the vessmoor's float do?" },
      { part: "Fronds", does: "filter mud from the water", q: "What do the vessmoor's fronds do?" },
      { part: "Stalk", does: "bends to follow the current", q: "What does the vessmoor's stalk do?" },
      { part: "Tendrils", does: "coil around stones", q: "What do the vessmoor's tendrils do?" },
      { part: "Bulb", does: "stores sugar for winter", q: "What does the vessmoor's bulb do?" },
      { part: "Runners", does: "send up new shoots", q: "What do the vessmoor's runners do?" },
      { part: "Spores", does: "drift for many miles", q: "What do the vessmoor's spores do?" },
    ],
    prose: [
      "The vessmoor is a water plant that exists only in this exercise. On the surface, its flowers open for one hour at noon, and its float fills with air at night. Its fronds filter mud from the water.",
      "Below them, the stalk bends to follow the current, and the tendrils coil around stones. The bulb stores sugar for winter.",
      "Along the bottom, the runners send up new shoots, and the spores drift for many miles.",
    ],
  },
};

const N = 8;
const STUDY_S = 45;

const PREFS: { id: Pref; label: string; hint: string }[] = [
  { id: "seeing", label: "Seeing", hint: "pictures, diagrams, charts" },
  { id: "hearing", label: "Hearing", hint: "listening to someone explain" },
  { id: "doing", label: "Doing", hint: "hands-on practice" },
  { id: "reading", label: "Reading", hint: "written text and notes" },
];
const PREF_LABEL: Record<Pref, string> = { seeing: "Seeing", hearing: "Hearing", doing: "Doing", reading: "Reading" };
/** The format in this check that matches each preference, if any (there is no audio or hands-on format). */
const MATCH: Record<Pref, Format | null> = { seeing: "diagram", reading: "text", hearing: null, doing: null };
const FORMAT_LABEL: Record<Format, string> = { diagram: "labelled diagram", text: "plain text" };
const EXPECT_LABEL: Record<Expect, string> = { diagram: "Diagram", text: "Text", same: "About the same" };

type Question = { prompt: string; options: string[]; correct: number };
type StudySet = { plant: PlantId; format: Format };
type Plan = { sets: StudySet[]; testOrder: number[]; questions: Question[][] };
type Phase = { s: "setup" } | { s: "study"; index: number; left: number } | { s: "test"; step: number } | { s: "done" };

type LsData = {
  v: 1;
  preference: Pref;
  expect: Expect;
  score: Record<Format, number>;
  n: number;
  diagramPlant: PlantId;
  studiedFirst: Format;
};

function makeQuestions(plant: Plant): Question[] {
  return shuffle(plant.facts).map((f) => {
    const distractors = shuffle(plant.facts.filter((o) => o !== f).map((o) => o.does)).slice(0, 3);
    const options = shuffle([f.does, ...distractors]);
    return { prompt: f.q, options, correct: options.indexOf(f.does) };
  });
}

function afterStudy(index: number): Phase {
  return index === 0 ? { s: "study", index: 1, left: STUDY_S } : { s: "test", step: 0 };
}

export function LearningStylesLab() {
  const { results, status, saveState, save } = useLabResults<LsData>("learning-styles-check");
  const [pref, setPref] = useState<Pref | null>(null);
  const [expect, setExpect] = useState<Expect | null>(null);
  const [phase, setPhase] = useState<Phase>({ s: "setup" });
  const [plan, setPlan] = useState<Plan | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [partial, setPartial] = useState<Partial<Record<Format, number>>>({});
  const [result, setResult] = useState<LsData | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const testRef = useRef<HTMLHeadingElement>(null);

  const studyIndex = phase.s === "study" ? phase.index : -1;
  const testStep = phase.s === "test" ? phase.step : -1;

  // Study countdown. State changes happen in the interval callback, not in the effect body.
  useEffect(() => {
    if (studyIndex < 0) return;
    const t0 = performance.now();
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil(STUDY_S - (performance.now() - t0) / 1000));
      setPhase((p) => (p.s !== "study" || p.index !== studyIndex ? p : left <= 0 ? afterStudy(studyIndex) : { ...p, left }));
    }, 250);
    return () => clearInterval(id);
  }, [studyIndex]);

  useEffect(() => {
    if (studyIndex >= 0) focusStage(stageRef.current);
  }, [studyIndex]);

  useEffect(() => {
    if (testStep >= 0) testRef.current?.focus();
  }, [testStep]);

  function begin() {
    if (!pref || !expect) return;
    const plants = shuffle<PlantId>(["ombrel", "vessmoor"]);
    const formats = shuffle<Format>(["diagram", "text"]);
    const sets: StudySet[] = [
      { plant: plants[0], format: formats[0] },
      { plant: plants[1], format: formats[1] },
    ];
    setPlan({ sets, testOrder: shuffle([0, 1]), questions: sets.map((s) => makeQuestions(PLANTS[s.plant])) });
    setAnswers({});
    setPartial({});
    setResult(null);
    setPhase({ s: "study", index: 0, left: STUDY_S });
  }

  async function submitTest() {
    if (!plan || phase.s !== "test" || !pref || !expect) return;
    const setIndex = plan.testOrder[phase.step];
    const qs = plan.questions[setIndex];
    const correct = qs.filter((q, i) => answers[i] === q.correct).length;
    const next = { ...partial, [plan.sets[setIndex].format]: correct };
    setPartial(next);
    setAnswers({});
    if (phase.step === 0) {
      setPhase({ s: "test", step: 1 });
      return;
    }
    const data: LsData = {
      v: 1,
      preference: pref,
      expect,
      score: { diagram: next.diagram ?? 0, text: next.text ?? 0 },
      n: N,
      diagramPlant: plan.sets.find((s) => s.format === "diagram")!.plant,
      studiedFirst: plan.sets[0].format,
    };
    setResult(data);
    setPhase({ s: "done" });
    await save(data);
  }

  function abort() {
    setPhase({ s: "setup" });
    setPlan(null);
    setAnswers({});
  }

  const currentTest = plan && phase.s === "test" ? plan.testOrder[phase.step] : null;
  const legend = "text-sm font-medium";
  const choice = "flex cursor-pointer items-start gap-2 rounded-lg border border-line px-3 py-2 text-sm has-[:checked]:border-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent";

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          Many people describe themselves as a visual, auditory, hands-on or reading learner. Having a preference is
          real and not in dispute. The popular claim goes further: that you learn more when teaching is matched to your
          style. This check puts your stated preference next to how you actually do with two formats, so you can see
          that a preference and a performance are different things.
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Say which way you prefer to learn, and which of the two formats you expect to remember better.</li>
          <li>
            Study two made-up plants for {STUDY_S} seconds each. One is shown as a <strong>labelled diagram</strong>, the
            other as <strong>plain text</strong>. Both carry the same kind of facts: {N} parts and what each one does.
            Which plant gets which format, and which comes first, is random.
          </li>
          <li>Answer {N} multiple-choice questions on each plant, then compare your preference with your scores.</li>
        </ol>
        <p className="text-sm text-muted">
          There is no audio or hands-on version, so if you prefer hearing or doing, neither format here matches your
          preference. You can still see how the two formats compare for you.
        </p>
        <Caveat>
          With {N} questions per format, one lucky guess moves a score by one, and the two plants may differ in how
          memorable their facts happen to be. One person&apos;s result here proves nothing either way about learning styles.
        </Caveat>
      </Intro>

      <Card title={phase.s === "setup" ? "1. Your preference" : undefined}>
        {phase.s === "setup" && (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              begin();
            }}
          >
            <fieldset className="space-y-2">
              <legend className={legend}>Which way do you prefer to learn?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PREFS.map((p) => (
                  <label key={p.id} className={choice}>
                    <input type="radio" name="pref" value={p.id} checked={pref === p.id} onChange={() => setPref(p.id)} className="mt-1" />
                    <span>
                      <span className="font-medium">{p.label}</span>
                      <span className="block text-muted">{p.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-2">
              <legend className={legend}>Which format do you expect to remember better?</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["diagram", "text", "same"] as const).map((x) => (
                  <label key={x} className={choice}>
                    <input type="radio" name="expect" value={x} checked={expect === x} onChange={() => setExpect(x)} className="mt-1" />
                    <span className="font-medium">{x === "same" ? "About the same" : x === "diagram" ? "The labelled diagram" : "The plain text"}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap items-center gap-3">
              <Btn type="submit" disabled={!pref || !expect}>
                Start studying
              </Btn>
              {(!pref || !expect) && <p className="text-sm text-muted">Answer both questions to start.</p>}
            </div>
          </form>
        )}

        {phase.s === "study" && plan && (
          <div className="space-y-3">
            <Stage stageRef={stageRef} label={`Study material ${phase.index + 1} of 2`} interactive height={430}>
              <StudyPanel set={plan.sets[phase.index]} index={phase.index} left={phase.left} />
            </Stage>
            <div className="flex flex-wrap gap-2">
              <Btn kind="secondary" onClick={() => setPhase(afterStudy(phase.index))}>
                {phase.index === 0 ? "I'm ready for the second plant" : "I'm ready for the questions"}
              </Btn>
              <Btn kind="secondary" onClick={abort}>
                Stop
              </Btn>
            </div>
          </div>
        )}

        {phase.s === "test" && plan && currentTest !== null && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              void submitTest();
            }}
          >
            <h2 ref={testRef} tabIndex={-1} className="font-semibold outline-none">
              Questions {phase.step + 1} of 2: {PLANTS[plan.sets[currentTest].plant].name.toLowerCase()}
            </h2>
            <p className="text-sm text-muted">Pick one answer for each question. The material is hidden now.</p>
            {plan.questions[currentTest].map((q, qi) => (
              <fieldset key={q.prompt} className="space-y-2">
                <legend className={legend}>
                  {qi + 1}. {q.prompt}
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((o, oi) => (
                    <label key={o} className={choice}>
                      <input
                        type="radio"
                        name={`q${qi}`}
                        checked={answers[qi] === oi}
                        onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className="mt-1"
                      />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="flex flex-wrap items-center gap-3">
              <Btn type="submit" disabled={Object.keys(answers).length < N}>
                {phase.step === 0 ? "Next plant" : "See my result"}
              </Btn>
              <Btn kind="secondary" onClick={abort}>
                Stop
              </Btn>
              <p className="text-sm text-muted">
                {Object.keys(answers).length} of {N} answered
              </p>
            </div>
          </form>
        )}

        {phase.s === "done" && (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm">Done. Your result is below.</p>
            <Btn onClick={() => setPhase({ s: "setup" })}>Run it again</Btn>
          </div>
        )}
      </Card>

      {result && <Result r={result} saveState={saveState} />}

      <Typical
        sources={[
          { text: "Pashler, McDaniel, Rohrer and Bjork (2008). Learning styles: concepts and evidence. Psychological Science in the Public Interest 9(3).", doi: "10.1111/j.1539-6053.2009.01038.x" },
          { text: "Rogowsky, Calhoun and Tallal (2015). Matching learning style to instructional method: effects on comprehension. Journal of Educational Psychology 107(1).", doi: "10.1037/a0037478" },
          { text: "Kornell and Bjork (2008). Learning concepts and categories: is spacing the 'enemy of induction'? Psychological Science 19(6).", doi: "10.1111/j.1467-9280.2008.02127.x" },
          { text: "Course library: Module 0, lesson w1-l2 (interleaving, desirable difficulties and the learning-styles myth); replication file entry learning-styles (status: failed)." },
        ]}
      >
        <p>
          <strong>Learning styles</strong> is the belief that people learn best when teaching matches a preferred style
          (visual, auditory, kinaesthetic or reading). The testable version is the <strong>meshing hypothesis</strong>:
          matching instruction to a person&apos;s style improves how much they learn. A preference on its own is not that
          claim. People do have preferences; the question is whether matching them helps.
        </p>
        <p>
          Pashler, McDaniel, Rohrer and Bjork (2008) set out what a proper test needs: assign people with different styles
          at random to different teaching methods, and show that the best method <em>differs by style</em> (people who
          prefer pictures do best with pictures, and people who prefer text do best with text). Their review found almost
          no studies with that design, and the few that had it contradicted the hypothesis.
        </p>
        <p>
          Rogowsky, Calhoun and Tallal (2015) tested 121 adults who preferred listening or reading on material in audio
          and in text form, and found no significant relationship between a person&apos;s preference and any benefit from
          the matching format. Its randomised part was small (61 people, about 10 per subgroup), so it is one piece of
          evidence rather than a final word. The replication file codes learning styles as <strong>failed</strong>: there
          is no adequate evidence for the meshing hypothesis.
        </p>
        <p>
          Why a preference is not evidence: it reports what feels best, and feelings about how we learn are a poor guide.
          In Kornell and Bjork (2008), 78% of participants were better at telling artists apart after studying their
          paintings mixed together, yet 78% judged studying one artist at a time as good or better.
        </p>
        <p>
          What does hold up is that good teaching uses the format that suits the <em>content</em> (draw the map, play the
          sound), for everyone. Still open: whether this verdict is too harsh for real differences in ability, such as
          spatial skill, which are not the same thing as a preference.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Preference", cell: (d) => PREF_LABEL[d.preference] },
          { label: "Expected better", cell: (d) => EXPECT_LABEL[d.expect] },
          { label: "Diagram", cell: (d) => `${d.score.diagram} of ${d.n}` },
          { label: "Text", cell: (d) => `${d.score.text} of ${d.n}` },
        ]}
      />
    </div>
  );
}

function StudyPanel({ set, index, left }: { set: StudySet; index: number; left: number }) {
  const plant = PLANTS[set.plant];
  return (
    <div className="flex h-full w-full flex-col px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <p>
          <span className="font-semibold">
            Plant {index + 1} of 2: {plant.name.toLowerCase()}
          </span>{" "}
          <span className="opacity-70">({plant.kind}, shown as {FORMAT_LABEL[set.format]})</span>
        </p>
        <p className="tabular-nums opacity-80" aria-hidden>
          {left} s
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center">
        {set.format === "diagram" ? (
          <PlantDiagram plant={plant} />
        ) : (
          <div className="max-w-2xl space-y-3 text-lg leading-relaxed">
            {plant.prose.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** A stylised plant with eight labelled parts: even-numbered facts on the left, odd on the right, top to bottom. */
function PlantDiagram({ plant }: { plant: Plant }) {
  const W = 660;
  const H = 360;
  const cx = W / 2;
  const BOX_W = 232;
  const BOX_H = 38;
  const anchorY = (i: number) => 34 + i * 40;
  const water = plant.id === "vessmoor";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-3xl"
      role="img"
      aria-label={`Labelled diagram of ${plant.name.toLowerCase()}: ${plant.facts.map((f) => `${f.part}, ${f.does}`).join("; ")}.`}
    >
      {water && <path d={`M ${cx - 70} 96 q 17.5 -8 35 0 t 35 0 t 35 0 t 35 0`} fill="none" stroke="#60a5fa" strokeWidth="2" opacity="0.7" />}
      <line x1={cx} x2={cx} y1={30} y2={H - 40} stroke={STAGE_FG} strokeWidth="4" opacity="0.6" strokeLinecap="round" />
      <circle cx={cx} cy={30} r="14" fill="none" stroke={STAGE_FG} strokeWidth="3" opacity="0.7" />
      {[130, 175, 220].map((y, i) => (
        <g key={y} opacity="0.55">
          <ellipse cx={cx - 26} cy={y} rx="24" ry="9" fill="none" stroke={STAGE_FG} strokeWidth="2" transform={`rotate(${-20 - i * 5} ${cx - 26} ${y})`} />
          <ellipse cx={cx + 26} cy={y + 20} rx="24" ry="9" fill="none" stroke={STAGE_FG} strokeWidth="2" transform={`rotate(${20 + i * 5} ${cx + 26} ${y + 20})`} />
        </g>
      ))}
      {[-34, -14, 10, 30].map((dx) => (
        <path key={dx} d={`M ${cx} ${H - 40} q ${dx / 2} 18 ${dx} 34`} fill="none" stroke={STAGE_FG} strokeWidth="2" opacity="0.5" />
      ))}
      {plant.facts.map((f, i) => {
        const left = i % 2 === 0;
        const y = anchorY(i);
        const ax = cx + (left ? -8 : 8);
        const bx = left ? 8 : W - 8 - BOX_W;
        const edge = left ? bx + BOX_W : bx;
        return (
          <g key={f.part}>
            <line x1={edge} x2={ax} y1={y} y2={y} stroke="#facc15" strokeWidth="1.2" opacity="0.8" />
            <circle cx={ax} cy={y} r="4" fill="#facc15" />
            <rect x={bx} y={y - BOX_H / 2} width={BOX_W} height={BOX_H} rx="6" fill="#ffffff10" stroke="#ffffff40" />
            <text x={bx + 10} y={y - 3} fontSize="14" fontWeight="600" fill={STAGE_FG}>
              {f.part}
            </text>
            <text x={bx + 10} y={y + 13} fontSize="12.5" fill={STAGE_FG} opacity="0.85">
              {f.does}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Result({ r, saveState }: { r: LsData; saveState: "idle" | "saving" | "saved" | "error" }) {
  const matched = MATCH[r.preference];
  const other: Format | null = matched === "diagram" ? "text" : matched === "text" ? "diagram" : null;
  const better: Format | null = r.score.diagram > r.score.text ? "diagram" : r.score.text > r.score.diagram ? "text" : null;
  const diff = Math.abs(r.score.diagram - r.score.text);

  let verdict: string;
  if (!matched || !other) {
    verdict = `You prefer ${PREF_LABEL[r.preference].toLowerCase()}, and neither format here matches that, so this run cannot line your preference up with a matched format. `;
  } else if (r.score[matched] > r.score[other]) {
    verdict = `You did better with the ${FORMAT_LABEL[matched]}, the format that matches your preference, by ${diff} ${diff === 1 ? "question" : "questions"}. `;
  } else if (r.score[matched] < r.score[other]) {
    verdict = `You did better with the ${FORMAT_LABEL[other]}, the format that does not match your preference, by ${diff} ${diff === 1 ? "question" : "questions"}. `;
  } else {
    verdict = "You scored the same with both formats. ";
  }
  const expectation =
    r.expect === "same"
      ? better
        ? `You expected about the same; the ${FORMAT_LABEL[better]} came out ahead.`
        : "You expected about the same, and that is what happened."
      : better === r.expect
        ? `You expected the ${FORMAT_LABEL[r.expect]} to work better, and it did.`
        : better
          ? `You expected the ${FORMAT_LABEL[r.expect]} to work better, but the ${FORMAT_LABEL[better]} came out ahead.`
          : `You expected the ${FORMAT_LABEL[r.expect]} to work better, but the scores were level.`;

  return (
    <Card title="Your result">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Your preference" value={PREF_LABEL[r.preference]} note={matched ? `matches the ${FORMAT_LABEL[matched]}` : "no matching format here"} />
        <Stat label="Labelled diagram" value={`${r.score.diagram} of ${r.n}`} note={PLANTS[r.diagramPlant].name.toLowerCase()} />
        <Stat
          label="Plain text"
          value={`${r.score.text} of ${r.n}`}
          note={PLANTS[r.diagramPlant === "ombrel" ? "vessmoor" : "ombrel"].name.toLowerCase()}
        />
      </div>
      <div className="mt-4">
        <BarChart
          label={`Questions right out of ${r.n}: labelled diagram ${r.score.diagram}, plain text ${r.score.text}. Guessing alone would average 2.`}
          max={r.n}
          bars={[
            { label: matched === "diagram" ? "Diagram (your preference)" : "Diagram", value: r.score.diagram, color: C.a },
            { label: matched === "text" ? "Text (your preference)" : "Text", value: r.score.text, color: C.b },
          ]}
          refs={[{ value: r.n / 4, label: "guessing" }]}
        />
      </div>
      <p className="mt-3 text-sm">
        {verdict}
        {expectation}
      </p>
      <div className="mt-4 rounded-lg border border-line px-4 py-3 text-sm leading-relaxed">
        <p className="font-semibold">One person&apos;s result here proves nothing either way.</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            A difference of one or two questions is within what luck alone produces with {r.n} questions per format, and
            the two plants may not be equally easy.
          </li>
          <li>
            Even a big win for your preferred format would not show that matching helps. It could be that this format
            suits this kind of material for everyone, or that you simply find these facts easier.
          </li>
          <li>
            The meshing hypothesis is a claim about groups: people with different preferences would each have to do best
            with their own format. Only a study that randomly assigns many people to formats can show that pattern.
          </li>
        </ul>
      </div>
      <div className="mt-2">
        <SaveNote state={saveState} />
      </div>
    </Card>
  );
}
