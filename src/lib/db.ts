import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const DATA_DIR = path.join(process.cwd(), "data");

const globalForDb = globalThis as unknown as { __mindworksDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (!globalForDb.__mindworksDb) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const conn = new DatabaseSync(path.join(DATA_DIR, "mindworks.db"));
    conn.exec(`
      CREATE TABLE IF NOT EXISTS progress (
        lesson_key   TEXT PRIMARY KEY,
        completed_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS cards (
        id         TEXT PRIMARY KEY,
        lesson_key TEXT NOT NULL,
        front      TEXT NOT NULL,
        back       TEXT NOT NULL,
        state      TEXT NOT NULL,
        due        TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS cards_due ON cards (due);
      CREATE TABLE IF NOT EXISTS reviews (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        card_id     TEXT NOT NULL,
        rating      INTEGER NOT NULL,
        reviewed_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS journal (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        lesson_key TEXT NOT NULL,
        kind       TEXT NOT NULL,
        prompt     TEXT NOT NULL,
        body       TEXT NOT NULL,
        feedback   TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE (lesson_key, kind)
      );
      CREATE TABLE IF NOT EXISTS quiz_attempts (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        lesson_key  TEXT NOT NULL,
        question_id TEXT NOT NULL,
        choice      INTEGER NOT NULL,
        correct     INTEGER NOT NULL,
        at          TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS lab_results (
        id   INTEGER PRIMARY KEY AUTOINCREMENT,
        lab  TEXT NOT NULL,
        data TEXT NOT NULL,
        at   TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS study_time (
        day     TEXT NOT NULL,
        seconds INTEGER NOT NULL,
        PRIMARY KEY (day)
      );
    `);
    globalForDb.__mindworksDb = conn;
  }
  return globalForDb.__mindworksDb;
}

const now = () => new Date().toISOString();

// ---- progress ----

export function getCompleted(): Record<string, string> {
  const rows = db().prepare("SELECT lesson_key, completed_at FROM progress").all() as {
    lesson_key: string;
    completed_at: string;
  }[];
  return Object.fromEntries(rows.map((r) => [r.lesson_key, r.completed_at]));
}

export function setCompleted(key: string, done: boolean) {
  if (done) {
    db().prepare("INSERT OR IGNORE INTO progress (lesson_key, completed_at) VALUES (?, ?)").run(key, now());
  } else {
    db().prepare("DELETE FROM progress WHERE lesson_key = ?").run(key);
  }
}

// ---- flashcards ----

export type CardRow = {
  id: string;
  lesson_key: string;
  front: string;
  back: string;
  state: string;
  due: string;
  created_at: string;
};

