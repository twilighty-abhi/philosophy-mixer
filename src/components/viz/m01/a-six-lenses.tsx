"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Lens = "biological" | "evolutionary" | "cognitive" | "behavioural" | "psychodynamic" | "sociocultural";
type Level = 0 | 1 | 2 | 3 | 4;

const LEVELS = ["Neurons and hormones", "Brain systems", "Thoughts and feelings", "The person and their habits", "Groups and culture"];

const LENSES: Record<Lens, { label: string; question: string; method: string; misses: string; level: Level }> = {
  biological: {
    label: "Biological",
    question: "What is happening in the brain, hormones and genes?",
    method: "Brain imaging, lesion studies, drug studies, genetics.",
    misses: "A brain correlate is not a full explanation of why this person, in this situation, acts this way.",
    level: 0,
  },
  evolutionary: {
    label: "Evolutionary",
    question: "What problem might this tendency have helped our ancestors solve?",
    method: "Comparing species and cultures; testing predictions about adaptations.",
    misses: "Says why a mechanism exists, not why one person differs from another. Some claims are hard to test.",
    level: 1,
  },
  cognitive: {
    label: "Cognitive",
    question: "What information is being processed, and what thoughts and beliefs are involved?",
    method: "Reaction times, errors, memory and attention tasks.",
    misses: "Can leave out the body, emotion, history and setting.",
    level: 2,
  },
  behavioural: {
    label: "Behavioural",
    question: "What triggers the behaviour, and what consequences keep it going?",
    method: "Observing behaviour; changing rewards and cues and watching what changes.",
    misses: "Has little to say about what the experience is like from the inside.",
    level: 3,
  },
  psychodynamic: {
    label: "Psychodynamic and humanistic",
    question: "What does this mean to the person, and what motives might they not fully see?",
    method: "Interviews, case studies, the person's own account.",
    misses: "Weaker as experimental science; meanings are hard to test.",
    level: 3,
  },
  sociocultural: {
    label: "Sociocultural",
    question: "What norms, groups and cultural expectations shape it?",
    method: "Cross-cultural comparison, surveys, studies of groups and norms.",
    misses: "Can underplay individual differences and biology.",
    level: 4,
  },
};

const SCENARIOS: { id: string; label: string; scene: string; takes: Record<Lens, string> }[] = [
  {
    id: "sleep",
    label: "Can't sleep before an exam",
    scene: "A student lies awake for hours the night before an important exam.",
    takes: {
      biological: "Stress hormones and an aroused nervous system make it hard for the brain to switch into sleep.",
      evolutionary: "An alarm system that keeps us alert before a threat may have helped ancestors survive danger. An exam sets it off even though staying awake does not help.",
      cognitive: "Anxious thoughts (\"if I fail, everything is ruined\") keep running, and each one is treated as urgent.",
      behavioural: "Weeks of scrolling in bed have linked the bed with being awake and alert. The habit runs on its own.",
      psychodynamic: "The exam may stand for something bigger: proving worth to a parent, or fear of being found out.",
      sociocultural: "A culture that treats grades as a measure of a person's value raises the stakes of one night.",
    },
  },
  {
    id: "procrastination",
    label: "Procrastinating",
    scene: "Someone keeps putting off a task they know matters, and tidies their desk instead.",
    takes: {
      biological: "Differences in brain systems for reward and self-control may make the quick pay-off of tidying feel stronger.",
      evolutionary: "Minds may be tuned to favour rewards available now over rewards that may or may not arrive much later.",
      cognitive: "The task is seen as huge and vague, so the first step is never defined, and the mind avoids it.",
      behavioural: "Avoiding the task brings instant relief from discomfort. That relief reinforces the avoiding.",
      psychodynamic: "Not starting protects self-esteem: if you never really try, you can never really fail.",
      sociocultural: "Work cultures that are always online make tasks feel endless; peers who also delay make it normal.",
    },
  },
  {
    id: "roadrage",
    label: "Road rage",
    scene: "A driver who is calm at home shouts and leans on the horn when cut off in traffic.",
    takes: {
      biological: "A sudden threat triggers a fast surge of arousal before slower, calming systems catch up.",
      evolutionary: "Responding strongly to someone who takes your place or puts you in danger may once have protected status and safety.",
      cognitive: "The driver reads the other's move as deliberate (\"he did that on purpose\"), which turns fear into anger.",
      behavioural: "Shouting has, in the past, been followed by a feeling of release, so it has become the habitual response.",
      psychodynamic: "Frustration from elsewhere, such as work, is let out on a stranger who cannot answer back.",
      sociocultural: "Cars make other drivers anonymous, and local driving norms make horn use more or less acceptable.",
    },
  },
];

