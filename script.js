/* ===== KEYFRAME ANIMATIONS ===== */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 500px;
  }
}
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(255, 216, 77, 0.45);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(255, 216, 77, 0);
  }
}
@keyframes float-icon {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@keyframes ripple-out {
  to {
    transform: scale(4);
    opacity: 0;
  }
}
@keyframes bounce-in {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes card-enter {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@keyframes progress-stripe {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 40px 0;
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes badge-pop {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  60% {
    transform: scale(1.08);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes ambient-drift {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(12px, -10px) scale(1.04);
  }
  66% {
    transform: translate(-10px, 8px) scale(0.98);
  }
}
@keyframes float-card {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@keyframes line-glide {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 200% 50%;
  }
}
@keyframes dot-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.35);
    opacity: 0.7;
  }
}
@keyframes arrow-nudge {
  0%,
  100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(5px);
  }
}

/* ===== CSS VARIABLES ===== */
:root {
  --bg: #222326;
  --bg2: #2b2c30;
  --card: #303136;
  --accent: #ffd84d;
  --accent2: #f4c842;
  --accent-glow: rgba(255, 216, 77, 0.25);
  --tertiary: #a78bfa;
  --tertiary2: #818cf8;
  --tertiary-glow: rgba(167, 139, 250, 0.22);
  --accent-tertiary-soft: rgba(167, 139, 250, 0.12);
  --accent-tertiary-border: rgba(167, 139, 250, 0.28);
  --text: #ffffff;
  --text2: #b8b8bc;
  --text-on-accent: #1a1a1a;
  --border: #414247;
  --success: #38c98a;
  --error: #f16d6d;
  --radius: 16px;
  color-scheme: dark;
}
:root[data-theme="light"] {
  /* Base Surfaces (Light Gray Page & Crisp White Cards) */
  --bg-page: lightgray;
  --bg-card: #ffffff;
  --bg-input: #e5e7eb;
  --border-subtle: #c4c7ce;

  /* Primary Accent: Refined Authoritative Gold */
  --accent-primary: #f5c518;
  --accent-primary-hover: #e0b000;
  --accent-primary-soft: rgba(245, 197, 24, 0.16);

  /* Tertiary Accent: Deep Composed Royal Violet */
  --accent-tertiary: #6d28d9;
  --accent-tertiary-hover: #5b21b6;
  --accent-tertiary-soft: rgba(109, 40, 217, 0.08);
  --accent-tertiary-border: rgba(109, 40, 217, 0.22);

  /* Typography */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-on-accent: #0f172a;

  /* Theme Variable Mappings */
  --bg: var(--bg-page);
  --bg2: var(--bg-input);
  --card: var(--bg-card);
  --border: var(--border-subtle);
  --accent: var(--accent-primary);
  --accent2: var(--accent-primary-hover);
  --accent-glow: var(--accent-primary-soft);
  --tertiary: var(--accent-tertiary);
  --tertiary2: var(--accent-tertiary-hover);
  --tertiary-glow: var(--accent-tertiary-soft);
  --text: var(--text-primary);
  --text2: var(--text-secondary);
  --success: #059669;
  --error: #dc2626;
  color-scheme: light;
}
:root[data-theme="light"] body {
  background-image: radial-gradient(
    circle at 85% 6%,
    rgba(109, 40, 217, 0.035),
    transparent 36%
  );
}
:root[data-theme="light"] .workspace-card,
:root[data-theme="light"] .card,
:root[data-theme="light"] .how-step,
:root[data-theme="light"] .filter-bar {
  box-shadow:
    0 1px 3px rgba(15, 23, 42, 0.05),
    0 4px 16px rgba(15, 23, 42, 0.03);
}
:root[data-theme="light"] .card:hover,
:root[data-theme="light"] .how-step:hover {
  box-shadow:
    0 10px 26px rgba(15, 23, 42, 0.08),
    0 2px 6px rgba(15, 23, 42, 0.04);
}
:root[data-theme="light"] .btn-primary {
  color: var(--text-on-accent);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
:root[data-theme="light"] .btn-primary:hover {
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12);
}
:root[data-theme="light"] .card-cta {
  color: #9a6700;
}
:root[data-theme="light"] .how-action {
  color: var(--tertiary);
}
:root[data-theme="light"] .hero-visual::before {
  opacity: 0.35;
}

/* ===== RESET ===== */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
[hidden] {
  display: none !important;
}
html {
  scroll-padding-top: calc(64px + env(safe-area-inset-top, 0px));
  scroll-behavior: smooth;
  scroll-snap-type: y proximity;
}
section,
footer {
  scroll-snap-align: start;
}
body {
  background: var(--bg);
  color: var(--text);
  font-family:
    Inter,
    system-ui,
    -apple-system,
    sans-serif;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  line-height: 1.5;
  overflow-x: hidden;
  transition:
    background 0.35s ease,
    color 0.35s ease;
}
h1,
h2,
h3,
.brand {
  font-family: "Space Grotesk", Arial, sans-serif;
}
.mono {
  font-family: "JetBrains Mono", ui-monospace, monospace;
}
a {
  color: inherit;
  text-decoration: none;
}
button {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
}
img,
svg {
  display: block;
}
.wrap {
  max-width: 1380px;
  margin: 0 auto;
  padding: 0 24px;
}
body::before {
  content: "";
  position: fixed;
  inset: 0 0 auto;
  height: env(safe-area-inset-top, 0px);
  background: var(--bg2);
  z-index: 50;
}
.scroll-progress {
  position: fixed;
  top: env(safe-area-inset-top, 0px);
  left: 0;
  height: 2.5px;
  width: 0%;
  background: linear-gradient(90deg, var(--tertiary), var(--accent));
  z-index: 60;
  pointer-events: none;
  transition: width 0.08s linear;
  box-shadow: 0 0 10px var(--tertiary-glow);
}

/* ===== BACKGROUND VIDEO & AMBIENT CANVAS ===== */
.bg-media {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}
.bg-video,
.bg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bg-video {
  opacity: 0;
  transition: opacity 0.6s ease;
}
.bg-video.ready {
  opacity: 0.35;
}
:root[data-theme="light"] .bg-video.ready {
  opacity: 0.22;
}
.bg-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 35%,
    rgba(34, 35, 38, 0.45),
    rgba(34, 35, 38, 0.88)
  );
  transition: background 0.35s ease;
}
:root[data-theme="light"] .bg-scrim {
  background: radial-gradient(
    circle at 50% 35%,
    rgba(211, 211, 211, 0.55),
    rgba(211, 211, 211, 0.88)
  );
}