export function insertCard(row: Omit<CardRow, "created_at">) {
  db()
    .prepare(
      "INSERT OR IGNORE INTO cards (id, lesson_key, front, back, state, due, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(row.id, row.lesson_key, row.front, row.back, row.state, row.due, now());
}

export function getCard(id: string) {
  return db().prepare("SELECT * FROM cards WHERE id = ?").get(id) as CardRow | undefined;
}

export function getDueCards(before: string, limit = 200) {
  return db().prepare("SELECT * FROM cards WHERE due <= ? ORDER BY due LIMIT ?").all(before, limit) as CardRow[];
}

export function updateCard(id: string, state: string, due: string, rating: number) {
  db().prepare("UPDATE cards SET state = ?, due = ? WHERE id = ?").run(state, due, id);
  db().prepare("INSERT INTO reviews (card_id, rating, reviewed_at) VALUES (?, ?, ?)").run(id, rating, now());
}

export function cardCounts(before: string) {
  const total = (db().prepare("SELECT COUNT(*) AS n FROM cards").get() as { n: number }).n;
  const due = (db().prepare("SELECT COUNT(*) AS n FROM cards WHERE due <= ?").get(before) as { n: number }).n;
  const next = (db().prepare("SELECT MIN(due) AS d FROM cards WHERE due > ?").get(before) as { d: string | null }).d;
  return { total, due, next };
}

// ---- journal ----

export type JournalRow = {
  id: number;
  lesson_key: string;
  kind: string;
  prompt: string;
  body: string;
  feedback: string | null;
  created_at: string;
  updated_at: string;
};

export function saveJournal(lessonKey: string, kind: string, prompt: string, body: string) {
  const t = now();
  db()
    .prepare(
      `INSERT INTO journal (lesson_key, kind, prompt, body, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (lesson_key, kind) DO UPDATE SET body = excluded.body, prompt = excluded.prompt, updated_at = excluded.updated_at`,
    )
    .run(lessonKey, kind, prompt, body, t, t);
}

export function saveFeedback(lessonKey: string, kind: string, feedback: string) {
  db().prepare("UPDATE journal SET feedback = ? WHERE lesson_key = ? AND kind = ?").run(feedback, lessonKey, kind);
}

export function getJournal(lessonKey?: string) {
  return (
    lessonKey
      ? db().prepare("SELECT * FROM journal WHERE lesson_key = ? ORDER BY updated_at DESC").all(lessonKey)
      : db().prepare("SELECT * FROM journal ORDER BY updated_at DESC").all()
  ) as JournalRow[];
}

// ---- quiz ----

export function saveAttempt(lessonKey: string, questionId: string, choice: number, correct: boolean) {
  db()
    .prepare("INSERT INTO quiz_attempts (lesson_key, question_id, choice, correct, at) VALUES (?, ?, ?, ?, ?)")
    .run(lessonKey, questionId, choice, correct ? 1 : 0, now());
}

/** First-try accuracy per lesson: the first attempt at each question is the one that counts. */
export function quizStats() {
  return db()
    .prepare(
      `SELECT lesson_key, COUNT(*) AS answered, SUM(correct) AS correct FROM (
         SELECT lesson_key, question_id, correct, MIN(id) FROM quiz_attempts GROUP BY lesson_key, question_id
       ) GROUP BY lesson_key`,
    )
    .all() as { lesson_key: string; answered: number; correct: number }[];
}

// ---- labs ----

export function saveLabResult(lab: string, data: unknown) {
  db().prepare("INSERT INTO lab_results (lab, data, at) VALUES (?, ?, ?)").run(lab, JSON.stringify(data), now());
}

export function getLabResults(lab?: string) {
  const rows = (
    lab
      ? db().prepare("SELECT * FROM lab_results WHERE lab = ? ORDER BY id DESC LIMIT 50").all(lab)
      : db().prepare("SELECT * FROM lab_results ORDER BY id DESC LIMIT 200").all()
  ) as { id: number; lab: string; data: string; at: string }[];
  return rows.map((r) => ({ id: r.id, lab: r.lab, at: r.at, data: JSON.parse(r.data) as unknown }));
}

// ---- study time and activity ----

/** Adds study time to the learner's local calendar day. `tzOffsetMinutes` is minutes east of UTC. */
export function addStudySeconds(seconds: number, tzOffsetMinutes = 0) {
  const offset = Number.isFinite(tzOffsetMinutes) ? Math.max(-840, Math.min(840, tzOffsetMinutes)) : 0;
  const day = new Date(Date.now() + offset * 60000).toISOString().slice(0, 10);
  db()
    .prepare(
      "INSERT INTO study_time (day, seconds) VALUES (?, ?) ON CONFLICT (day) DO UPDATE SET seconds = seconds + excluded.seconds",
    )
    .run(day, Math.max(0, Math.min(600, Math.round(seconds))));
}

export function getStudyTime(sinceDay: string) {
  return db().prepare("SELECT day, seconds FROM study_time WHERE day >= ? ORDER BY day").all(sinceDay) as {
    day: string;
    seconds: number;
  }[];
}

export function reviewCountSince(iso: string) {
  return (db().prepare("SELECT COUNT(*) AS n FROM reviews WHERE reviewed_at >= ?").get(iso) as { n: number }).n;
}

// ---- dashboard and progress summaries ----

/** SQLite date() modifier that shifts a UTC timestamp to local time, e.g. "+330 minutes". */
function tzModifier(offsetMinutes: number) {
  const m = Math.max(-840, Math.min(840, Math.round(offsetMinutes)));
  return `${m >= 0 ? "+" : ""}${m} minutes`;
}

/**
 * Every day (YYYY-MM-DD) with some study activity: a lesson completed, a card reviewed or
 * study time recorded. Timestamps are shifted by `offsetMinutes` (minutes east of UTC) so
 * days are local days. Study time is already stored per day, so those days are used as they are.
 */
export function activityDays(offsetMinutes = 0): string[] {
  const mod = tzModifier(offsetMinutes);
  const rows = db()
    .prepare(
      `SELECT date(completed_at, ?) AS d FROM progress
       UNION SELECT date(reviewed_at, ?) FROM reviews
       UNION SELECT day FROM study_time WHERE seconds > 0
       ORDER BY d`,
    )
    .all(mod, mod) as { d: string | null }[];
  return rows.map((r) => r.d).filter((d): d is string => Boolean(d));
}

export function cardTotals(offsetMinutes = 0, sinceDay?: string) {
  const one = (sql: string, ...args: (string | number)[]) =>
    (db().prepare(sql).get(...args) as { n: number | null }).n ?? 0;
  const mod = tzModifier(offsetMinutes);
  return {
    cards: one("SELECT COUNT(*) AS n FROM cards"),
    reviewedCards: one("SELECT COUNT(DISTINCT card_id) AS n FROM reviews"),
    reviews: one("SELECT COUNT(*) AS n FROM reviews"),
    reviewsSince: sinceDay ? one("SELECT COUNT(*) AS n FROM reviews WHERE date(reviewed_at, ?) >= ?", mod, sinceDay) : 0,
    again: one("SELECT COUNT(*) AS n FROM reviews WHERE rating = 1"),
  };
}

export function labResultCounts() {
  return db().prepare("SELECT lab, COUNT(*) AS n, MAX(at) AS last FROM lab_results GROUP BY lab ORDER BY last DESC").all() as {
    lab: string;
    n: number;
    last: string;
  }[];
}

export function journalCount() {
  return (db().prepare("SELECT COUNT(*) AS n FROM journal").get() as { n: number }).n;
}
