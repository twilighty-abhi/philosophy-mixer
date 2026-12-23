import { connection } from "next/server";
import { buildOfflineIndex, publicIndex } from "@/lib/offline";

/** Everything in the offline library, read from disk on every request so new downloads show up without a rebuild. */
export async function GET() {
  await connection();
  return Response.json(publicIndex(buildOfflineIndex()), { headers: { "Cache-Control": "no-store" } });
}
