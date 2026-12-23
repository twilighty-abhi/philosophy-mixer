import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { connection } from "next/server";
import { CONTENT_TYPES, extOf, isOfflineSiteDir, safeOfflinePath } from "@/lib/offline";

// Serves files from the offline/ folder: PDFs open in the browser's own viewer,
// audio supports range requests so it can be scrubbed, and any path that would
// leave the folder is refused.

type Ctx = RouteContext<"/offline-files/[...path]">;

const INLINE = /^(application\/pdf|text\/|audio\/|video\/|image\/|application\/json)/;
// Saved web pages are run in a sandbox so their scripts cannot reach the app.
const SANDBOXED = new Set(["html", "htm", "svg", "mhtml"]);

function headersFor(full: string): Headers {
  const ext = extOf(full);
  const type = CONTENT_TYPES[ext] ?? "application/octet-stream";
  const name = path.basename(full);
  const disposition = INLINE.test(type) ? "inline" : "attachment";
  const h = new Headers({
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-cache",
    "Content-Disposition": `${disposition}; filename*=UTF-8''${encodeURIComponent(name)}`,
    "X-Content-Type-Options": "nosniff",
  });
  // No scripts: a saved page could otherwise call the app's own API. Links that open a new tab still work.
  if (SANDBOXED.has(ext)) {
    h.set("Content-Security-Policy", "sandbox allow-popups allow-popups-to-escape-sandbox; default-src 'self' data: 'unsafe-inline'; img-src 'self' data:");
  }
  return h;
}

function parseRange(header: string, size: number): { start: number; end: number } | "invalid" | null {
  const m = header.match(/^bytes=(\d*)-(\d*)$/);
  if (!m) return null; // multi-range or unknown unit: send the whole file
  let start: number;
  let end: number;
  if (m[1] === "" && m[2] === "") return "invalid";
  if (m[1] === "") {
    const suffix = Number(m[2]);
    if (suffix === 0) return "invalid";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return "invalid";
  return { start, end };
}

async function serve(request: Request, ctx: Ctx, head: boolean): Promise<Response> {
  await connection();
  const { path: segments } = await ctx.params;
  const full = safeOfflinePath(segments ?? []);
  if (!full) {
    // A saved website's folder: go to its front page, so its relative links resolve.
    if (segments?.length && isOfflineSiteDir(segments)) {
      const to = `/offline-files/${[...segments, "index.html"].map(encodeURIComponent).join("/")}`;
      return new Response(null, { status: 308, headers: { Location: to } });
    }
    return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  let size: number;
  let mtime: Date;
  try {
    const st = fs.statSync(full);
    size = st.size;
    mtime = st.mtime;
  } catch {
    return new Response("Not found", { status: 404 });
  }
  const headers = headersFor(full);
  headers.set("Last-Modified", mtime.toUTCString());
  const etag = `"${size.toString(16)}-${Math.floor(mtime.getTime()).toString(16)}"`;
  headers.set("ETag", etag);
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });

  const rangeHeader = request.headers.get("range");
  const ifRange = request.headers.get("if-range");
  const range = rangeHeader && (!ifRange || ifRange === etag) ? parseRange(rangeHeader, size) : null;
  if (range === "invalid") {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" } });
  }

  const status = range ? 206 : 200;
  const start = range ? range.start : 0;
  const end = range ? range.end : size - 1;
  if (range) headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  // Next.js sends route-handler bodies chunked and drops Content-Length; the
  // total size still reaches media players through Content-Range.
  if (head || size === 0) return new Response(null, { status, headers });

  const stream = fs.createReadStream(full, { start, end });
  request.signal.addEventListener("abort", () => stream.destroy(), { once: true });
  return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, { status, headers });
}

export function GET(request: Request, ctx: Ctx) {
  return serve(request, ctx, false);
}

export function HEAD(request: Request, ctx: Ctx) {
  return serve(request, ctx, true);
}