/* ===== NAV ===== */
.nav {
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 40;
  background: rgba(34, 35, 38, 0.82);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  transition:
    background 0.35s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}
.nav.scrolled {
  background: rgba(34, 35, 38, 0.94);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
}
:root[data-theme="light"] .nav {
  background: rgba(255, 255, 255, 0.85);
}
:root[data-theme="light"] .nav.scrolled {
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.08);
}
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1380px;
  margin: 0 auto;
  padding: 12px 24px;
  gap: 16px;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 20px;
  letter-spacing: -0.02em;
  border-radius: 10px;
  padding: 2px 4px;
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.brand:hover {
  transform: scale(1.05);
}
.brand:active {
  transform: scale(0.97);
}
.brand-logo {
  height: 38px;
  width: auto;
  object-fit: contain;
  transition: filter 0.25s ease;
}
.brand:hover .brand-logo {
  filter: drop-shadow(0 0 10px rgba(255, 216, 77, 0.35));
}
.brand svg {
  width: 26px;
  height: 26px;
  transition: transform 0.3s ease;
}
.brand:hover svg {
  transform: rotate(15deg) scale(1.1);
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
}
.nav-links a {
  color: var(--text2);
  padding: 8px 14px;
  border-radius: 10px;
  position: relative;
  transition:
    color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}
.nav-links a::after {
  content: "";
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  border-radius: 999px;
  background: var(--accent);
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-links a:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.05);
}
:root[data-theme="light"] .nav-links a:hover {
  background: rgba(0, 0, 0, 0.04);
}
.nav-links a.active {
  color: var(--text);
  background: rgba(255, 216, 77, 0.1);
}
.nav-links a.active::after,
.nav-links a:hover::after {
  width: 18px;
}
.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.nav-tools {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 12px;
  background: var(--card);
  border: 1px solid var(--border);
}

/* ===== ICON BUTTONS ===== */
.icon-btn {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  color: var(--text2);
  position: relative;
  overflow: hidden;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
.icon-btn:hover {
  background: rgba(255, 216, 77, 0.12);
  color: var(--accent);
  transform: scale(1.06);
}
.icon-btn:active {
  transform: scale(0.92);
}
.icon-btn svg {
  width: 17px;
  height: 17px;
  transition: transform 0.25s ease;
}
.icon-btn:hover svg {
  transform: rotate(12deg);
}

/* ===== PRIMARY BUTTON ===== */
.btn-primary {
  background: var(--accent);
  color: #1a1a1a;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 10px;
  font-size: 14px;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  border: none;
  transition:
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.2s ease,
    box-shadow 0.25s ease;
}
.btn-primary::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgba(255, 255, 255, 0.35) 45%,
    rgba(255, 255, 255, 0.35) 55%,
    transparent 65%
  );
  background-size: 200% 100%;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.btn-primary:hover::before {
  opacity: 1;
  animation: shimmer 1.4s ease infinite;
}
.btn-primary:hover {
  background: var(--accent2);
  transform: translateY(-2px) scale(1.03);
  box-shadow:
    0 6px 24px var(--accent-glow),
    0 2px 8px rgba(0, 0, 0, 0.15);
}
.btn-primary:active {
  transform: translateY(0) scale(0.97);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
.btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
.btn-primary:disabled::before {
  display: none;
}
/* Ripple element added via JS */
.btn-primary .ripple,
.btn-ghost .ripple,
.chip .ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  width: 10px;
  height: 10px;
  pointer-events: none;
  animation: ripple-out 0.6s ease forwards;
}

/* ===== GHOST BUTTON ===== */
.btn-ghost {
  border: 1px solid var(--border);
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.25s ease,
    color 0.2s ease;
}
.btn-ghost:hover {
  border-color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 4px 16px var(--tertiary-glow);
  color: var(--tertiary);
}
.btn-ghost:active {
  transform: translateY(0) scale(0.97);
  box-shadow: none;
}
.btn-ghost .ripple {
  background: rgba(255, 216, 77, 0.25);
}

/* ===== HAMBURGER & MOBILE ACTIONS ===== */
.mobile-actions {
  display: none;
  align-items: center;
  gap: 6px;
}
.hamburger {
  display: flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
}
.hamburger:hover {
  background: var(--card);
}
.hamburger:active {
  transform: scale(0.9);
}
.hamburger svg {
  width: 22px;
  height: 22px;
  transition: transform 0.3s ease;
}
.hamburger[aria-expanded="true"] svg {
  transform: rotate(90deg);
}

/* ===== MOBILE MENU ===== */
.mobile-menu {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 8px 24px 20px;
  border-top: 1px solid var(--border);
}
.mobile-menu a,
.mobile-menu button {
  padding: 12px 4px;
  font-size: 15px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  width: 100%;
  transition:
    color 0.2s ease,
    padding-left 0.2s ease,
    background 0.2s ease;
}
.mobile-menu a:hover,
.mobile-menu button:hover {
  color: var(--accent);
  padding-left: 10px;
  background: rgba(255, 216, 77, 0.04);
}
.mobile-menu.open {
  display: flex;
  animation: slideDown 0.35s ease forwards;
}

