# Waraqa (ورقة): exam paper builder
Plain HTML/CSS/JS. No dependencies, no build step, no manifest of packages needed.

## Run / develop
`python -m http.server 8000`, open http://localhost:8000. Edit files and reload (bump `waraqa-v14` in sw.js after changes).

## Deploy free
Upload this folder to GitHub Pages, Netlify or Cloudflare Pages (service limits apply). HTTPS enables install and offline use.

## Android APK (later)
`npm init -y; npm i @capacitor/core @capacitor/cli @capacitor/android`, copy the app files to `www/`, `npx cap init`, `npx cap add android`, `npx cap open android`. JPG/JSON downloads and printing will need Capacitor plugins.

## Use
PDF: press "PDF", choose "Save as PDF", A4, no headers/footers. Math: `$\frac{a}{b} \sqrt{x} x^{2} H_{2}O \pi$`. Format: `**bold** *italic* __underline__`.
Font: GNU FreeSerif subset (GPL with font exception) on the paper; see "Fonts" below. To use Noto Naskh Arabic, copy its Regular and Bold TTF files over `fonts/paper.ttf` and `paper-bold.ttf`, then bump the cache name in sw.js.

## Design rules taken from the references
Thin page frame; three-column header; note line; rule between questions; س1/ with أ ب branches; marks in parentheses at the far side; centred closing phrase; teacher name at the bottom.

## Fonts
- Paper: `fonts/paper*.ttf` (GNU FreeSerif subset, GPL with font exception).
- Interface: `fonts/ui*.ttf` are IBM Plex Sans Arabic Regular and Bold, unmodified (SIL Open Font License, see `fonts/OFL-IBMPlexSansArabic.txt`). Symbols it lacks, or a failed load, fall back to the device `system-ui`, then `sans-serif`.
- Equations use the browser’s math font, so they can differ slightly between devices.

## Preview zoom
Use − / + (the middle button fits the page), pinch, or double-tap; drag to move.

## Auto save
Changes are saved to this browser about half a second after you stop. The browser shows its own leave warning only while a save is pending; some mobile browsers skip it, and a force-closed browser can lose the last moment of typing. Older projects open without migration.

## v4
Layouts: phone (under 700px, paper above editor), tablet and desktop (side by side). Each question or branch can hold several images, each with its own size, position and opacity. Styled dropdowns and animated collapsing need a recent Chrome; older browsers show the standard ones.

## v5 visual update
Themes (settings ⚙ on the home screen, stored in this browser only), 11 page frames (saved per exam in `frame`), colour codes §0–§9 and ~ in question text, and a new-project guide (Help `?` in the editor). Interface themes never affect the paper.

## v6
Animated themes (Neural Flow, Aurora Silk, Deep Ocean) are CSS-only layers moved with transforms; they stop with 'reduce motion', with the Static background switch in Settings, and are off by default on devices reporting 2 GB RAM or less. Icons are an inline Lucide-style SVG set in `app.js`.

## Model Answers
Each exam can have one linked answer project (`kind:'answer'`, `parentId` / `answerProjectId`). It copies the structure and marks with text cleared, prints the heading MODEL ANSWERS / الأجوبة النموذجية instead of the exam header, and is hidden from the home list while its exam exists (open the exam to reach both).

## Arabic paper font
Arabic characters on the paper (exam and model answers) use Amiri (`fonts/amiri*.ttf`, subset of Amiri Regular/Bold, SIL OFL 1.1, see `fonts/OFL-Amiri.txt`). Latin letters, digits and ASCII punctuation still use the FreeSerif paper font. The JPG export embeds both fonts.
