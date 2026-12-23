import { connection } from "next/server";
import { cardCounts, getDueCards } from "@/lib/db";
import { reviewCard } from "@/lib/srs";

function payload() {
  const nowIso = new Date().toISOString();
  const due = getDueCards(nowIso).map((c) => ({ id: c.id, lessonKey: c.lesson_key, front: c.front, back: c.back }));
  return { due, counts: cardCounts(nowIso) };
}

export async function GET() {
  await connection();
  return Response.json(payload());
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const id = typeof body?.id === "string" ? body.id : "";
  const rating = body?.rating;
  if (rating !== 1 && rating !== 2 && rating !== 3 && rating !== 4) {
    return Response.json({ error: "Rating must be 1 to 4" }, { status: 400 });
  }
  const result = await reviewCard(id, rating);
  if (!result) return Response.json({ error: "Unknown card" }, { status: 400 });
  return Response.json({ ...payload(), reviewed: { id, nextDue: result.due } });
}