/* ===== FOCUS VISIBLE ===== */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ===== HERO ===== */
.hero {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 56px;
  align-items: center;
  min-height: calc(100dvh - 64px);
  padding: 48px 24px;
  max-width: 1380px;
  margin: 0 auto;
}
.hero-copy {
  animation: fadeInUp 0.7s ease both;
}
.badge {
  display: inline-block;
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  color: var(--tertiary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 7px 14px;
  border-radius: 999px;
  margin-bottom: 22px;
  animation: badge-pop 0.5s ease 0.2s both;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}
.badge:hover {
  transform: scale(1.05);
  border-color: var(--tertiary);
  box-shadow: 0 2px 14px var(--tertiary-glow);
}
.hero h1 {
  font-size: clamp(34px, 4.6vw, 56px);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 18px;
}
.hero h1 mark {
  background: var(--accent);
  color: #1a1a1a;
  padding: 0 8px;
  border-radius: 6px;
  box-decoration-break: clone;
  transition: box-shadow 0.3s ease;
}
.hero h1 mark:hover {
  box-shadow: 0 0 0 4px var(--accent-glow);
}
.hero p {
  color: var(--text2);
  font-size: 16px;
  max-width: 46ch;
  margin-bottom: 28px;
  animation: fadeInUp 0.7s ease 0.15s both;
}
.hero-ctas {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 22px;
  animation: fadeInUp 0.7s ease 0.3s both;
}
.hero-ctas .btn-primary,
.hero-ctas .btn-ghost {
  padding: 13px 22px;
  font-size: 15px;
}
.hero-ctas .btn-primary {
  animation: pulse-glow 2.5s ease infinite 1.5s;
}
.trust {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--text2);
  font-size: 12.5px;
  animation: fadeInUp 0.7s ease 0.45s both;
}
.trust-pill {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 5px 12px;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}
.trust-pill:hover {
  border-color: var(--accent-tertiary-border);
  transform: translateY(-1px);
}
.trust strong {
  color: var(--text);
}

/* ===== WORKSPACE CARD ===== */
.hero-visual {
  position: relative;
  animation: fadeInScale 0.7s ease 0.3s both;
}
.hero-visual::before {
  content: "";
  position: absolute;
  inset: -18px;
  background:
    radial-gradient(circle at 20% 20%, var(--tertiary-glow), transparent 55%),
    radial-gradient(circle at 85% 80%, var(--accent-glow), transparent 55%);
  filter: blur(22px);
  z-index: -1;
  pointer-events: none;
  opacity: 0.75;
  animation: ambient-drift 10s ease-in-out infinite;
  transition: opacity 0.35s ease;
}
.hero-visual:hover::before {
  opacity: 1;
}
.format-box.flash {
  border-color: var(--tertiary);
  box-shadow: 0 0 0 3px var(--tertiary-glow);
}
.workspace-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 20px;
  animation: float-card 5.5s ease-in-out infinite;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}
.workspace-card:hover,
.workspace-card:focus-within {
  animation-play-state: paused;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.12);
}
.ws-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}
.ws-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text2);
}
.ws-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--success);
}
.ws-status .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(56, 201, 138, 0.2);
  animation: dot-pulse 2.2s ease-in-out infinite;
}

/* ===== DROP ZONE ===== */
.drop-zone {
  border: 1.5px dashed var(--border);
  border-radius: 14px;
  padding: 28px 16px;
  text-align: center;
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    background 0.25s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}
.drop-zone:hover {
  border-color: var(--accent);
  background: rgba(255, 216, 77, 0.04);
  transform: scale(1.01);
}
.drop-zone.drag {
  border-color: var(--accent);
  background: rgba(255, 216, 77, 0.08);
  transform: scale(1.02);
  box-shadow: 0 0 0 4px var(--accent-glow);
}
.drop-zone svg {
  width: 34px;
  height: 34px;
  margin: 0 auto 10px;
  color: var(--accent);
  animation: float-icon 3s ease-in-out infinite;
}
.drop-zone .dz-title {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 4px;
}
.drop-zone .dz-sub {
  color: var(--text2);
  font-size: 13px;
  margin-bottom: 12px;
}

/* ===== FILE QUEUE ===== */
.file-queue {
  margin-top: 14px;
  animation: fadeInUp 0.25s ease both;
}
.file-queue-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12px;
  color: var(--text2);
}
.file-queue-summary {
  font-weight: 600;
}
.file-clear-btn {
  font-size: 12px;
  font-weight: 600;
  color: var(--text2);
  padding: 3px 8px;
  border-radius: 6px;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}
.file-clear-btn:hover {
  color: var(--error);
  background: rgba(241, 109, 109, 0.1);
}
.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 220px;
  overflow-y: auto;
  padding-right: 2px;
}
.file-list::-webkit-scrollbar {
  width: 5px;
}
.file-list::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 999px;
}
.file-row,
.file-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  background: var(--bg2);
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 13px;
  animation: bounce-in 0.35s ease both;
  transition:
    border-color 0.2s ease,
    background 0.2s ease;
}
.file-item.is-converting {
  border-color: var(--accent-tertiary-border);
}
.file-item.is-done {
  border-color: rgba(56, 201, 138, 0.35);
}
.file-row .ext,
.file-item .ext {
  background: var(--accent);
  color: #1a1a1a;
  border-radius: 6px;
  padding: 3px 7px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}
.file-item-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.file-row .fname,
.file-item .fname {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.file-item .fsize {
  color: var(--text2);
  font-size: 11.5px;
}
.file-item.is-done .fsize {
  color: var(--success);
}
.file-item-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.file-dl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 9px;
  border-radius: 7px;
  font-size: 11.5px;
  font-weight: 600;
  background: rgba(56, 201, 138, 0.14);
  border: 1px solid rgba(56, 201, 138, 0.35);
  color: var(--success);
  transition:
    background 0.15s ease,
    transform 0.15s ease;
}
.file-dl-btn:hover {
  background: rgba(56, 201, 138, 0.24);
  transform: translateY(-1px);
}
.file-rm-btn {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text2);
  font-size: 16px;
  line-height: 1;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}
