import { connection } from "next/server";
import { quizStats, saveAttempt } from "@/lib/db";
import { getLessonData } from "@/lib/content";

export async function GET() {
  await connection();
  return Response.json({ stats: quizStats() });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const lessonKey = typeof body?.lessonKey === "string" ? body.lessonKey : "";
  const questionId = typeof body?.questionId === "string" ? body.questionId : "";
  const choice = typeof body?.choice === "number" ? body.choice : -1;
  const [moduleSlug, lessonId] = lessonKey.split("/");
  const question = getLessonData(moduleSlug ?? "", lessonId ?? "")?.quiz.find((q) => q.id === questionId);
  if (!question || choice < 0 || choice >= question.options.length) {
    return Response.json({ error: "Unknown question" }, { status: 400 });
  }
  const correct = choice === question.answer;
  saveAttempt(lessonKey, questionId, choice, correct);
  return Response.json({ correct });
}
