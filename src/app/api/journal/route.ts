import { connection } from "next/server";
import { getJournal, saveJournal } from "@/lib/db";
import { getAllLessons } from "@/lib/content";

export async function GET(request: Request) {
  await connection();
  const lesson = new URL(request.url).searchParams.get("lesson") ?? undefined;
  return Response.json({ entries: getJournal(lesson) });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const lessonKey = typeof body?.lessonKey === "string" ? body.lessonKey : "";
  const kind = body?.kind === "written" || body?.kind === "reflection" ? body.kind : "";
  const prompt = typeof body?.prompt === "string" ? body.prompt.slice(0, 2000) : "";
  const text = typeof body?.body === "string" ? body.body.slice(0, 20000) : "";
  if (!kind || !text.trim() || !getAllLessons().some((l) => l.key === lessonKey)) {
    return Response.json({ error: "Nothing to save" }, { status: 400 });
  }
  saveJournal(lessonKey, kind, prompt, text);
  return Response.json({ entries: getJournal(lessonKey) });
}
