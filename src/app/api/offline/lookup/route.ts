import { connection } from "next/server";
import { buildOfflineLookup } from "@/lib/offline";

/** DOI, source id, URL, book and course lookups for the "Offline copy" links. Read from disk on every request. */
export async function GET() {
  await connection();
  return Response.json(buildOfflineLookup(), { headers: { "Cache-Control": "no-store" } });
}
