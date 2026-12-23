import { connection } from "next/server";
import { getLabResults, saveLabResult } from "@/lib/db";

export async function GET(request: Request) {
  await connection();
  const lab = new URL(request.url).searchParams.get("lab") ?? undefined;
  return Response.json({ results: getLabResults(lab) });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { lab?: unknown; data?: unknown } | null;
  const lab = typeof body?.lab === "string" && /^[a-z0-9-]{1,40}$/.test(body.lab) ? body.lab : "";
  if (!lab || body?.data === undefined || JSON.stringify(body.data).length > 20000) {
    return Response.json({ error: "Bad lab result" }, { status: 400 });
  }
  saveLabResult(lab, body.data);
  return Response.json({ results: getLabResults(lab) });
}
