import { connection } from "next/server";
import { getCompleted, setCompleted } from "@/lib/db";
import { getAllLessons } from "@/lib/content";
import { seedCards } from "@/lib/srs";

export async function GET() {
  await connection();
  return Response.json({ completed: getCompleted() });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { key?: unknown; done?: unknown } | null;
  const key = typeof body?.key === "string" ? body.key : "";
  if (!getAllLessons().some((l) => l.key === key)) {
    return Response.json({ error: "Unknown lesson" }, { status: 400 });
  }
  const done = body?.done !== false;
  setCompleted(key, done);
  const cardsAdded = done ? await seedCards(key) : 0;
  return Response.json({ completed: getCompleted(), cardsAdded });
}
