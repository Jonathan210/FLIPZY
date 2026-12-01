# FLIPZY — Universal File Converter

> **Any file. Any format. Just flip it.**

FLIPZY is a fast, privacy-first, 100% browser-based universal file converter built with vanilla HTML, CSS, and JavaScript. No installs, no server uploads, and no build step required.

![FLIPZY Logo](FLIPZY%20LOGO.png)

## Features

- **Welcome Screen**: Clean intro screen on page open that transitions straight into the conversion workspace (or format directory) with mouse or keyboard (`Enter` / `Escape`).
- **Batch & Single-File Queue**: Drag & drop or browse one or multiple files at once, review queued items with extension badges and file sizes, remove individual files, or clear the queue.
- **Guided 3-Step Conversion Layout**: Live step indicator (`1. Add Files › 2. Format › 3. Convert`) with progress tracking.
- **In-Browser Image Conversion**: Real client-side image re-encoding to `PNG`, `JPG`/`JPEG`, `WEBP`, and `BMP` powered by the HTML5 `<canvas>` API.
- **Flexible Download Options**:
  - Single-file conversion: instant direct download.
  - Multi-file batch conversion: per-file **Save** buttons, **Download All**, or one-click **Download ZIP** generated client-side in pure JavaScript.
- **Searchable Format Picker**: Custom dropdown with instant search across supported output formats and popular quick picks.
- **775+ Format Pairs Across 16 Categories**: Interactive format directory with live search and category filter chips covering:
  - Documents (65) · Spreadsheets (36) · Presentations (21)
  - Images (137) · Video (89) · Audio (76)
  - eBooks (40) · 3D & CAD (81) · Data & Code (51)
  - Geospatial (5) · Email & Calendar (4) · Database & Ledger (8)
  - Vectors & Design (37) · Fonts (28) · Archives (60) · Subtitles (37)
- **Dark & Light Themes**: Automatic system theme detection with manual toggle and `localStorage` persistence.
- **Ambient Motion Background**: Smooth animated `<canvas>` gradient orbs (`#bgCanvas`), with built-in support for an optional `bg-video.mp4` background layer (`#bgVideo`), plus `prefers-reduced-motion` support.
- **Responsive UI**: Designed for desktop, tablet, and mobile screens with a collapsible mobile navigation drawer and top scroll-progress indicator.

## Project Structure

```text
FLIPZY/
├── index.html          # Main single-page application
├── style.css           # Design tokens, themes, animations, and responsive styles
├── script.js           # File queue, canvas conversion, pure-JS ZIP builder, and UI logic
├── FLIPZY LOGO.png     # Brand logo & favicon
└── README.md           # Project documentation
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser.
3. *(Optional)* Place a looping background video named `bg-video.mp4` in the project root to enable the video backdrop behind the UI.

## How Conversion Works

- **Image Formats (`PNG`, `JPG`/`JPEG`, `WEBP`, `BMP`)**: Decoded in-browser and re-encoded via an offscreen `<canvas>` (`canvas.toBlob`) before generating downloadable files.
- **Batch ZIP Export**: Multi-file batches are packaged into a `.zip` archive in-browser using a zero-dependency pure-JavaScript ZIP builder (Store method + CRC32 + automatic duplicate filename handling).
- **Other Formats**: Processed locally via browser `Blob` / `URL.createObjectURL` download packaging (no server-side transcoding backend is included).

## Tech Stack

- **HTML5** — Semantic markup, `<canvas>` conversion & ambient background
- **CSS3** — Custom properties, dark/light theming, glassmorphism, keyframe animations, responsive media queries
- **JavaScript (ES6+)** — Vanilla DOM, IntersectionObserver scroll reveals, client-side Blob, Canvas, and pure-JS ZIP APIs
- **Typography** — Space Grotesk, Inter, and JetBrains Mono (via Google Fonts)