const W = 300;
const H = 300;

export function SixLenses({ scenario: initial = "sleep" }: { scenario?: string }) {
  const [sc, setSc] = useState(SCENARIOS.some((s) => s.id === initial) ? initial : "sleep");
  const [lens, setLens] = useState<Lens>("biological");
  const [seen, setSeen] = useState<Lens[]>(["biological"]);
  const scenario = SCENARIOS.find((s) => s.id === sc) ?? SCENARIOS[0];
  const L = LENSES[lens];

  function pick(l: Lens) {
    setLens(l);
    setSeen((s) => (s.includes(l) ? s : [...s, l]));
  }

  return (
    <Frame
      title="One behaviour, six lenses"
      caption="The explanations are illustrations written for this course, not research findings. Each shows the kind of answer a perspective gives. Several can be true at once, because they answer different questions at different levels."
    >
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <Pill key={s.id} active={sc === s.id} onClick={() => setSc(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm font-medium">{scenario.scene}</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_260px]">
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a perspective">
            {(Object.keys(LENSES) as Lens[]).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lens === l}
                onClick={() => pick(l)}
                className={`rounded-lg border px-3 py-1.5 text-sm ${lens === l ? "border-foreground font-semibold" : "border-line"}`}
              >
                {LENSES[l].label}
                {seen.includes(l) && lens !== l ? " ✓" : ""}
              </button>
            ))}
          </div>
          <div className="mt-3 space-y-2 rounded-lg border border-line p-4 text-sm">
            <p className="text-muted">The {L.label.toLowerCase()} lens asks:</p>
            <p className="font-semibold">{L.question}</p>
            <p>
              <span className="text-muted">A possible answer: </span>
              {scenario.takes[lens]}
            </p>
            <p>
              <span className="text-muted">Typical methods: </span>
              {L.method}
            </p>
            <p>
              <span className="text-muted">What it can miss: </span>
              {L.misses}
            </p>
          </div>
          <p className="mt-2 text-xs text-muted">
            {seen.length} of 6 lenses tried.{seen.length === 6 ? " Which two together give the most useful account?" : ""}
          </p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Levels of explanation, from neurons at the centre to culture at the edge. The ${L.label} lens works mainly at the level of ${LEVELS[L.level].toLowerCase()}.`}>
          {LEVELS.map((name, i) => {
            const idx = LEVELS.length - 1 - i;
            const r = 30 + idx * 27;
            const on = idx === L.level;
            return (
              <g key={name}>
                <circle cx={W / 2} cy={H / 2} r={r} fill={on ? C.a : "transparent"} fillOpacity={on ? 0.18 : 0} stroke={on ? C.a : C.grid} strokeWidth={on ? 2.5 : 1.5} />
              </g>
            );
          })}
          {LEVELS.map((name, idx) => {
            const r = 30 + idx * 27;
            const on = idx === L.level;
            return (
              <text key={name} x={W / 2} y={H / 2 - r + (idx === 0 ? 34 : 17)} textAnchor="middle" fontSize="10" fill={on ? "currentColor" : C.soft} fontWeight={on ? 700 : 400}>
                {name}
              </text>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
}
