import { connection } from "next/server";
import { db } from "@/lib/db";
import { BACKUP_APP, BACKUP_FORMAT, dumpTable, listTables } from "./tables";

export async function GET() {
  await connection();
  const conn = db();
  const tables: Record<string, Record<string, unknown>[]> = {};
  for (const t of listTables(conn)) tables[t] = dumpTable(conn, t);

  const exportedAt = new Date().toISOString();
  const body = JSON.stringify(
    {
      app: BACKUP_APP,
      format: BACKUP_FORMAT,
      exported_at: exportedAt,
      counts: Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length])),
      tables,
    },
    null,
    2,
  );
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="mindworks-backup-${exportedAt.slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
