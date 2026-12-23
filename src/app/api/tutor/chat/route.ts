import {
  baseParams,
  buildLessonContext,
  describeError,
  errorResponse,
  noKeyResponse,
  parseChatBody,
  systemBlocks,
  tutorAvailable,
  tutorClient,
  tutorModel,
  type TutorMode,
} from "@/lib/tutor";

const EFFORT: Record<TutorMode, "low" | "medium"> = {
  ask: "low",
  "explain-back": "medium",
  debate: "medium",
};

/**
 * Streams the tutor's reply as plain UTF-8 text. Errors before the first
 * token come back as JSON with a status code; an error after streaming has
 * started is appended to the text as a short italic note.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = parseChatBody(body);
  if (typeof parsed === "string") return Response.json({ error: parsed, code: "invalid" }, { status: 400 });
  if (!tutorAvailable()) return noKeyResponse();

  const ctx = buildLessonContext(parsed.ref);
  if (!ctx) return Response.json({ error: "Unknown lessonKey.", code: "invalid" }, { status: 400 });

  const stream = tutorClient().beta.messages.stream(
    {
      ...baseParams(tutorModel(), EFFORT[parsed.mode]),
      max_tokens: 8000,
      // The explicit breakpoint on the lesson keeps it cached across modes;
      // the top-level one caches the growing conversation for follow-ups.
      cache_control: { type: "ephemeral" },
      system: systemBlocks(ctx, parsed.mode),
      messages: parsed.messages,
    },
    { signal: request.signal },
  );

  const events = stream[Symbol.asyncIterator]();
  let first: IteratorResult<unknown>;
  try {
    // Wait for the first event so connection, key and model errors get a
    // proper status code instead of a broken stream.
    first = await events.next();
  } catch (err) {
    stream.abort();
    return errorResponse(err);
  }

  const encoder = new TextEncoder();
  const textOf = (event: unknown) => {
    const e = event as { type?: string; delta?: { type?: string; text?: string } };
    return e.type === "content_block_delta" && e.delta?.type === "text_delta" ? (e.delta.text ?? "") : "";
  };

  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      const send = (text: string) => {
        if (!text) return;
        sent = true;
        controller.enqueue(encoder.encode(text));
      };
      try {
        if (!first.done) send(textOf(first.value));
        for (let r = await events.next(); !r.done; r = await events.next()) send(textOf(r.value));
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          send(`${sent ? "\n\n" : ""}_The tutor could not answer this one. Try rephrasing the question._`);
        } else if (final.stop_reason === "max_tokens") {
          send("\n\n_The reply was cut off because it reached the length limit._");
        } else if (!sent) {
          send("_The tutor returned an empty reply. Try asking again._");
        }
      } catch (err) {
        if (!request.signal.aborted && !stream.aborted) {
          send(`\n\n_${describeError(err).error}_`);
          console.error("[tutor] stream failed", err);
        }
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed because the browser went away.
        }
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
