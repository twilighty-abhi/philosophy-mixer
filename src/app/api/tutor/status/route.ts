import { connection } from "next/server";
import { tutorAvailable, tutorModel } from "@/lib/tutor";

/** Whether an API key is configured, and which model the tutor uses. Never returns the key. */
export async function GET() {
  // Read the environment at request time, not at build time.
  await connection();
  return Response.json({ available: tutorAvailable(), model: tutorModel() }, { headers: { "Cache-Control": "no-store" } });
}
