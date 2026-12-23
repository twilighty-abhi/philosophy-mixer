import { DefaultScheduler, Rating } from "ts-fsrs";

type Scheduler = Awaited<ReturnType<typeof DefaultScheduler>>;
type Card = ReturnType<Scheduler["newCard"]>;
import { getCard, insertCard, updateCard } from "@/lib/db";
import { getLessonData } from "@/lib/content";

let schedulerPromise: ReturnType<typeof DefaultScheduler> | null = null;
function scheduler() {
  schedulerPromise ??= DefaultScheduler({ desiredRetention: 0.9, enableFuzz: false });
  return schedulerPromise;
}

const DATE_KEYS = new Set(["dueAt", "lastReviewAt"]);

function serialise(card: Card) {
  return JSON.stringify(card);
}

function revive(state: string): Card {
  return JSON.parse(state, (k, v) => (DATE_KEYS.has(k) && typeof v === "string" ? new Date(v) : v)) as Card;
}

function dueOf(card: Card): string {
  return new Date(card.dueAt).toISOString();
}

/** Adds a lesson's flashcards to the deck. Cards already present are left untouched. */
export async function seedCards(lessonKey: string) {
  const [moduleSlug, lessonId] = lessonKey.split("/");
  const data = getLessonData(moduleSlug, lessonId);
  if (!data?.cards.length) return 0;
  const s = await scheduler();
  const nowDate = new Date();
  for (const c of data.cards) {
    const card = s.newCard({ now: nowDate });
    insertCard({
      id: `${lessonKey}#${c.id}`,
      lesson_key: lessonKey,
      front: c.front,
      back: c.back,
      state: serialise(card),
      due: dueOf(card),
    });
  }
  return data.cards.length;
}

const GRADES = { 1: Rating.Again, 2: Rating.Hard, 3: Rating.Good, 4: Rating.Easy } as const;

export async function reviewCard(id: string, rating: 1 | 2 | 3 | 4) {
  const row = getCard(id);
  if (!row) return null;
  const s = await scheduler();
  // The stored card is the same shape newCard() returns; the library types review() per model version.
  const result = s.review({ card: revive(row.state) as never, grade: GRADES[rating], now: new Date() });
  const due = dueOf(result.card);
  updateCard(id, serialise(result.card), due, rating);
  return { due };
}
