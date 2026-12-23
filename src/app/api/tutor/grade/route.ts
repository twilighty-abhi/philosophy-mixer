import { getJournal, saveFeedback } from "@/lib/db";
import {
  baseParams,
  buildLessonContext,
  errorResponse,
  gradeUserMessage,
  MAX_USER_CHARS,
  noKeyResponse,
  parseLessonKey,
  systemBlocks,
  tutorAvailable,
  tutorClient,
  tutorModel,
} from "@/lib/tutor";

// Written answers can be longer than chat messages; the journal stores up to 20,000 characters.
const MAX_ANSWER_CHARS = Math.max(MAX_USER_CHARS, 12000);

/** Reads the saved written answer for a lesson, asks for short feedback, and stores it in the journal. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const ref = parseLessonKey(body?.lessonKey);
  if (!ref) return Response.json({ error: "Unknown lessonKey.", code: "invalid" }, { status: 400 });
  if (!tutorAvailable()) return noKeyResponse();

  const entry = getJournal(ref.key).find((e) => e.kind === "written");
  if (!entry || !entry.body.trim()) {
    return Response.json({ error: "Save a written answer first.", code: "no_answer" }, { status: 400 });
  }
  if (entry.body.length > MAX_ANSWER_CHARS) {
    return Response.json(
      { error: `Answers up to ${MAX_ANSWER_CHARS} characters can be graded. Shorten it and save again.`, code: "too_long" },
      { status: 400 },
    );
  }

  const ctx = buildLessonContext(ref);
  if (!ctx) return Response.json({ error: "Unknown lessonKey.", code: "invalid" }, { status: 400 });
  const prompt = ctx.written?.prompt ?? entry.prompt;
  const guidance = ctx.written?.guidance ?? "";

  try {
    const message = await tutorClient()
      .beta.messages.stream(
        {
          ...baseParams(tutorModel(), "medium"),
          max_tokens: 8000,
          system: systemBlocks(ctx, "grade"),
          messages: [{ role: "user", content: gradeUserMessage(prompt, guidance, entry.body) }],
        },
        { signal: request.signal },
      )
      .finalMessage();

    if (message.stop_reason === "refusal") {
      return Response.json({ error: "The tutor could not give feedback on this answer.", code: "refusal" }, { status: 502 });
    }
    const feedback = message.content
      .flatMap((b) => (b.type === "text" ? [b.text] : []))
      .join("")
      .trim();
    if (!feedback) {
      return Response.json({ error: "The tutor returned no feedback. Try again.", code: "empty" }, { status: 502 });
    }

    saveFeedback(ref.key, "written", feedback);
    return Response.json({ feedback });
  } catch (err) {
    return errorResponse(err);
  }
}