.file-rm-btn:hover:not(:disabled) {
  color: var(--error);
  background: rgba(241, 109, 109, 0.12);
}
.file-rm-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* ===== CONVERT ROW ===== */
.convert-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
}
.format-box {
  flex: 1;
  position: relative;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 14px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.format-box:hover {
  border-color: var(--tertiary);
}
.format-box:focus-within,
.format-box.open {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}
.format-box label {
  display: block;
  font-size: 11px;
  color: var(--text2);
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.format-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 0;
  color: var(--text);
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.format-trigger:focus {
  outline: none;
}
.format-selected {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.format-ic {
  font-size: 16px;
  line-height: 1;
}
.format-chev {
  width: 18px;
  height: 18px;
  color: var(--text2);
  transition:
    transform 0.25s ease,
    color 0.2s ease;
}
.format-box.open .format-chev {
  transform: rotate(180deg);
  color: var(--accent);
}
.format-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 50;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 10px;
  box-shadow:
    0 18px 48px rgba(0, 0, 0, 0.35),
    0 0 0 1px var(--accent-tertiary-border);
  animation: fadeInUp 0.2s ease both;
}
:root[data-theme="light"] .format-menu {
  box-shadow:
    0 14px 36px rgba(15, 23, 42, 0.14),
    0 0 0 1px var(--border);
}
.format-menu-search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 8px 10px;
  margin-bottom: 8px;
}
.format-menu-search:focus-within {
  border-color: var(--tertiary);
  box-shadow: 0 0 0 2px var(--tertiary-glow);
}
.format-menu-search svg {
  width: 14px;
  height: 14px;
  color: var(--text2);
  flex-shrink: 0;
}
.format-menu-search input {
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text);
  font-size: 13px;
  font-family: inherit;
}
.format-menu-search input:focus {
  outline: none;
}
.format-menu-list {
  max-height: 220px;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 4px;
  padding-right: 2px;
}
.format-menu-list::-webkit-scrollbar {
  width: 5px;
}
.format-menu-list::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 999px;
}
.format-opt {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  text-align: left;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    transform 0.15s ease;
}
.format-opt:hover {
  background: var(--accent-tertiary-soft);
  color: var(--tertiary);
  transform: translateX(2px);
}
.format-opt.active {
  background: var(--accent);
  color: var(--text-on-accent);
}
.format-opt .opt-check {
  margin-left: auto;
  font-size: 12px;
}
.format-empty {
  grid-column: 1 / -1;
  text-align: center;
  color: var(--text2);
  font-size: 12.5px;
  padding: 14px 8px;
}
.arrow-ic {
  width: 20px;
  height: 20px;
  color: var(--accent);
  flex-shrink: 0;
  transition: transform 0.3s ease;
}
.convert-row:hover .arrow-ic {
  transform: translateX(4px);
}

/* ===== PROGRESS ===== */
.progress-wrap {
  height: 6px;
  background: var(--bg2);
  border-radius: 999px;
  overflow: hidden;
  margin-top: 14px;
  animation: fadeInUp 0.3s ease both;
}
.progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(
    90deg,
    var(--accent) 0%,
    var(--tertiary) 55%,
    var(--tertiary2) 100%
  );
  background-size: 200% 100%;
  transition: width 1.3s ease;
  border-radius: 999px;
}
.progress-bar.animating {
  background-image: repeating-linear-gradient(
    -45deg,
    var(--accent),
    var(--accent) 10px,
    var(--accent2) 10px,
    var(--accent2) 20px
  );
  background-size: 40px 100%;
  animation: progress-stripe 0.6s linear infinite;
}

/* ===== DOWNLOAD BOX ===== */
.download-box {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  background: var(--bg2);
  border: 1px solid rgba(56, 201, 138, 0.35);
  border-radius: 12px;
  animation: bounce-in 0.45s ease both;
  box-shadow: 0 4px 20px rgba(56, 201, 138, 0.08);
}
.download-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}
.dl-badge {
  background: rgba(56, 201, 138, 0.14);
  border: 1px solid rgba(56, 201, 138, 0.35);
  color: var(--success);
  border-radius: 7px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}
