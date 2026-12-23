"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Track = "roots" | "schools" | "cognitive" | "testing" | "people";

type Event = {
  id: string;
  /** Position on the axis. Use 0 for "before 1800" items with no exact date. */
  year: number;
  /** The date as it should be shown, e.g. "1873-74" or "1600s". */
  when: string;
  who: string;
  what: string;
  detail: string;
  track: Track;
  /** Marks a date that complicates the tidy textbook story. Shown only with the "fuller picture" toggle. */
  caveat?: boolean;
};

// Every date and detail below comes from the module 1 research briefs.
const EVENTS: Event[] = [
  { id: "descartes", year: 0, when: "1600s", who: "Descartes", what: "Mind and body", detail: "Argued that mind and body are different substances that interact. The mind-body problem is one of the questions psychology inherited.", track: "roots" },
  { id: "locke", year: 0, when: "Before 1800", who: "Locke", what: "The blank slate", detail: "Described the infant mind as a blank slate shaped by experience, against the view that ideas are innate. An early form of the nature-nurture question.", track: "roots" },
  { id: "fechner1840", year: 1845, when: "1840s on", who: "Fechner", what: "Psychological experiments", detail: "Some accounts credit Fechner with psychological experiments from the 1840s onward, decades before the conventional founding date.", track: "roots", caveat: true },
  { id: "helmholtz", year: 1850, when: "1850", who: "Helmholtz", what: "Nerve signals take time", detail: "Measured the speed of a nerve signal and showed it is finite. His first human estimate was about 60 metres per second; later work found nearer 26 to 34.", track: "roots" },
  { id: "fechner1860", year: 1860, when: "1860", who: "Fechner", what: "Elemente der Psychophysik", detail: "Showed that the link between a physical stimulus and the sensation it causes could be measured. Many historians treat it as a starting point of scientific psychology.", track: "roots" },
  { id: "donders", year: 1868, when: "1868", who: "Donders", what: "The subtraction method", detail: "Estimated how long a mental step takes by subtracting simple reaction time from the time for a more complex task.", track: "roots" },
  { id: "wundtbook", year: 1873.5, when: "1873-74", who: "Wilhelm Wundt", what: "Principles of Physiological Psychology", detail: "Wundt's textbook, published several years before his laboratory was formally recognised.", track: "roots" },
  { id: "galton", year: 1874, when: "1874", who: "Francis Galton", what: "\"Nature and Nurture\" in a title", detail: "The pairing appears in the title of his 1874 book and his 1876 twins paper. He popularised it; whether he coined it is not confirmed. He also measured individual differences such as reaction times.", track: "testing" },
  { id: "jameslab", year: 1875, when: "1874-75", who: "William James", what: "A demonstration lab at Harvard", detail: "Some accounts credit James with a demonstration laboratory at Harvard as early as 1874-75, before Leipzig.", track: "roots", caveat: true },
  { id: "wundtlab", year: 1879, when: "1879", who: "Wilhelm Wundt", what: "The Leipzig laboratory", detail: "The conventional founding year of experimental psychology: the university formally recognised Wundt's laboratory. A convenient milestone, not a clean origin.", track: "roots" },
  { id: "jamesemotion", year: 1884, when: "1884", who: "William James", what: "\"What is an emotion?\"", detail: "Proposed that bodily changes come first and the feeling is our perception of them.", track: "schools" },
  { id: "ebbinghaus", year: 1885, when: "1885", who: "Ebbinghaus", what: "Measuring memory", detail: "Studied memory and forgetting by measuring them, without relying on introspection.", track: "roots" },
  { id: "jamesprinciples", year: 1890, when: "1890", who: "William James", what: "The Principles of Psychology", detail: "A very influential two-volume synthesis. Describes consciousness as a continuous stream and asks what mental life is for.", track: "schools" },
  { id: "washburn", year: 1894, when: "1894", who: "Margaret Floy Washburn", what: "First woman psychology PhD", detail: "Earned her PhD at Cornell, the first woman to earn a psychology PhD.", track: "people" },
  { id: "thorndike", year: 1898, when: "1898", who: "Thorndike", what: "Puzzle boxes", detail: "His dissertation with cats, dogs and chicks led to the law of effect. The name and fuller statement came later, around 1911.", track: "schools" },
  { id: "freud1900", year: 1900, when: "1900", who: "Sigmund Freud", what: "The Interpretation of Dreams", detail: "Dated 1900. Freud's psychoanalysis was both a theory of the mind and a talking treatment.", track: "schools" },
  { id: "pavlov", year: 1904, when: "1904", who: "Pavlov", what: "Nobel Prize, for digestion", detail: "The prize was for the physiology of digestion, not for conditioning.", track: "schools" },
  { id: "binet", year: 1905, when: "1905", who: "Alfred Binet and Théodore Simon", what: "First practical intelligence scale", detail: "A scale of 30 items ordered by difficulty, built to find children who needed extra help at school. A 1908 revision had 58 items.", track: "testing" },
  { id: "calkins", year: 1905.4, when: "1905", who: "Mary Whiton Calkins", what: "APA president", detail: "Completed the requirements for a Harvard PhD in the mid-1890s but was refused the degree because she was a woman. Later APA president.", track: "people" },
  { id: "wertheimer", year: 1912, when: "1912", who: "Wertheimer", what: "The phi phenomenon", detail: "Two separate flashing lights are seen as one moving light. Widely recognised as the start of Gestalt psychology.", track: "schools" },
  { id: "watson", year: 1913, when: "1913", who: "Watson", what: "The behaviourist manifesto", detail: "Psychology should predict and control behaviour. Introspection is unscientific because no one else can check it.", track: "schools" },
  { id: "army", year: 1918, when: "1917-19", who: "Yerkes and colleagues", what: "US Army Alpha and Beta tests", detail: "About 1.7 million recruits examined, according to a secondary source citing Yerkes's report. Results were later used in arguments for immigration restriction and eugenics.", track: "testing" },
  { id: "albert", year: 1920, when: "1920", who: "Watson and Rayner", what: "Little Albert", detail: "Claimed to condition fear in one infant. No control group, serious ethical problems, and exaggerated in later retellings.", track: "schools" },
  { id: "sumner", year: 1920.4, when: "1920", who: "Francis Sumner", what: "First African American psychology PhD", detail: "Clark University, 14 June 1920.", track: "people" },
  { id: "egoid", year: 1923, when: "1923", who: "Sigmund Freud", what: "The Ego and the Id", detail: "Proposed the id, ego and superego: interpretive constructs, not brain regions.", track: "schools" },
  { id: "stroop", year: 1935, when: "1935", who: "Stroop", what: "The Stroop effect", detail: "A lab finding about interference that has replicated, an example of the lab tradition outliving introspection.", track: "cognitive" },
  { id: "clark", year: 1939, when: "1939", who: "Kenneth and Mamie Clark", what: "Children's racial identification", detail: "Studied how young Black children identified racially, using dolls.", track: "people" },
  { id: "maslow", year: 1943, when: "1943", who: "Maslow", what: "A theory of human motivation", detail: "Proposed a priority order of needs. He never drew the pyramid.", track: "schools" },
  { id: "tolman", year: 1948, when: "1948", who: "Tolman", what: "Cognitive maps", detail: "Argued from maze experiments that rats form spatial representations, not just stimulus-response chains.", track: "cognitive" },
  { id: "brown", year: 1954, when: "1954", who: "US Supreme Court", what: "Brown v. Board of Education", detail: "Kenneth Clark's work was one of seven works cited in footnote 11 of the ruling.", track: "people" },
  { id: "miller", year: 1956, when: "1956", who: "Miller", what: "The magical number seven", detail: "About seven items in short-term memory, and chunking lets us handle more. First given as a talk on 15 April 1955.", track: "cognitive" },
  { id: "mit", year: 1956.7, when: "11 Sept 1956", who: "MIT symposium", what: "A remembered birthday", detail: "Miller later recalled the second day of an MIT symposium on information theory as the moment cognitive science was conceived. A retrospective origin date.", track: "cognitive", caveat: true },
  { id: "rogers", year: 1957, when: "1957", who: "Carl Rogers", what: "Conditions for change", detail: "Genuineness, unconditional positive regard and empathic understanding.", track: "schools" },
  { id: "chomsky", year: 1959, when: "1959", who: "Chomsky", what: "Review of Verbal Behavior", detail: "Argued that children's language cannot be explained by reinforcement alone.", track: "cognitive" },
  { id: "breland", year: 1961, when: "1961", who: "Breland and Breland", what: "The misbehaviour of organisms", detail: "Trained animals drifted back to species-typical behaviours: instinctive drift.", track: "schools" },
  { id: "garcia", year: 1966, when: "1966", who: "Garcia and Koelling", what: "Taste and illness", detail: "Rats linked taste to illness but not to shock, and light and sound to shock but not to illness.", track: "schools" },
  { id: "neisser", year: 1967, when: "1967", who: "Ulric Neisser", what: "Cognitive Psychology", detail: "Described by OpenStax as the first cognitive psychology textbook.", track: "cognitive" },
  { id: "gergen", year: 1973, when: "1973", who: "Gergen", what: "Social psychology as history", detail: "Argued that some social findings reflect their historical moment rather than universal laws.", track: "people" },
  { id: "engel", year: 1977, when: "1977", who: "Engel", what: "The biopsychosocial model", detail: "Illness cannot be explained by biology alone; psychological and social factors must be included.", track: "cognitive" },
  { id: "gould", year: 1981, when: "1981", who: "Stephen Jay Gould", what: "The Mismeasure of Man", detail: "Argued that prejudice shaped skull measurement and intelligence testing, using Samuel Morton as a central example.", track: "testing" },
  { id: "leahey", year: 1992, when: "1992", who: "Leahey", what: "The mythical revolutions", detail: "Argued that the \"revolutions\" of American psychology are partly myths told in hindsight.", track: "cognitive", caveat: true },
  { id: "cowan", year: 2001, when: "2001", who: "Cowan", what: "The magical number four", detail: "With chunking and rehearsal controlled, short-term memory holds about three to five chunks.", track: "cognitive" },
  { id: "lewis", year: 2011, when: "2011", who: "Lewis and colleagues", what: "Remeasuring Morton's skulls", detail: "Remeasured 308 of the 670 skulls and concluded Morton did not manipulate his data. Others reply that Gould's critique largely holds.", track: "testing" },
  { id: "manylabs", year: 2018, when: "2018", who: "Many Labs 2", what: "28 findings, 36 countries", detail: "Tested 28 findings in 125 samples; 15 of 28 replicated in the same direction.", track: "people" },
];

