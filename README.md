# Waraqa (ورقة): exam paper builder
Plain HTML/CSS/JS. No dependencies, no build step, no manifest of packages needed.

## Run / develop
`python -m http.server 8000`, open http://localhost:8000. Edit files and reload (bump `waraqa-v5` in sw.js after changes).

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