.dl-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.dl-meta strong {
  font-size: 13px;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dl-meta span {
  font-size: 11.5px;
  color: var(--success);
}
.download-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.dl-btn {
  padding: 9px 14px;
  font-size: 13px;
  flex-shrink: 0;
}
.dl-btn svg {
  width: 16px;
  height: 16px;
}

/* ===== STATUS NOTE ===== */
.status-note {
  margin-top: 14px;
  font-size: 13px;
  color: var(--text2);
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px;
  animation: fadeInUp 0.4s ease both;
}
.status-note strong {
  color: var(--text);
}

/* ===== CONVERT BUTTON — LOADING SPINNER ===== */
.btn-primary.loading {
  pointer-events: none;
  position: relative;
}
.btn-primary.loading::after {
  content: "";
  width: 16px;
  height: 16px;
  border: 2px solid #1a1a1a;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  margin-left: 6px;
}

/* ===== STATS ===== */
.stats {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: rgba(43, 44, 48, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  position: relative;
}
:root[data-theme="light"] .stats {
  background: rgba(229, 231, 235, 0.78);
}
.stats::before {
  content: "";
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--tertiary) 30%,
    var(--accent) 50%,
    var(--tertiary) 70%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: line-glide 5s linear infinite;
  opacity: 0.7;
  pointer-events: none;
}
.stats-inner {
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  padding: 16px 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.stat {
  text-align: center;
  padding: 16px 14px;
  border-radius: 14px;
  border: 1px solid transparent;
  position: relative;
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}
.stat + .stat::before {
  content: "";
  position: absolute;
  left: -6px;
  top: 22%;
  bottom: 22%;
  width: 1px;
  background: var(--border);
  transition: opacity 0.2s ease;
}
.stat:hover {
  background: var(--card);
  border-color: var(--border);
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.stat:hover::before,
.stat:hover + .stat::before {
  opacity: 0;
}
.stat-ic {
  width: 34px;
  height: 34px;
  margin: 0 auto 10px;
  border-radius: 10px;
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  color: var(--tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: float-icon 4s ease-in-out infinite;
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}
.stat:nth-child(2) .stat-ic {
  animation-delay: 0.4s;
}
.stat:nth-child(3) .stat-ic {
  animation-delay: 0.8s;
}
.stat:hover .stat-ic {
  animation-play-state: paused;
  transform: scale(1.12) rotate(-6deg);
  background: linear-gradient(135deg, var(--tertiary), var(--tertiary2));
  border-color: transparent;
  color: #ffffff;
}
.stat-ic svg {
  width: 17px;
  height: 17px;
}
.stat .num {
  font-family: "Space Grotesk", sans-serif;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}
.stat:hover .num {
  color: var(--accent);
  transform: scale(1.05);
}
.stat .lbl {
  color: var(--text2);
  font-size: 13px;
  margin-top: 4px;
}

/* ===== CONVERTERS SECTION ===== */
.section {
  max-width: 1380px;
  margin: 0 auto;
  padding: 48px 24px;
  min-height: calc(100dvh - 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.section > * {
  width: 100%;
}
.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.section-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--tertiary);
  margin-bottom: 8px;
}
.section-eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tertiary);
  box-shadow: 0 0 8px var(--tertiary);
  animation: dot-pulse 2.2s ease-in-out infinite;
}
.section-head h2 {
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.section-head p {
  color: var(--text2);
  font-size: 14px;
  margin-top: 4px;
}

/* ===== SEARCH BOX ===== */
.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 14px;
  min-width: 240px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}
.search-box:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
  transform: scale(1.01);
}
.search-box svg {
  width: 16px;
  height: 16px;
  color: var(--text2);
  flex-shrink: 0;
  transition: color 0.2s ease;
}
.search-box:focus-within svg {
  color: var(--accent);
}
.search-box input {
  background: transparent;
  border: none;
  color: var(--text);
  font-size: 14px;
  width: 100%;
  font-family: inherit;
}
.search-box input:focus {
  outline: none;
}
.directory-search {
  margin-bottom: 14px;
}
.directory-search .search-box {
  width: 100%;
  min-width: 0;
  padding: 12px 16px;
  border-radius: 12px;
}
.directory-chips {
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
  flex: 0 0 auto;
}
.directory-chips .chip {
  padding: 7px 13px;
  font-size: 12.5px;
  line-height: 1.2;
}
.search-clear {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text2);
  font-size: 16px;
  line-height: 1;
  flex-shrink: 0;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
.search-clear:hover {
  background: var(--bg2);
  color: var(--text);
  transform: scale(1.1);
}
.directory-body {
  max-height: 590px;
  overflow-y: auto;
  padding-right: 6px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  scroll-behavior: smooth;
}
.directory-body::-webkit-scrollbar {
  width: 6px;
}
.directory-body::-webkit-scrollbar-track {
  background: transparent;
}
.directory-body::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 999px;
}
.directory-body::-webkit-scrollbar-thumb:hover {
  background: var(--text2);
}

/* ===== FILTER & SORT BAR ===== */
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 12px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 14px;
  margin-bottom: 24px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  align-content: flex-start;
  gap: 8px;
  flex: 0 0 auto;
}
.chip {
  flex-shrink: 0;
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text2);
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.2s ease;
}
.chip:hover {
  border-color: var(--tertiary);
  color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  transform: translateY(-1px) scale(1.03);
  box-shadow: 0 3px 12px var(--tertiary-glow);
}
.chip:active {
  transform: translateY(0) scale(0.96);
}
.chip.active {
  background: var(--accent);
  color: #1a1a1a;
  border-color: var(--accent);
  font-weight: 600;
  box-shadow: 0 2px 12px var(--accent-glow);
}
.chip.active:hover {
  color: #1a1a1a;
  border-color: var(--accent2);
  background: var(--accent2);
  box-shadow: 0 4px 14px var(--accent-glow);
}
.sort-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 7px 10px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.sort-wrap:hover {
  border-color: var(--tertiary);
}
.sort-wrap:focus-within {
  border-color: var(--tertiary);
  box-shadow: 0 0 0 3px var(--tertiary-glow);
}
.sort-wrap svg {
  width: 15px;
  height: 15px;
  color: var(--tertiary);
  flex-shrink: 0;
}
.sort-wrap select {
  background: transparent;
  border: none;
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
}
.sort-wrap select:focus {
  outline: none;
}

/* ===== CONVERTER CARDS ===== */
.results-meta {
  font-size: 12.5px;
  color: var(--text2);
  margin: -10px 0 14px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
  position: relative;
  overflow: hidden;
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 0.2s ease,
    box-shadow 0.3s ease;
}
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--accent-glow), transparent 60%);
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
}
.card:hover::before {
  opacity: 1;
}
.card:hover {
  transform: translateY(-5px) scale(1.02);
  border-color: var(--accent);
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.12),
    0 0 0 1px var(--accent-glow);
}
.card:active {
  transform: translateY(-1px) scale(0.99);
}
.card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.ext-badge {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 5px 9px;
  font-size: 12px;
  font-weight: 600;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}
.card:hover .ext-badge {
  border-color: var(--accent);
  transform: scale(1.05);
}
.ext-icon {
  font-size: 16px;
  line-height: 1;
  display: inline-flex;
  transition: transform 0.3s ease;
}
.card:hover .ext-icon {
  transform: scale(1.2);
}
.card-head svg {
  width: 16px;
  height: 16px;
  color: var(--accent);
  transition: transform 0.3s ease;
}
.card-cat {
  margin-left: auto;
  font-size: 11px;
  font-weight: 600;
  color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  border-radius: 999px;
  padding: 2px 8px;
}
.card:hover .card-head svg {
  animation: arrow-nudge 0.8s ease-in-out infinite;
}
.card p {
  color: var(--text2);
  font-size: 13px;
  margin-bottom: 14px;
}

/* ===== CARD CTA ===== */
.card-cta {
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  position: relative;
  transition:
    gap 0.3s ease,
    color 0.2s ease;
}
.card-cta::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1.5px;
  background: var(--accent);
  transition: width 0.3s ease;
}
.card:hover .card-cta {
  gap: 8px;
}
.card:hover .card-cta::after {
  width: 100%;
}
.view-all {
  text-align: center;
  margin-top: 24px;
}

