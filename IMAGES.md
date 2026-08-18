# Images

Drop image files in this folder and reference them from `src/data/portfolio.ts`
as `'./img/<filename>'` (relative — `vite.config.ts` uses `base: './'` for
GitHub Pages).

## Slots

| Where | Field in `src/data/portfolio.ts` | Suggested file | Notes |
|---|---|---|---|
| About window avatar | `images.pfp` | `pfp.jpg` | Square crop, ≥ 400×400. Rendered in an 84×84 frame, greyscaled to match the System 7 look. |
| Résumé header (optional) | `images.resume` | `resume.jpg` | Not wired into a window yet. |
| Any blog post | `blog[n].photos[]` | `hackathon-1.jpg`, `ti-on-stage-1.jpg`, … | `{ src, caption }`. A `src: ''` renders an empty dashed photo frame instead of a broken image. |
| Event reflections | `events[n].photos[]` | `event-1.jpg` … `event-4.jpg` | Required by the module: a photo of yourself at each event. |

## Rules of thumb

- Prefer `.jpg` for photos, `.svg`/`.png` for graphics.
- Keep each file under ~500 KB — everything is committed to the repo and
  served by GitHub Pages.
- File names: lowercase, dashes, no spaces (`hack-the-future-2025.jpg`).
