import { OfflineLibrary } from "@/components/offline/offline-library";

export const metadata = { title: "Offline library" };

// A static shell: the list itself is read from the offline/ folder in the
// browser, through /api/offline, so files that finish downloading show up
// without a rebuild.
export default function OfflinePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Offline library</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Every paper, book, reference page and lecture file saved on this computer, so you can study with no internet.
        Each one opens from the local folder: PDFs in the browser&rsquo;s own viewer, audio in the player below. Lessons,
        quizzes, flashcards, labs and the journal all work offline too.
      </p>
      <OfflineLibrary />
    </div>
  );
}