/* ===== HOW IT WORKS ===== */
.how-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  position: relative;
}
@media (min-width: 1024px) {
  .how-grid::before {
    content: "";
    position: absolute;
    top: 45px;
    left: 16%;
    right: 16%;
    height: 2px;
    background: linear-gradient(90deg, var(--tertiary), var(--accent));
    opacity: 0.25;
    z-index: 0;
    pointer-events: none;
  }
}
.how-step {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
  overflow: hidden;
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 0.2s ease,
    box-shadow 0.3s ease;
}
.how-step::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--accent-glow), transparent 55%);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}
.how-step:hover::before {
  opacity: 1;
}
.how-step:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.14),
    0 0 0 1px var(--accent-glow);
}
.how-step:active {
  transform: translateY(-1px) scale(0.99);
}
.how-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.how-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(255, 216, 77, 0.12);
  border: 1px solid rgba(255, 216, 77, 0.25);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.2s ease,
    color 0.2s ease;
}
.how-icon svg {
  width: 20px;
  height: 20px;
}
.how-step:hover .how-icon {
  transform: scale(1.1) rotate(-6deg);
  background: var(--accent);
  color: #1a1a1a;
}
.how-step .n {
  font-family: "Space Grotesk", sans-serif;
  color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  border-radius: 999px;
  padding: 4px 10px;
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.05em;
  transition:
    border-color 0.2s ease,
    transform 0.25s ease,
    background 0.2s ease;
}
.how-step:hover .n {
  border-color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  transform: scale(1.06);
}
.how-step h3 {
  font-size: 18px;
  margin-bottom: 6px;
}
.how-step p {
  color: var(--text2);
  font-size: 14px;
  flex: 1;
}
.how-action {
  margin-top: 16px;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  opacity: 0.85;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.how-step:hover .how-action {
  opacity: 1;
  transform: translateX(4px);
}

/* ===== FOOTER ===== */
footer {
  border-top: 1px solid var(--border);
  background: rgba(43, 44, 48, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  position: relative;
}
:root[data-theme="light"] footer {
  background: rgba(229, 231, 235, 0.82);
}
footer::before {
  content: "";
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--tertiary) 30%,
    var(--accent) 50%,
    var(--tertiary) 70%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: line-glide 5s linear infinite;
  opacity: 0.7;
  pointer-events: none;
}
.foot-inner {
  max-width: 1380px;
  margin: 0 auto;
  padding: 52px 24px 32px;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 32px;
}
.foot-brand .brand {
  margin-bottom: 12px;
  padding: 0;
}
.foot-brand p {
  color: var(--text2);
  font-size: 13px;
  max-width: 32ch;
  margin-bottom: 14px;
}
.foot-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text2);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 12px;
}
.foot-pill .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(56, 201, 138, 0.2);
  animation: dot-pulse 2.2s ease-in-out infinite;
}
.foot-col h4 {
  font-size: 12px;
  margin-bottom: 14px;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.foot-col a,
.foot-link-btn {
  display: block;
  color: var(--text);
  font-size: 14px;
  margin-bottom: 10px;
  opacity: 0.85;
  text-align: left;
  transition:
    opacity 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
.foot-col a:hover,
.foot-link-btn:hover {
  opacity: 1;
  color: var(--accent);
  transform: translateX(4px);
}
.foot-bottom {
  border-top: 1px solid var(--border);
  padding: 18px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1380px;
  margin: 0 auto;
  color: var(--text2);
  font-size: 12px;
  flex-wrap: wrap;
  gap: 12px;
}
.foot-bottom-right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.back-top {
  font-size: 12px;
  font-weight: 500;
  color: var(--text2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 12px;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    background 0.2s ease;
}
.back-top:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: rgba(255, 216, 77, 0.06);
  transform: translateY(-2px);
}

/* ===== SOCIAL BUTTONS ===== */
.social {
  display: flex;
  gap: 10px;
}
.social a {
  width: 32px;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    color 0.2s ease;
}
.social a:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #1a1a1a;
  transform: translateY(-3px) scale(1.1);
}
.social a:active {
  transform: translateY(0) scale(0.9);
}
.social svg {
  width: 15px;
  height: 15px;
}

/* ===== SECTION & SCROLL TRANSITIONS ===== */
.section-reveal {
  opacity: 0;
  transform: translateY(42px) scale(0.975);
  filter: blur(3px);
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform, filter;
}
.section-reveal.in-view {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
}
@keyframes section-arrive-glow {
  0% {
    box-shadow: inset 0 0 0 0 transparent;
  }
  35% {
    box-shadow:
      inset 0 0 0 2px var(--accent-tertiary-border),
      0 0 36px var(--tertiary-glow);
  }
  100% {
    box-shadow: inset 0 0 0 0 transparent;
  }
}
.section-arrive {
  animation: section-arrive-glow 1.1s ease-out;
  border-radius: 20px;
}

.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.6s ease,
    transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
/* Stagger children */
.reveal-stagger > .reveal:nth-child(1) {
  transition-delay: 0s;
}
.reveal-stagger > .reveal:nth-child(2) {
  transition-delay: 0.08s;
}
.reveal-stagger > .reveal:nth-child(3) {
  transition-delay: 0.16s;
}
.reveal-stagger > .reveal:nth-child(4) {
  transition-delay: 0.24s;
}
.reveal-stagger > .reveal:nth-child(5) {
  transition-delay: 0.32s;
}
.reveal-stagger > .reveal:nth-child(6) {
  transition-delay: 0.4s;
}
.reveal-stagger > .reveal:nth-child(7) {
  transition-delay: 0.44s;
}
.reveal-stagger > .reveal:nth-child(8) {
  transition-delay: 0.48s;
}
.reveal-stagger > .reveal:nth-child(9) {
  transition-delay: 0.52s;
}
.reveal-stagger > .reveal:nth-child(10) {
  transition-delay: 0.56s;
}
.reveal-stagger > .reveal:nth-child(11) {
  transition-delay: 0.6s;
}
.reveal-stagger > .reveal:nth-child(12) {
  transition-delay: 0.64s;
}

/* ===== ALL CONVERSIONS MODAL ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.modal-overlay.open {
  opacity: 1;
  pointer-events: auto;
}
.modal {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  width: 100%;
  max-width: 920px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  transform: translateY(30px) scale(0.95);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}
.modal-overlay.open .modal {
  transform: translateY(0) scale(1);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 24px 24px 0;
  gap: 16px;
}
.modal-header h2 {
  font-family: "Space Grotesk", Arial, sans-serif;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.modal-header p {
  color: var(--text2);
  font-size: 14px;
  margin-top: 4px;
}
.modal-close {
  width: 36px;
  height: 36px;
  min-width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  color: var(--text2);
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
.modal-close svg {
  width: 20px;
  height: 20px;
}
.modal-close:hover {
  background: var(--card);
  color: var(--text);
  transform: rotate(90deg);
}
.modal-close:active {
  transform: scale(0.9);
}
.modal-search-row {
  padding: 16px 24px 0;
}
.modal-search-row .search-box {
  min-width: 0;
  width: 100%;
}
.modal-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 24px 12px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.modal-chips .chip {
  padding: 5px 11px;
  font-size: 11.5px;
}
.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  scroll-behavior: smooth;
}
.modal-body::-webkit-scrollbar {
  width: 6px;
}
.modal-body::-webkit-scrollbar-track {
  background: transparent;
}
.modal-body::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 999px;
}
.modal-body::-webkit-scrollbar-thumb:hover {
  background: var(--text2);
}

/* Category group inside modal */
.modal-cat-group {
  animation: fadeInUp 0.35s ease both;
}
.modal-cat-title {
  font-family: "Space Grotesk", Arial, sans-serif;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.modal-cat-title .cat-icon {
  font-size: 18px;
}
.modal-cat-title .cat-count {
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  font-weight: 600;
  color: var(--tertiary);
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  padding: 2px 8px;
  border-radius: 999px;
}
.modal-pair-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 8px;
}
.modal-pair {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 13px;
  cursor: pointer;
  transition:
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
  text-decoration: none;
  color: var(--text);
}
.modal-pair:hover {
  transform: translateY(-2px) scale(1.03);
  border-color: var(--accent);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  background: rgba(255, 216, 77, 0.04);
}
.modal-pair:active {
  transform: scale(0.97);
}
.modal-pair .pair-from,
.modal-pair .pair-to {
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-tertiary-soft);
  border: 1px solid var(--accent-tertiary-border);
  color: var(--tertiary);
}
.modal-pair .pair-to {
  background: var(--accent);
  color: #1a1a1a;
  border-color: var(--accent);
}
.modal-pair .pair-icon {
  font-size: 14px;
  line-height: 1;
  display: inline-flex;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}
