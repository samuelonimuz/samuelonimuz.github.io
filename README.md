# Samuel.OS — e-portfolio

A Mac System 7 desktop, rebuilt in the browser, as my e-portfolio for the
**Professional Networking** module (Howest, Applied Computer Science).

Live: <https://samuelonimuz.github.io>

Every section is a draggable window: About, Projects, Skills, Notes (blog),
Events, Design Notes, Résumé, Mailbox, a working Calculator and a Spotify
metadata player. Icon positions persist in `localStorage`.

## Three themes

The same content renders in three shells, switchable at runtime and remembered
in `localStorage`. First-time visitors land on the plain multi-page site; the
other two are one click away (navbar dropdown, Themes menu, Start menu):

| Theme | Shell | Stylesheet |
|---|---|---|
| `wordpress` (default) | `src/shells/PlainShell.tsx` | `src/styles/plain.css` |
| `system7` | `src/shells/System7Shell.tsx` | `src/styles/system7.css` |
| `xp` | `src/shells/XpShell.tsx` | `src/styles/xp.css` |

Every window body lives in `src/windows.tsx` and is shared by all three — only
the chrome and the stylesheet change. The theme stylesheets restyle the shared
content classes under `:root[data-theme='…']`, so no component knows which
theme it is in (the one exception is `Avatar`, which picks the dithered
portrait for the Mac shell and the colour one elsewhere).

## Stack

- **Vite + React 19 + TypeScript** — one static bundle, no server
- **Hand-written CSS** (`src/styles/system7.css`) — no UI framework; the 1-bit
  look is dithered gradients, 1px borders and hard box-shadows
- **Fonts** — Silkscreen (Chicago-style UI) + VT323 (body copy)
- **Icons** — hand-drawn SVG paths on a 32×32 pixel grid (`src/components/Icons.tsx`)
- **Hosting** — GitHub Pages via `.github/workflows/deploy.yml` on push to `main`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build  →  dist/
npm run lint
```

`vite.config.ts` sets `base: './'` so the build works from any subpath on
GitHub Pages. Keep asset URLs relative.

## Where the content lives

Everything is typed data in **`src/data/portfolio.ts`** — there is no CMS and no
markdown pipeline. Adding a post is editing that file and pushing.

| Export | Renders in |
|---|---|
| `profile`, `education`, `languages` | About, Résumé, Mailbox |
| `projects` | Projects |
| `skills` | Skills |
| `blog` | Notes.txt |
| `events` | Events (with a 300–500 word counter) |
| `spotify` | Samuel.fm (incl. the pinned podcast episode) |
| `images` | profile picture and other photos |

Photos go in `public/img/` — see [IMAGES.md](IMAGES.md). Any photo slot left as
`src: ''` renders a deliberate empty frame instead of a broken image, so the
site always builds.

## Open TODOs

Search the source for `TODO:` — the remaining ones are content, not code:
the four event reflections, the hackathon details, the LinkedIn PDF export,
the TI on STAGE date, and the custom domain via Combell.
