// Registry of interactive labs. Plain data with no server imports, so both server
// pages and client components can read it. Module pages can call `labsFor` to link
// to the labs that belong to a given week.

export type LabMeta = {
  /** URL slug and the key results are saved under (must match /^[a-z0-9-]{1,40}$/). */
  id: string;
  title: string;
  /** One line for the index card. */
  description: string;
  /** Module slug from MODULES in src/lib/content.ts. */
  module: string;
  week: number;
  /** Rough time to complete one run. */
  minutes: number;
  /** Other places in the course that use the same lab. */
  alsoIn?: { module: string; week: number }[];
};

export const LABS: LabMeta[] = [
  {
    id: "retrieval-practice",
    title: "Retrieval versus rereading",
    description: "Study two word lists, one by rereading and one by recalling, rate your confidence, then test both now and again tomorrow.",
    module: "00-orientation",
    week: 1,
    minutes: 12,
  },
  {
    id: "learning-styles-check",
    title: "Learning-styles check",
    description: "Say how you prefer to learn, study the same kind of facts as a diagram and as text, and compare your preference with your scores.",
    module: "00-orientation",
    week: 1,
    minutes: 6,
  },
  {
    id: "review-schedule-builder",
    title: "Review schedule builder",
    description: "Pick a start date and the date you need the material for, and get review dates with widening gaps as a calendar file.",
    module: "00-orientation",
    week: 1,
    minutes: 4,
  },
  {
    id: "fish-for-significance",
    title: "Fish for significance",
    description: "Hunt through pure noise until something is 'significant', then see how often that flexibility produces false positives.",
    module: "00-orientation",
    week: 2,
    minutes: 15,
  },
  {
    id: "preregistration-writer",
    title: "Write a preregistration",
    description: "Write a one-paragraph plan for a question of your own: hypothesis, measure, sample, stopping rule, analysis and what would count against it.",
    module: "00-orientation",
    week: 2,
    minutes: 10,
  },
  {
    id: "reaction-time",
    title: "Simple and choice reaction time",
    description: "Measure how fast you respond to one signal and to a choice between two, then use Donders' subtraction.",
    module: "01-foundations",
    week: 1,
    minutes: 5,
  },
  {
    id: "digit-span",
    title: "Digit span and chunking",
    description: "Find the longest string of digits you can repeat back, with and without grouped presentation.",
    module: "01-foundations",
    week: 2,
    minutes: 8,
    alsoIn: [{ module: "03-cognition", week: 2 }],
  },
  {
    id: "muller-lyer",
    title: "Müller-Lyer illusion",
    description: "Adjust a line until it looks equal to one with different fins, and measure the size of the illusion in percent.",
    module: "02-brain-biology",
    week: 6,
    minutes: 4,
    alsoIn: [{ module: "01-foundations", week: 6 }],
  },
  {
    id: "stroop",
    title: "Stroop task",
    description: "Name the ink colour of colour words and measure how much a conflicting word slows you down.",
    module: "03-cognition",
    week: 1,
    minutes: 5,
  },
  {
    id: "change-blindness",
    title: "Change blindness flicker task",
    description: "Two versions of a scene alternate with a blank between them. Time how long it takes to find the change.",
    module: "03-cognition",
    week: 1,
    minutes: 6,
  },
  {
    id: "anchoring",
    title: "Anchoring",
    description: "Estimate quantities after seeing a random high or low number, and see how far your answers moved toward it.",
    module: "04-judgment-decisions",
    week: 1,
    minutes: 6,
    alsoIn: [{ module: "08-influence-persuasion", week: 3 }],
  },
  {
    id: "prisoners-dilemma",
    title: "Iterated prisoner's dilemma",
    description: "Play repeated rounds against four hidden strategies, guess which was which, and compare your score.",
    module: "07-social-psychology",
    week: 6,
    minutes: 8,
  },
];

export function getLab(id: string): LabMeta | undefined {
  return LABS.find((l) => l.id === id);
}

/** Labs that belong to a module (and optionally a week), including ones listed under `alsoIn`. */
export function labsFor(module: string, week?: number): LabMeta[] {
  return LABS.filter(
    (l) =>
      (l.module === module && (week === undefined || l.week === week)) ||
      (l.alsoIn ?? []).some((a) => a.module === module && (week === undefined || a.week === week)),
  );
}