.modal-pair:hover .pair-icon {
  transform: scale(1.25);
}
.modal-pair .pair-arrow {
  color: var(--accent);
  font-size: 12px;
  transition: transform 0.2s ease;
}
.modal-pair:hover .pair-arrow {
  transform: translateX(2px);
}

/* Modal empty state */
.modal-empty {
  text-align: center;
  padding: 48px 24px;
  color: var(--text2);
}
.modal-empty svg {
  margin: 0 auto 12px;
  opacity: 0.4;
}
.modal-empty p {
  font-size: 14px;
}

/* ===== RESPONSIVE ===== */
a,
button,
select,
input,
.drop-zone,
.card,
.how-step,
.modal-pair {
  -webkit-tap-highlight-color: transparent;
}
.chips,
.modal-chips {
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x proximity;
}
.chips::-webkit-scrollbar,
.modal-chips::-webkit-scrollbar {
  display: none;
}
.chips .chip,
.modal-chips .chip {
  scroll-snap-align: start;
}

@media (min-width: 1024px) {
  .hero {
    gap: 64px;
    padding: 40px 32px;
  }
  .hero h1 {
    font-size: clamp(42px, 4.8vw, 66px);
  }
  .hero p {
    font-size: 17.5px;
    max-width: 50ch;
  }
  .workspace-card {
    padding: 28px;
  }
  .drop-zone {
    padding: 42px 24px;
  }
  .drop-zone svg {
    width: 42px;
    height: 42px;
  }
  .drop-zone .dz-title {
    font-size: 17px;
  }
  #convertBtn {
    padding: 14px 22px;
    font-size: 15.5px;
  }
  .section {
    padding: 48px 32px;
  }
  .section-head h2 {
    font-size: 36px;
  }
  .grid {
    gap: 20px;
  }
  .card {
    padding: 24px;
  }
  .card p {
    font-size: 14px;
  }
  .how-grid {
    gap: 24px;
  }
  .how-step {
    padding: 30px;
  }
  .how-step h3 {
    font-size: 20px;
  }
  .how-step p {
    font-size: 15px;
  }
}

@media (min-width: 1440px) {
  .nav-inner,
  .hero,
  .stats-inner,
  .section,
  .foot-inner,
  .foot-bottom {
    max-width: 1480px;
  }
}

@media (max-height: 680px) and (min-width: 1024px) {
  .hero,
  .section {
    min-height: auto;
    padding-top: 36px;
    padding-bottom: 36px;
  }
}

