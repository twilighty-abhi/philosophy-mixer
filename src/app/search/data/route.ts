import { buildSearchIndex } from "@/lib/library";

// Reads only local files, so this is prerendered at build time into a static JSON file
// that the search page fetches once and searches in the browser.
export async function GET() {
  return Response.json({ docs: buildSearchIndex() });
}
