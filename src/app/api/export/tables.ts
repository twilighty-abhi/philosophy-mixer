import type { DatabaseSync } from "node:sqlite";

/** Tables every backup must contain. Other tables in the database are exported and restored too. */
export const CORE_TABLES = [
  "progress",
  "cards",
  "reviews",
  "journal",
  "quiz_attempts",
  "lab_results",
  "study_time",
] as const;

export const BACKUP_APP = "mindworks";
export const BACKUP_FORMAT = 1;

const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;

export function isIdent(s: string) {
  return IDENT.test(s);
}

/** User tables in the database, excluding SQLite's own. */
export function listTables(conn: DatabaseSync): string[] {
  const rows = conn
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
    .all() as { name: string }[];
  return rows.map((r) => r.name).filter(isIdent);
}

export function tableColumns(conn: DatabaseSync, table: string): string[] {
  if (!isIdent(table)) return [];
  const rows = conn.prepare(`PRAGMA table_info("${table}")`).all() as { name: string }[];
  return rows.map((r) => r.name);
}

export function countRows(conn: DatabaseSync, table: string): number {
  if (!isIdent(table)) return 0;
  return Number((conn.prepare(`SELECT COUNT(*) AS n FROM "${table}"`).get() as { n: number | bigint }).n);
}

/** Rows as plain JSON values. Binary columns, if any, are written as base64 strings. */
export function dumpTable(conn: DatabaseSync, table: string): Record<string, unknown>[] {
  if (!isIdent(table)) return [];
  const rows = conn.prepare(`SELECT * FROM "${table}"`).all() as Record<string, unknown>[];
  return rows.map((r) => {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(r)) {
      if (typeof v === "bigint") out[k] = Number(v);
      else if (v instanceof Uint8Array) out[k] = Buffer.from(v).toString("base64");
      else out[k] = v;
    }
    return out;
  });
}