@media (max-width: 1023px) {
  .hero {
    min-height: auto;
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 40px 24px 36px;
  }
  .section {
    min-height: auto;
    padding: 44px 24px;
  }
  .hero p {
    max-width: 60ch;
  }
  .stats-inner {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .stat + .stat::before {
    display: none;
  }
  .stat {
    background: var(--card);
    border-color: var(--border);
  }
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .how-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .how-step:last-child {
    grid-column: span 2;
  }
  .foot-inner {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .foot-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 767px) {
  .nav-inner {
    padding: 8px 14px;
  }
  .brand-logo {
    height: 30px;
  }
  .nav-links,
  .nav-actions {
    display: none;
  }
  .mobile-actions {
    display: flex;
  }
  .mobile-menu {
    padding: 6px 14px 16px;
  }
  .mobile-menu a,
  .mobile-menu button {
    min-height: 40px;
    font-size: 14px;
    display: flex;
    align-items: center;
  }
  .hero {
    min-height: auto;
    gap: 20px;
    padding: 22px 14px 26px;
  }
  .badge {
    padding: 5px 10px;
    font-size: 11px;
    margin-bottom: 12px;
  }
  .hero h1 {
    font-size: 28px;
    margin-bottom: 12px;
  }
  .hero p {
    font-size: 14px;
    margin-bottom: 18px;
  }
  .hero-ctas {
    margin-bottom: 16px;
    gap: 8px;
  }
  .hero-ctas a {
    flex: 1;
    text-align: center;
    padding: 10px 14px;
    font-size: 13.5px;
    min-height: 42px;
  }
  .trust {
    gap: 6px;
    font-size: 11.5px;
  }
  .trust-pill {
    padding: 4px 10px;
  }
  .workspace-card {
    padding: 14px;
    border-radius: 14px;
  }
  .ws-bar {
    margin-bottom: 10px;
    padding-bottom: 8px;
  }
  .drop-zone {
    padding: 18px 12px;
  }
  .drop-zone svg {
    width: 28px;
    height: 28px;
    margin-bottom: 6px;
  }
  .drop-zone .dz-title {
    font-size: 14px;
  }
  .drop-zone .dz-sub {
    font-size: 12px;
    margin-bottom: 4px;
  }
  .convert-row {
    margin: 12px 0;
  }
  .format-box {
    padding: 8px 10px;
  }
  .format-box select,
  .search-box input,
  .modal-search-row input,
  .sort-wrap select {
    font-size: 16px;
  }
  .filter-bar {
    padding: 8px;
    gap: 8px;
    margin-bottom: 16px;
  }
  .chip {
    padding: 5px 10px;
    font-size: 12px;
  }
  .sort-wrap {
    width: 100%;
    justify-content: space-between;
    padding: 6px 10px;
  }
  .sort-wrap select {
    flex: 1;
  }
  .section {
    min-height: auto;
    padding: 32px 14px;
  }
  .section-head {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 16px;
    gap: 10px;
  }
  .section-head h2 {
    font-size: 22px;
  }
  .section-head p {
    font-size: 13px;
  }
  .search-box {
    min-width: 0;
    width: 100%;
    padding: 8px 12px;
  }
  .results-meta {
    font-size: 11.5px;
    margin: -6px 0 10px;
  }
  .stats-inner {
    padding: 14px;
    gap: 8px;
  }
  .stat {
    padding: 10px 8px;
  }
  .stat-ic {
    width: 28px;
    height: 28px;
    margin-bottom: 6px;
  }
  .stat-ic svg {
    width: 14px;
    height: 14px;
  }
  .stat .num {
    font-size: 20px;
  }
  .stat .lbl {
    font-size: 11.5px;
  }
  .grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .card {
    padding: 14px;
    border-radius: 12px;
  }
  .card p {
    font-size: 12.5px;
    margin-bottom: 10px;
  }
  .how-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .how-step {
    padding: 16px;
    border-radius: 12px;
  }
  .how-top {
    margin-bottom: 12px;
  }
  .how-icon {
    width: 34px;
    height: 34px;
  }
  .how-icon svg {
    width: 17px;
    height: 17px;
  }
  .how-step h3 {
    font-size: 16px;
  }
  .how-step p {
    font-size: 13px;
  }
  .how-action {
    margin-top: 10px;
    font-size: 12px;
  }
  .how-step:last-child {
    grid-column: auto;
  }
  .foot-inner {
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    padding: 28px 14px 18px;
  }
  .foot-brand {
    grid-column: 1 / -1;
  }
  .stat:last-child {
    grid-column: span 2;
  }
  .stats-inner {
    grid-template-columns: repeat(2, 1fr);
  }
  .foot-bottom {
    padding: 14px;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .foot-bottom-right {
    width: 100%;
    justify-content: center;
  }
  .modal-overlay {
    align-items: flex-end;
    padding: 0;
  }
  .modal {
    max-height: 90dvh;
    border-radius: 20px 20px 0 0;
    transform: translateY(40px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .modal-overlay.open .modal {
    transform: translateY(0);
  }
  .modal-header {
    padding: 18px 16px 0;
  }
  .modal-header h2 {
    font-size: 20px;
  }
  .modal-search-row {
    padding: 12px 16px 0;
  }
  .modal-chips {
    padding: 10px 16px 10px;
    max-height: 112px;
    overflow-y: auto;
  }
  .modal-body {
    padding: 12px 16px 20px;
  }
  .directory-body {
    max-height: 380px;
    gap: 18px;
  }
  .modal-pair-grid {
    grid-template-columns: 1fr;
  }
  .modal-pair {
    min-height: 44px;
  }
}

@media (max-width: 479px) {
  .brand-logo {
    height: 28px;
  }
  .hero h1 {
    font-size: 25px;
  }
  .hero-ctas {
    flex-direction: column;
  }
  .hero-ctas a {
    width: 100%;
  }
  .download-box {
    flex-direction: column;
    align-items: stretch;
  }
  .download-actions {
    flex-direction: column;
    width: 100%;
  }
  .dl-btn {
    width: 100%;
    justify-content: center;
  }
  .foot-inner {
    grid-template-columns: 1fr;
  }
  .modal-chips {
    max-height: 96px;
  }
  .stat .num {
    font-size: 19px;
  }
  .stat .lbl {
    font-size: 11px;
  }
}

@media (hover: none) {
  .card:hover,
  .how-step:hover,
  .stat:hover,
  .btn-primary:hover,
  .btn-ghost:hover,
  .chip:hover,
  .modal-pair:hover {
    transform: none;
    box-shadow: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
