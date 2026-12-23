"use client";

import { useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  BarChart,
  Btn,
  Cancelled,
  Caveat,
  Card,
  eventTime,
  focusStage,
  Intro,
  Kbd,
  median,
  PastAttempts,
  pc,
  randInt,
  SaveNote,
  shuffle,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type Run,
} from "./kit";

type Move = "C" | "D";
type Strategy = "allc" | "alld" | "tft" | "random";
const STRATEGIES: { id: Strategy; name: string; rule: string }[] = [
  { id: "allc", name: "Always cooperate", rule: "Cooperates every round, whatever you do." },
  { id: "alld", name: "Always defect", rule: "Defects every round, whatever you do." },
  { id: "tft", name: "Tit-for-tat", rule: "Cooperates in round 1, then copies your previous move." },
  { id: "random", name: "Random", rule: "Cooperates or defects with a coin flip each round." },
];
const LETTERS = ["A", "B", "C", "D"];

/** Points for (you, them). */
function payoff(you: Move, them: Move): [number, number] {
  if (you === "C" && them === "C") return [3, 3];
  if (you === "C" && them === "D") return [0, 5];
  if (you === "D" && them === "C") return [5, 0];
  return [1, 1];
}

function oppMove(s: Strategy, round: number, yourPrev: Move | undefined, coin: Move): Move {
  if (s === "allc") return "C";
  if (s === "alld") return "D";
  if (s === "tft") return round === 0 ? "C" : (yourPrev ?? "C");
  return coin;
}

type Round = { you: Move; them: Move; ms: number };
type Match = { strategy: Strategy; rounds: Round[]; coins: Move[]; guess: Strategy | null };
type PdData = {
  v: 1;
  total: number;
  coopRate: number;
  guessed: number;
  matches: { strategy: Strategy; you: number; them: number; coop: number; rounds: number; guess: Strategy | null }[];
  alt: { allc: number; alld: number; tft: number };
  fastCoop: number;
  slowCoop: number;
};

/** What a fixed policy would have scored against the same opponents (random opponents keep their coin flips). */
function counterfactual(matches: Match[], policy: "allc" | "alld" | "tft") {
  let total = 0;
  for (const m of matches) {
    let prevYou: Move | undefined;
    let prevThem: Move | undefined;
    for (let i = 0; i < m.rounds.length; i++) {
      const you: Move = policy === "allc" ? "C" : policy === "alld" ? "D" : i === 0 ? "C" : (prevThem as Move);
      const them = oppMove(m.strategy, i, prevYou, m.coins[i]);
      total += payoff(you, them)[0];
      prevYou = you;
      prevThem = them;
    }
  }
  return total;
}

function summarise(matches: Match[]): PdData {
  const all = matches.flatMap((m) => m.rounds);
  const cut = median(all.map((r) => r.ms));
  const rate = (rs: Round[]) => rs.filter((r) => r.you === "C").length / Math.max(1, rs.length);
  return {
    v: 1,
    total: all.reduce((s, r) => s + payoff(r.you, r.them)[0], 0),
    coopRate: rate(all),
    guessed: matches.filter((m) => m.guess === m.strategy).length,
    matches: matches.map((m) => ({
      strategy: m.strategy,
      you: m.rounds.reduce((s, r) => s + payoff(r.you, r.them)[0], 0),
      them: m.rounds.reduce((s, r) => s + payoff(r.you, r.them)[1], 0),
      coop: rate(m.rounds),
      rounds: m.rounds.length,
      guess: m.guess,
    })),
    alt: { allc: counterfactual(matches, "allc"), alld: counterfactual(matches, "alld"), tft: counterfactual(matches, "tft") },
    fastCoop: rate(all.filter((r) => r.ms <= cut)),
    slowCoop: rate(all.filter((r) => r.ms > cut)),
  };
}

