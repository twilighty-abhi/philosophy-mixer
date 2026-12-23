import { db } from "@/lib/db";
import { BACKUP_APP, BACKUP_FORMAT, CORE_TABLES, countRows, isIdent, listTables, tableColumns } from "../export/tables";

const MAX_BYTES = 100 * 1024 * 1024;
const MAX_ROWS = 1_000_000;

type Scalar = string | number | null;
type Plan = { table: string; columns: string[]; rows: Scalar[][] }[];

function bad(error: string, status = 400) {
  return Response.json({ error }, { status });
}

/** Checks the backup's shape against the live schema and returns the rows to insert, or an error message. */
function validate(body: unknown, liveTables: string[], columnsOf: (t: string) => string[]): Plan | string {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "The backup must be a JSON object.";
  const b = body as Record<string, unknown>;
  if (b.app !== BACKUP_APP) return `This is not a Mindworks backup (expected "app": "${BACKUP_APP}").`;
  if (b.format !== BACKUP_FORMAT) return `Unsupported backup format ${String(b.format)}; expected ${BACKUP_FORMAT}.`;
  const tables = b.tables;
  if (!tables || typeof tables !== "object" || Array.isArray(tables)) return 'The backup has no "tables" object.';
  const t = tables as Record<string, unknown>;
  for (const core of CORE_TABLES) {
    if (!Array.isArray(t[core])) return `The backup is missing the "${core}" table.`;
  }

  const plan: Plan = [];
  let total = 0;
  for (const [name, value] of Object.entries(t)) {
    if (!isIdent(name) || !liveTables.includes(name)) return `Unknown table "${name}".`;
    if (!Array.isArray(value)) return `Table "${name}" must be an array of rows.`;
    const live = columnsOf(name);
    const used = new Set<string>();
    for (const [i, row] of value.entries()) {
      if (!row || typeof row !== "object" || Array.isArray(row)) return `Row ${i + 1} of "${name}" is not an object.`;
      for (const [k, v] of Object.entries(row as Record<string, unknown>)) {
        if (!live.includes(k)) return `Row ${i + 1} of "${name}" has unknown column "${k}".`;
        if (v !== null && typeof v !== "string" && typeof v !== "number" && typeof v !== "boolean") {
          return `Row ${i + 1} of "${name}" has a non-scalar value in "${k}".`;
        }
        if (typeof v === "number" && !Number.isFinite(v)) return `Row ${i + 1} of "${name}" has an invalid number in "${k}".`;
        used.add(k);
      }
    }
    total += value.length;
    if (total > MAX_ROWS) return "The backup has too many rows.";
    const columns = live.filter((c) => used.has(c));
    const rows = value.map((row) => {
      const r = row as Record<string, unknown>;
      return columns.map((c) => {
        const v = r[c];
        if (v === undefined || v === null) return null;
        if (typeof v === "boolean") return v ? 1 : 0;
        return v as string | number;
      });
    });
    plan.push({ table: name, columns, rows });
  }
  return plan;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) return bad("The backup is too large.", 413);
  const text = await request.text();
  if (text.length > MAX_BYTES) return bad("The backup is too large.", 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return bad("The request body is not valid JSON.");
  }

  const conn = db();
  const liveTables = listTables(conn);
  const plan = validate(body, liveTables, (t) => tableColumns(conn, t));
  if (typeof plan === "string") return bad(plan);

  const exportedAt = typeof (body as { exported_at?: unknown }).exported_at === "string" ? (body as { exported_at: string }).exported_at : undefined;
  const preview = {
    exportedAt,
    tables: Object.fromEntries(plan.map((p) => [p.table, { current: countRows(conn, p.table), incoming: p.rows.length }])),
  };

  if ((body as { confirm?: unknown }).confirm !== true) {
    // Nothing is changed without "confirm": true; the caller gets what would be replaced.
    return Response.json({ ok: true, confirmed: false, preview });
  }

  const restored: Record<string, number> = {};
  try {
    conn.exec("BEGIN IMMEDIATE");
    for (const p of plan) conn.exec(`DELETE FROM "${p.table}"`);
    for (const p of plan) {
      if (p.rows.length === 0 || p.columns.length === 0) {
        restored[p.table] = 0;
        continue;
      }
      const cols = p.columns.map((c) => `"${c}"`).join(", ");
      const stmt = conn.prepare(`INSERT INTO "${p.table}" (${cols}) VALUES (${p.columns.map(() => "?").join(", ")})`);
      for (const r of p.rows) stmt.run(...r);
      restored[p.table] = p.rows.length;
    }
    conn.exec("COMMIT");
  } catch (e) {
    try {
      conn.exec("ROLLBACK");
    } catch {
      // The transaction may already be closed.
    }
    return bad(`Restore failed and nothing was changed: ${(e as Error).message}`);
  }

  return Response.json({ ok: true, confirmed: true, restored, preview });
}
