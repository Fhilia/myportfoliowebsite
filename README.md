# Fhilia Wijaya — Portfolio v2

## Install & run
```bash
npm install
npm install lenis pdfjs-dist tailwindcss @tailwindcss/vite   # already in package.json; listed for clarity
npm run dev      # http://localhost:3000
npm run build
```
New dependencies: `lenis`, `pdfjs-dist` (case-study thumbnails + viewer), `tailwindcss` + `@tailwindcss/vite` (replaces the CDN script). Removed: Gemini env defines (unused).

## Design system — tweak here
| What | Where | Value |
|---|---|---|
| Colours | `index.css` `:root` / `[data-theme='dark']` | Paper `#F3F1EA`, ink `#17181C`, muted `#5C5C63`; dark `#0D0E11` / `#EDEBE4`. One accent: gold `#B09E3A` (your original), with deeper `#7A6B14` for text on light, `#C9B54A` on dark. |
| Fonts | `index.css` `@theme` | Display **Bricolage Grotesque** (tight −0.045em tracking), body **Instrument Sans**, labels **JetBrains Mono**, CJK fallback **Noto Sans SC** (Chinese display tracking is relaxed automatically via `html:lang(zh)`). |
| Type scale | `index.css` `.t-mega .t-hero .t-h2 .t-h3` | fluid `clamp()` |
| Spacing | `--pad` (page gutter), `--section` (section rhythm) | fluid |
| Easing / durations | `tokens.ts` | `EASE = [0.22, 1, 0.36, 1]`, `DUR` 0.5 / 0.7 / 0.9s, wipe 0.55s |
| Copy / translations | `i18n.ts` | all original keys kept; added `projectsPage`, `ui`, `hero.scroll` |
| Projects | `data/projects.ts` | original data verbatim + `year` (**placeholder "2025" — please confirm**) |

## Structure
- `App.tsx` — shell, wipe page transitions (AnimatePresence), intro, theme/lang.
- `components/SmoothScroll.tsx` — Lenis driven by motion's frame loop.
- `Hero` (masked line reveal, `WordRoll` slot machine, `FieldCanvas` grid), `Marquee`, `About`, `Projects` (pinned sticky storytelling), `ProjectsPage` (tilt cards, filter pill), `CaseStudyViewer` + `PdfViewer` (shared-element open, zoom, ←/→, +/−/0, Esc), `Contact`, `Navbar` (hide on scroll down, `layoutId` pill), `Cursor`, `Magnetic`, `ScrollProgress`.

## Behaviour notes
- Navbar is visible at the top (so theme/language toggles are always reachable); it hides while scrolling down and returns on scroll up.
- Reduced motion: no Lenis, no parallax, no wipe, no intro, static marquee/canvas. Touch: no custom cursor, tilt, or magnetic effects; pinned section falls back to stacked cards below 1024px.
- Canvases pause offscreen / when the tab is hidden; the grid loop also sleeps once it settles.
- Add an `og:image` with an absolute URL before deploying.