export function PrisonersDilemmaLab() {
  const { results, status, saveState, save } = useLabResults<PdData>("prisoners-dilemma");
  const [phase, setPhase] = useState<"intro" | "play" | "guess" | "reveal" | "done">("intro");
  const [matchIndex, setMatchIndex] = useState(0);
  const [history, setHistory] = useState<Round[]>([]);
  const [revealText, setRevealText] = useState("");
  const [result, setResult] = useState<PdData | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { start, press, stop } = useRun();

  async function playMatch(run: Run, strategy: Strategy, index: number): Promise<Match> {
    const n = randInt(8, 12);
    const coins: Move[] = Array.from({ length: n }, () => (Math.random() < 0.5 ? "C" : "D"));
    const rounds: Round[] = [];
    setMatchIndex(index);
    setHistory([]);
    setPhase("play");
    for (let i = 0; i < n; i++) {
      const t0 = await run.frame();
      const hit = await run.listen(["c", "d"]).done;
      if (!hit) continue;
      const you: Move = hit.key === "c" ? "C" : "D";
      const them = oppMove(strategy, i, rounds[i - 1]?.you, coins[i]);
      rounds.push({ you, them, ms: Math.max(0, Math.round(hit.t - t0)) });
      setHistory([...rounds]);
      await run.wait(350);
    }
    setPhase("guess");
    const g = await run.listen(["1", "2", "3", "4"]).done;
    const guess = g ? STRATEGIES[Number(g.key) - 1].id : null;
    const s = STRATEGIES.find((x) => x.id === strategy)!;
    setRevealText(`Player ${LETTERS[index]} was "${s.name}". ${s.rule} ${guess === strategy ? "You guessed right." : "You guessed differently."}`);
    setPhase("reveal");
    await run.listen(["space", "next"]).done;
    return { strategy, rounds, coins, guess };
  }

  async function begin() {
    const run = start();
    setResult(null);
    focusStage(stageRef.current);
    try {
      const order = shuffle(STRATEGIES.map((s) => s.id));
      const matches: Match[] = [];
      for (let i = 0; i < order.length; i++) matches.push(await playMatch(run, order[i], i));
      const data = summarise(matches);
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    setPhase("intro");
    setHistory([]);
  }

  const you = history.reduce((s, r) => s + payoff(r.you, r.them)[0], 0);
  const them = history.reduce((s, r) => s + payoff(r.you, r.them)[1], 0);
  const r = result;
  const playing = phase === "play" || phase === "guess" || phase === "reveal";

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          In the <strong>prisoner&apos;s dilemma</strong> two players each choose to <em>cooperate</em> or <em>defect</em>{" "}
          without seeing the other&apos;s choice. Whatever the other player does, defecting earns you more in that round,
          yet if both defect, both do worse than if both had cooperated. Repeating the game changes things, because what you
          do now can shape what the other player does next.
        </p>
        <p>
          You play four short matches, each against a different hidden strategy: always cooperate, always defect,
          tit-for-tat, and random. Each match lasts about ten rounds and ends without warning. Press <Kbd>C</Kbd> to
          cooperate or <Kbd>D</Kbd> to defect. After each match, guess which strategy you faced (<Kbd>1</Kbd> to{" "}
          <Kbd>4</Kbd>). Try to score as many points as you can.
        </p>
        <table className="w-full max-w-md text-sm">
          <thead className="text-xs text-muted">
            <tr>
              <th className="py-1 text-left font-medium">Points (you, them)</th>
              <th className="py-1 font-medium">They cooperate</th>
              <th className="py-1 font-medium">They defect</th>
            </tr>
          </thead>
          <tbody className="text-center tabular-nums">
            <tr className="border-t border-line">
              <td className="py-1 text-left">You cooperate</td>
              <td>3, 3</td>
              <td>0, 5</td>
            </tr>
            <tr className="border-t border-line">
              <td className="py-1 text-left">You defect</td>
              <td>5, 0</td>
              <td>1, 1</td>
            </tr>
          </tbody>
        </table>
        <Caveat>The opponents are simple programs, not people, and no money is at stake, so this shows the logic of the game more than how people play it.</Caveat>
      </Intro>

      <Card>
        <div ref={stageRef} tabIndex={-1} aria-label="Prisoner's dilemma game" className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {phase === "intro" && <p className="text-sm text-muted">Press Start to begin the first match.</p>}
          {playing && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-semibold">Match {matchIndex + 1} of 4: you against Player {LETTERS[matchIndex]}</h3>
                <p className="text-sm tabular-nums">
                  You <strong>{you}</strong> · Player {LETTERS[matchIndex]} <strong>{them}</strong>
                </p>
              </div>
              <div className="mt-3 flex min-h-16 flex-wrap gap-1.5" aria-label="Rounds so far">
                {history.map((h, i) => (
                  <div key={i} className="w-11 rounded-md border border-line text-center text-xs" title={`Round ${i + 1}`}>
                    <div className="py-0.5" style={{ background: h.you === "C" ? `${C.good}33` : `${C.bad}33` }}>
                      {h.you}
                    </div>
                    <div className="py-0.5" style={{ background: h.them === "C" ? `${C.good}33` : `${C.bad}33` }}>
                      {h.them}
                    </div>
                  </div>
                ))}
                {history.length === 0 && <p className="text-sm text-muted">Round 1: make your choice.</p>}
              </div>
              <p className="mt-1 text-xs text-muted">Top row: you. Bottom row: Player {LETTERS[matchIndex]}.</p>
              {history.length > 0 && phase === "play" && (
                <p className="mt-2 text-sm" aria-live="polite">
                  Last round: you {history[history.length - 1].you === "C" ? "cooperated" : "defected"}, they{" "}
                  {history[history.length - 1].them === "C" ? "cooperated" : "defected"}.
                </p>
              )}
              {phase === "play" && (
                <div className="mt-4 flex gap-3">
                  <button type="button" tabIndex={-1} onClick={(e) => press("c", eventTime(e))} className="rounded-lg border border-emerald-600/60 px-5 py-2 text-sm font-medium">
                    Cooperate (C)
                  </button>
                  <button type="button" tabIndex={-1} onClick={(e) => press("d", eventTime(e))} className="rounded-lg border border-orange-700/60 px-5 py-2 text-sm font-medium">
                    Defect (D)
                  </button>
                </div>
              )}
              {phase === "guess" && (
                <div className="mt-4">
                  <p className="font-medium" aria-live="polite">
                    The match is over. Which strategy was Player {LETTERS[matchIndex]} using?
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {STRATEGIES.map((s, i) => (
                      <button key={s.id} type="button" tabIndex={-1} onClick={(e) => press(String(i + 1), eventTime(e))} className="rounded-lg border border-line px-3 py-2 text-sm">
                        {i + 1}. {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {phase === "reveal" && (
                <div className="mt-4">
                  <p aria-live="polite">{revealText}</p>
                  <button type="button" tabIndex={-1} onClick={(e) => press("next", eventTime(e))} className="mt-2 rounded-lg border border-line px-4 py-2 text-sm">
                    {matchIndex < 3 ? "Next match (Space)" : "See results (Space)"}
                  </button>
                </div>
              )}
            </div>
          )}
          {phase === "done" && <p className="text-sm text-muted">All four matches played. Results below.</p>}
        </div>
        <div className="mt-4 flex gap-2">
          {playing ? (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          ) : (
            <Btn onClick={begin}>{phase === "done" ? "Play again" : "Start"}</Btn>
          )}
        </div>
      </Card>

      {r && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Your total" value={r.total} note={`over ${r.matches.reduce((s, m) => s + m.rounds, 0)} rounds`} />
            <Stat label="You cooperated" value={pc(r.coopRate)} note="of all rounds" />
            <Stat label="Strategies guessed" value={`${r.guessed} of 4`} />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-muted">
                <tr>
                  <th className="py-1 pr-3 font-medium">Opponent</th>
                  <th className="py-1 pr-3 font-medium">Your points</th>
                  <th className="py-1 pr-3 font-medium">Their points</th>
                  <th className="py-1 pr-3 font-medium">You cooperated</th>
                  <th className="py-1 pr-3 font-medium">Your guess</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {r.matches.map((m) => (
                  <tr key={m.strategy} className="border-t border-line/60">
                    <td className="py-1 pr-3">{STRATEGIES.find((s) => s.id === m.strategy)?.name}</td>
                    <td className="py-1 pr-3">{m.you}</td>
                    <td className="py-1 pr-3">{m.them}</td>
                    <td className="py-1 pr-3">{pc(m.coop)}</td>
                    <td className="py-1 pr-3">
                      {m.guess === m.strategy ? "✓ " : "✗ "}
                      {STRATEGIES.find((s) => s.id === m.guess)?.name ?? "–"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4">
            <BarChart
              label={`Total points: you ${r.total}, always cooperate ${r.alt.allc}, always defect ${r.alt.alld}, tit-for-tat ${r.alt.tft}`}
              bars={[
                { label: "You", value: r.total, color: C.a },
                { label: "Always cooperate", value: r.alt.allc, color: C.soft },
                { label: "Always defect", value: r.alt.alld, color: C.soft },
                { label: "Tit-for-tat", value: r.alt.tft, color: C.soft },
              ]}
              max={Math.max(r.total, r.alt.allc, r.alt.alld, r.alt.tft) * 1.15}
            />
            <p className="mt-2 text-sm text-muted">
              Grey bars: what a fixed policy would have scored against the same four opponents over the same number of
              rounds (the random player keeps the same coin flips). Against a mix of opponents no single policy wins
              everywhere: defecting exploits the unconditional cooperator, cooperating pays against tit-for-tat.
            </p>
          </div>
          <p className="mt-3 text-sm text-muted">
            Your faster decisions (below your median time) were cooperative {pc(r.fastCoop)} of the time; your slower ones{" "}
            {pc(r.slowCoop)}. See the note below on why this is not evidence either way.
          </p>
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          { text: "Rand and Nowak (2013). Human cooperation. Trends in Cognitive Sciences 17(8).", doi: "10.1016/j.tics.2013.06.003" },
          { text: "Bouwmeester et al. (2017). Registered Replication Report: Rand, Greene and Nowak (2012). Perspectives on Psychological Science 12(3).", doi: "10.1177/1745691617693624" },
          { text: "Fehr and Gächter (2002). Altruistic punishment in humans. Nature 415.", doi: "10.1038/415137a" },
          { text: "Course library: Module 7, lesson w6-l2 (altruism and cooperation); replication file entry intuitive-cooperation (status: failed)." },
        ]}
      >
        <p>
          The course library has no figures for how people play the repeated prisoner&apos;s dilemma, so no typical score or
          cooperation rate is shown. What it does hold is the bigger picture. Humans cooperate with non-relatives on an
          unusually large scale, and Rand and Nowak&apos;s (2013) review lists the mechanisms thought to sustain it, among
          them <strong>direct reciprocity</strong>: in repeated dealings, cooperation is returned with cooperation.
          Tit-for-tat is the simplest version of that rule. In public goods games, people will also pay to punish
          free-riders, and cooperation holds up when punishment is possible and breaks down when it is not (Fehr and
          Gächter 2002).
        </p>
        <p>
          A popular idea, that fast intuitive decisions are more cooperative than slow deliberate ones, did not survive a
          21-lab Registered Replication Report. Comparing people told to decide quickly with people told to take their time,
          the difference in what they contributed to a shared pot was about −0.37 points, against 8.6 in the original study.
          That is why the fast-versus-slow split in your result is shown only for curiosity; it does not test the idea.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Total points", cell: (d) => d.total },
          { label: "Cooperated", cell: (d) => pc(d.coopRate) },
          { label: "Guessed", cell: (d) => `${d.guessed} of 4` },
          { label: "Tit-for-tat would score", cell: (d) => d.alt.tft },
        ]}
      />
    </div>
  );
}