const SHORT: Record<string, string> = {
  descartes: "Descartes", locke: "Locke", fechner1840: "Fechner", helmholtz: "Helmholtz", fechner1860: "Fechner", donders: "Donders",
  wundtbook: "Wundt", galton: "Galton", jameslab: "James", wundtlab: "Wundt", jamesemotion: "James", ebbinghaus: "Ebbinghaus",
  jamesprinciples: "James", washburn: "Washburn", thorndike: "Thorndike", freud1900: "Freud", pavlov: "Pavlov", binet: "Binet",
  calkins: "Calkins", wertheimer: "Wertheimer", watson: "Watson", army: "Army tests", albert: "Little Albert", sumner: "Sumner",
  egoid: "Freud", stroop: "Stroop", clark: "Clarks", maslow: "Maslow", tolman: "Tolman", brown: "Brown v. Board", miller: "Miller",
  mit: "MIT", rogers: "Rogers", chomsky: "Chomsky", breland: "Brelands", garcia: "Garcia", neisser: "Neisser", gergen: "Gergen",
  engel: "Engel", gould: "Gould", leahey: "Leahey", cowan: "Cowan", lewis: "Lewis", manylabs: "Many Labs 2",
};

const TRACK_LABEL: Record<Track, string> = {
  roots: "Roots and first labs",
  schools: "Schools of thought",
  cognitive: "Cognitive turn and after",
  testing: "Testing",
  people: "Who was included",
};

