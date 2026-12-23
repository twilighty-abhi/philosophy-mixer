# Studying offline

Mindworks runs on your own computer, so most of it already works with no internet. This page covers how to get everything ready before you go somewhere without a connection, how to start the app there, and what will and will not work.

Everything saved for offline reading lives in the `offline/` folder at the top of the project. The app's **Offline library** page (`/offline`, also in the header) lists what is in it.

## Before you leave (with internet)

1. **Download the material.** Each script can be stopped and run again; it skips what it already has.

   ```
   node scripts/offline/download-papers.mjs            # open-access copies of cited papers -> offline/papers/
   node scripts/offline/collect-web-urls.mjs           # list of cited web pages
   node scripts/offline/save-web-pages.mjs             # reference pages as PDF, where the site allows it -> offline/web/
   node scripts/offline/download-lectures.mjs          # Open Yale and MIT OCW transcripts, notes, audio -> offline/lectures/
   ```

   Free books go to `offline/books/` with a list in `offline/books/manifest.json`. Run `node scripts/offline/download-papers.mjs --retry-failed` once more near the end to pick up papers whose download failed the first time.

2. **Check what you have.**

   ```
   node scripts/offline/status.mjs          # counts and sizes per kind, and the papers still missing by module
   node scripts/offline/status.mjs --all    # every missing paper, most cited first
   ```

   Then open the Offline library page and click a few files to see that they open. Read **Books and papers to get yourself** there (`offline/GET-THESE-YOURSELF.md`) for what you would need to buy or borrow.

3. **Build the app once.** `npm run offline` builds it if needed and starts it. Let it finish, open http://localhost:3000, and stop it with Ctrl+C. The build copies the fonts and code into `.next/`, so nothing has to be fetched later.

4. **Optional:** if you want the AI tutor while you still have a connection, set it up as in the README. It will not work offline.

## With no internet

```
npm run offline
```

Then open http://localhost:3000 in your browser (or http://localhost:3000/offline for the library). To use another port: `PORT=4000 npm run offline`.

The script rebuilds only when files in `src/`, `content/` or `library/` have changed since the last build, so normally it starts straight away. New downloads in `offline/` do not need a rebuild: the Offline library reads the folder each time you open it (or press **Check the folders again**).

`npm run dev` also works offline: the fonts are stored in the repository (`src/app/fonts/`, SIL Open Font License), so nothing is fetched from Google Fonts.

## What works offline

- Every lesson, research brief, visual, quiz, written answer and reflection.
- Flashcard review, labs, the journal, progress, search, the glossary, the handbook and the evidence pages. Your data stays in `data/mindworks.db`.
- Everything in the Offline library: PDFs open in the browser's own viewer, saved web pages open as PDFs, transcripts as text, and lecture audio plays in the player at the bottom of the page (it remembers where you stopped).
- Wherever a source is shown (the Library, a lesson's Sources and Go deeper lists, book and course pages) an **Offline copy** link appears when a local file exists for it. The original web link stays next to it.

## What does not work offline

- **The AI tutor** and **tutor feedback on written answers**. They call the Anthropic API. With no connection they say so; your written answers are still saved to the journal.
- **Web links.** Links to journals, doi.org, YouTube, OpenStax and other sites need the internet.
- **Material that was not downloaded:** paywalled papers, books still under copyright, lecture videos, and web pages whose terms do not allow a saved copy. The bottom of the Offline library lists each, with the reason, and links to the notes in `offline/` that explain them.
- **EPUB books** download rather than open in the browser; open them with an ebook reader (Apple Books on a Mac). Most free books also have an HTML or PDF copy that opens in the browser.

## Adding a file you got yourself

A bought ebook, a paper from a university library, a scan you made: put it in the right folder and it shows up in the Offline library the next time you open it. No rebuild, no restart.

**A paper:** save it in `offline/papers/` named after its DOI, with `/` and any other symbol except `.`, `-` and `_` replaced by `_`. For DOI `10.1037/a0037559`:

```
offline/papers/10.1037_a0037559.pdf
```

Named like this, it is matched to the citation: it takes the paper's title in the Offline library, and the lessons and Library rows that cite it get an **Offline copy** link. The DOI of every missing paper is in the output of `node scripts/offline/status.mjs`. A paper without a DOI can be named after its source id instead (the id is in `library/modules/<module>/sources*.json`), for example `offline/papers/bjork2011.pdf`. A file with any other name still appears in the Offline library, marked "added by you", but is not linked from the lessons.

**A book:** save it in `offline/books/` named after the book's slug, which is the last part of its Library page address. For the book at `/library/books/kahneman-thinking-fast-and-slow`:

```
offline/books/kahneman-thinking-fast-and-slow.epub
offline/books/kahneman-thinking-fast-and-slow.pdf
```

The book page then lists the file under "On this computer", and the book's card in the Library gets an **Offline copy** marker. PDF, EPUB, MOBI, AZW3, DjVu, HTML and plain text are recognised. A textbook that the Library lists under courses can use the course slug the same way: `offline/books/openstax-psychology-2e.pdf` is linked from the OpenStax course page and from every OpenStax chapter in a lesson's Go deeper list.

Do not edit the manifests by hand; the download scripts rewrite them.

## Where things are

| Folder | What | Written by |
|---|---|---|
| `offline/papers/` and `offline/papers-log.jsonl` | Open-access papers and the result for every cited paper | `download-papers.mjs` |
| `offline/books/` and `manifest.json` | Free books (public domain or openly licensed) | the books download |
| `offline/web/` and `manifest.json` | Reference pages saved as PDF | `save-web-pages.mjs` |
| `offline/lectures/` and `manifest.json` | Transcripts, notes and audio | `download-lectures.mjs` |
| `offline/*.md`, `offline/*/*.md` | Notes on terms and on what was not downloaded | the download scripts |

The app serves these files at `/offline-files/...` and refuses any path outside `offline/`.
