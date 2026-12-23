import { addStudySeconds } from "@/lib/db";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { seconds?: unknown; tz?: unknown } | null;
  const seconds = typeof body?.seconds === "number" && Number.isFinite(body.seconds) ? body.seconds : 0;
  const tz = typeof body?.tz === "number" ? body.tz : 0;
  if (seconds > 0) addStudySeconds(seconds, tz);
  return Response.json({ ok: true });
}