const TRACK_COLOUR: Record<Track, string> = {
  roots: C.a,
  schools: C.b,
  cognitive: C.good,
  testing: C.bad,
  people: "#7c3aed",
};

const W = 680;
const H = 150;
const PAD = { l: 70, r: 16 };

export function HistoryTimeline({
  title = "Timeline: where the questions and methods came from",
  caption,
  tracks,
  from = 1840,
  to = 2020,
  start,
  showBefore = false,
  fuller = false,
}: {
  title?: string;
  caption?: string;
  tracks?: Track[];
  from?: number;
  to?: number;
  start?: string;
  showBefore?: boolean;
  fuller?: boolean;
}) {
  const [showCaveats, setShowCaveats] = useState(fuller);
  const active = new Set<Track>(tracks && tracks.length ? tracks : (Object.keys(TRACK_LABEL) as Track[]));
  const list = EVENTS.filter(
    (e) => active.has(e.track) && (showCaveats || !e.caveat) && (e.year === 0 ? showBefore : e.year >= from && e.year <= to),
  );
  const [sel, setSel] = useState<string>(start && list.some((e) => e.id === start) ? start : (list[0]?.id ?? ""));
  const current = list.find((e) => e.id === sel) ?? list[0];

  const x = (yr: number) => (yr === 0 ? 30 : PAD.l + ((yr - from) / (to - from)) * (W - PAD.l - PAD.r));
  const ticks: number[] = [];
  const step = to - from > 100 ? 20 : to - from > 50 ? 10 : 5;
  for (let t = Math.ceil(from / step) * step; t <= to; t += step) ticks.push(t);
  const lanes = Array.from(active);
  const laneY = (t: Track) => 22 + (lanes.indexOf(t) * 80) / Math.max(1, lanes.length);

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "Click a dot or a name to read what happened. Switch on the fuller picture to see dates that complicate the tidy textbook story."
      }
    >
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {lanes.map((t) => (
          <span key={t} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: TRACK_COLOUR[t] }} />
            {TRACK_LABEL[t]}
          </span>
        ))}
        <label className="ml-auto flex items-center gap-2">
          <input type="checkbox" checked={showCaveats} onChange={(e) => setShowCaveats(e.target.checked)} />
          Show the fuller picture
        </label>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Timeline from ${showBefore ? "before 1800" : from} to ${to} with ${list.length} events. Selected: ${current ? `${current.when}, ${current.who}, ${current.what}` : "none"}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - 34} y2={H - 34} stroke={C.soft} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={10} y2={H - 30} stroke={C.grid} />
            <text x={x(t)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t}
            </text>
          </g>
        ))}
        {showBefore && (
          <text x={30} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
            before
          </text>
        )}
        {list.map((e) => {
          const cx = x(e.year);
          const cy = laneY(e.track);
          const on = current?.id === e.id;
          return (
            <g key={e.id} onClick={() => setSel(e.id)} className="cursor-pointer">
              {on && <line x1={cx} x2={cx} y1={cy} y2={H - 34} stroke={TRACK_COLOUR[e.track]} strokeDasharray="3 3" />}
              <circle
                cx={cx}
                cy={cy}
                r={on ? 8 : 5.5}
                fill={e.caveat ? "none" : TRACK_COLOUR[e.track]}
                stroke={TRACK_COLOUR[e.track]}
                strokeWidth={e.caveat ? 2.5 : on ? 3 : 0}
                strokeDasharray={e.caveat ? "3 2" : undefined}
              />
            </g>
          );
        })}
      </svg>
      {current && (
        <div className="mt-2 rounded-lg border border-line p-4">
          <p className="text-sm text-muted">
            {current.when} · {current.who}
            {current.caveat ? " · complicates the textbook story" : ""}
          </p>
          <p className="mt-1 font-semibold">{current.what}</p>
          <p className="mt-1 text-sm">{current.detail}</p>
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {list.map((e) => (
          <Pill key={e.id} active={current?.id === e.id} onClick={() => setSel(e.id)}>
            {e.year === 0 ? "" : `${Math.floor(e.year)} `}
            {SHORT[e.id] ?? e.who}
          </Pill>
        ))}
      </div>
    </Frame>
  );
}
