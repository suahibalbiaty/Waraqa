# Waraqa (ورقة) — Offline-First Exam Paper Builder

**Waraqa (ورقة)** is a lightweight, zero-dependency exam paper builder crafted with plain HTML, CSS, and JavaScript. Designed to save teachers significant preparation time on both mobile devices and desktops, it provides a live A4-ready preview, bilingual workflows (Arabic and English), math/formatting support, multi-image question attachments, local auto-save, and offline caching via a Service Worker.

## Showcase & Screenshots

Place your 6 showcase images inside `docs/screenshots/` (or update the paths below to match your repository structure):

| Preview | Description |
| --- | --- |
| ![Create Exams. Beautifully.](docs/screenshots/01-create-exams.jpg) | **Create Exams. Beautifully.** — Responsive mobile editor paired with a clean exam paper preview. |
| ![One Tool. Two Languages.](docs/screenshots/02-two-languages.jpg) | **One Tool. Two Languages.** — Seamless Arabic (RTL) and English (LTR) exam layout support. |
| ![Every Detail. Your Control.](docs/screenshots/03-every-detail.jpg) | **Every Detail. Your Control.** — Question settings, score controls, layout options, and word boxes. |
| ![Create. Customize. Export.](docs/screenshots/04-customize-export.jpg) | **Create. Customize. Export.** — Side-by-side editing and print-ready paper inspection. |
| ![From Ideas to Exam Papers.](docs/screenshots/05-export-flow.jpg) | **From Ideas to Exam Papers.** — Streamlined export workflow for PDF, JPG, and printing. |
| ![Designed for Better Exams.](docs/screenshots/06-better-exams.jpg) | **Designed for Better Exams.** — Question builders, custom frames, and bilingual controls. |

## Why Waraqa? (Purpose & Value)

- **Faster Exam Creation:** Build headers, numbered questions, sub-branches, word boxes, and point allocations in one place with immediate visual feedback.
- **Mobile & Desktop Friendly:** Works comfortably on smartphones as well as laptops without requiring heavy desktop word processors.
- **Bilingual & Academic Formatting:** Supports Arabic and English exam conventions, inline text formatting (`**bold**`, `*italic*`, `__underline__`), and math expressions (`$\frac{a}{b} \sqrt{x} x^{2} H_{2}O \pi$`).
- **Rich Media Inside Questions:** Attach multiple images per question or branch with independent sizing, positioning, and opacity controls.
- **Privacy & Offline Reliability:** No backend server, no package manifest, and no build step required. Auto-save persists drafts locally in the browser.

## Project Structure

- `index.html` — Application entry point.
- `app.js` — Editor state, rendering logic, auto-save, and export helpers.
- `style.css` — UI layout, responsive rules, and exam paper styling.
- `sw.js` — Service Worker for offline caching (bump the cache version after updates).
- `manifest.json` & `icon.svg` — PWA metadata and app icon.
- `fonts/` — Bundled paper and UI font files (`paper*.ttf`, `ui*.ttf`, and license notes).
- `README.md` — Project documentation.

## Run, Develop & Deploy

### Local Development
```bash
python -m http.server 8000
