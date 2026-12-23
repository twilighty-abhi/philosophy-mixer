# Illustrations

Illustrations make the app pleasant to look at and give each lesson, module and page a visual identity. They are decorative: they carry no facts the learner needs, and screen readers skip them.

## The one style

Every illustration must look like it was drawn by the same hand. Copy the worked example in `lessons/m00.tsx` and use the helpers in `kit.tsx`.

- **Flat, geometric and friendly.** Simple shapes: circles, rounded rectangles, smooth curves. No gradients, no shadows, no textures, no 3D.
- **Ink outlines.** Main objects have the standard outline: spread `{...INK}` onto the shape (3px, round caps and joins, in the ink colour). Thick coloured lines without an outline are fine for paths and curves.
- **Colour only through the variables.** Use `var(--art-a)` (main accent), `var(--art-b)` (warm second accent), `var(--art-c)` (cool third accent), `var(--art-wash)` (pale background), `var(--art-soft)` (mid tint for large shapes), `var(--art-paper)` (card surface), `var(--art-ink)` (outlines) and `var(--art-line)` (faint rules). Never write a hex, rgb or named colour. This is what makes the art follow the module's palette and the light and dark themes.
- **A full background.** The first element is a rectangle covering the whole viewBox filled with `var(--art-wash)`.
- **One clear idea.** Show the central idea of the lesson or page as a concrete scene or metaphor with 3 to 6 objects. Leave breathing room. Do not fill every corner.
- **No words.** No text, labels, numbers or letters, apart from a single symbol where the idea needs it (a question mark, a plus sign).
- **People are abstract.** A circle head and a rounded body, in accent colours. No facial features beyond at most two dots and a short line, no skin tones, no hair styles, no realistic bodies. Never depict a real, named person.
- **Nothing sensitive drawn literally.** For mental health, abuse, death, eating disorders and similar topics use calm metaphors (weather, paths, light, tangled and untangled lines, a hand holding a thread), never distressed figures, bodies, pills in quantity, weapons or injuries.
- **No brands, logos, flags or copyrighted characters.**
- **Static.** No animation, no scripts, no hooks, no state.

## Sizes

| Kind | Attributes to spread | viewBox | Used for |
|---|---|---|---|
| Banner | `{...BANNER}` | 0 0 800 280 | The top of a lesson |
| Cover | `{...COVER}` | 0 0 400 240 | Modules, labs, handbook groups, page headers |
| Spot | `{...SPOT}` | 0 0 96 96 | Small icons, empty states, list decoration |

Keep important content away from the outer 24 units of a banner or cover, because corners are rounded off.

## Writing one

```tsx
import { BANNER, INK, type Art } from "../kit";

/** One line saying what the picture shows and which idea it stands for. */
const MyLesson: Art = ({ className }) => (
  <svg {...BANNER} className={className}>
    <rect width="800" height="280" fill="var(--art-wash)" />
    <circle cx="400" cy="140" r="60" fill="var(--art-a)" {...INK} />
  </svg>
);
```

- A component takes `className` and passes it to the `<svg>`. Nothing else.
- Aim for 30 to 90 lines per illustration. Use `map` for repeated shapes.
- Give every component a one-line comment saying what it depicts.
- Make each illustration distinct. Two lessons in the same module must not share a composition.
- Read the lesson (or page) first, so the picture is about its actual idea.

## Looking at your work

You cannot start the app, so render your illustrations to a static page and look at them:

1. In your own scratch folder, write an HTML file that pastes each SVG inside a wrapper setting the variables, once for light and once for dark. For a module with hue `H`:

```html
<div style="--card:#ffffff;--foreground:#1c1a17;--art-a:oklch(0.64 0.15 H);--art-b:oklch(0.74 0.13 calc(H + 50));--art-c:oklch(0.56 0.12 calc(H + 310));--art-wash:color-mix(in oklab,var(--art-a) 11%,var(--card));--art-soft:color-mix(in oklab,var(--art-a) 30%,var(--card));--art-paper:var(--card);--art-ink:var(--foreground);--art-line:color-mix(in oklab,var(--foreground) 20%,transparent)">...svg...</div>
```

   For dark, use `--card:#191b1f;--foreground:#ece9e3`. In the pasted SVG, write attributes in plain SVG form (`stroke-width`, not `strokeWidth`).
2. Screenshot it with headless Chrome, using your own profile folder:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=<scratch>/chrome --window-size=840,2400 --screenshot=<scratch>/sheet.png file://<scratch>/sheet.html
```

3. Open the PNG with the Read tool and look. Fix anything that is clipped, overlapping, off-centre, muddy, too busy, or unreadable in dark mode. Check at least a third of your illustrations this way, including the first few, and fix the same faults in the rest.

## Checks

```
npx tsc --noEmit
npx eslint src/components/art
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(" <your files>     # must find nothing
```

Do not run a build or dev server, git, or package installs.
