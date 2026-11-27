# FLIPZY — Universal File Converter

> **Any file. Any format. Just flip it.**

FLIPZY is a fast, privacy-first, 100% browser-based file converter web app built with vanilla HTML, CSS, and JavaScript. No installs, no uploads to external servers, and no build step required.

![FLIPZY Logo](FLIPZY%20LOGO.png)

## Features

- **Drag & Drop Workspace**: Drop any file or browse locally—FLIPZY detects the file extension, icon, and size automatically.
- **In-Browser Image Conversion**: Real client-side image re-encoding to `PNG`, `JPG`/`JPEG`, `WEBP`, and `BMP` powered by the HTML5 `<canvas>` API.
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
├── FLIPZY — Universal File Converter.html   # Main single-page application
├── style.css                                # Design tokens, themes, animations, and responsive styles
├── script.js                                # File handling, canvas conversion, format directory, and UI logic
├── FLIPZY LOGO.png                          # Brand logo & favicon
└── README.md                                # Project documentation
```

## Getting Started

1. Clone or download this repository.
2. Open `FLIPZY — Universal File Converter.html` directly in any modern web browser.
3. *(Optional)* Place a looping background video named `bg-video.mp4` in the project root to enable the video backdrop behind the UI.

## How Conversion Works

- **Image Formats (`PNG`, `JPG`/`JPEG`, `WEBP`, `BMP`)**: Decoded in-browser and re-encoded via an offscreen `<canvas>` (`canvas.toBlob`) before generating a downloadable file.
- **Other Formats**: Processed locally via browser `Blob` / `URL.createObjectURL` download packaging (no server-side transcoding backend is included).

## Tech Stack

- **HTML5** — Semantic markup, `<canvas>` conversion & ambient background
- **CSS3** — Custom properties, dark/light theming, glassmorphism, keyframe animations, responsive media queries
- **JavaScript (ES6+)** — Vanilla DOM, IntersectionObserver scroll reveals, client-side Blob & Canvas APIs
- **Typography** — Space Grotesk, Inter, and JetBrains Mono (via Google Fonts)
