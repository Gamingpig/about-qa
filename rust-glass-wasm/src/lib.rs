//! Rust-Glass WebAssembly Optical, Style & Spring Physics Engine
//! - Apple iOS 26 Liquid Glass cards + interactive controls
//! - Draggable Liquid Glass Lens Droplet (for segmented bars & tabs, like Phone/WhatsApp iOS 26)
//! - Draggable iOS 26 Liquid Glass Switches (hold & drag thumb, morphs into clear lens droplet)
//! - Zero live backdrop-filter on mobile/low-end & controls; 20% (4px) desktop-only blur

use core::cell::UnsafeCell;

static APPLE_GLASS_CSS: &str = r#"
:root {
  --rg-rim-alpha: 0.68;
  --rg-rim-base: 0.26;
  --rg-dark-edge: 0.28;
  --rg-shadow-tint: 99, 102, 241;
  --rg-shadow-alpha: 0.26;
  --rg-dispersion: 0.36;
  --rg-angle: 135deg;
  --rg-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Ultra-transparent Apple Clear Liquid Glass cards */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  #header-section,
  #main-music-card,
  #mini-player-toggle,
  #kart-mini-toggle,
  #footer-bubble,
  #footer-expandable-menu,
  #back-to-top,
  #cp-trigger,
  #ui-controls,
  .glass-card,
  .glow-card,
  .glass-stage,
  .glass-panel
) {
  background: rgba(255, 255, 255, 0.012) !important;
  background-color: rgba(255, 255, 255, 0.012) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  contain: layout style;
  border: 1px solid rgba(255, 255, 255, 0.24) !important;
  box-shadow:
    0 20px 44px -20px rgba(0, 0, 0, 0.50),
    0 10px 28px -14px rgba(var(--rg-shadow-tint), var(--rg-shadow-alpha)),
    0 0 0 1px rgba(0, 0, 0, var(--rg-dark-edge)),
    inset 0 1.5px 1px rgba(255, 255, 255, var(--rg-rim-alpha)),
    inset 1.5px 0 1px rgba(255, 255, 255, var(--rg-rim-base)),
    inset 0 -1.5px 1px rgba(170, 225, 255, 0.30),
    inset -1px 0 1px rgba(255, 255, 255, 0.16),
    inset 0 0 18px rgba(255, 255, 255, 0.02) !important;
}

/* ~20% lightweight blur (4px) ONLY on capable desktop GPUs */
html.gp-desktop.dark:not(.low-end):not(.gp-android-lowend):not(.gp-reduced-transparency) :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  #header-section,
  #main-music-card,
  #mini-player-toggle,
  #footer-bubble,
  #footer-expandable-menu,
  #ui-controls,
  .glass-card,
  .glow-card,
  .glass-panel
) {
  backdrop-filter: blur(4px) saturate(1.25) !important;
  -webkit-backdrop-filter: blur(4px) saturate(1.25) !important;
}

html.dark :is(body.liquid-glass-active, body):not(.standby-mode) :is(.glass-card, #header-section, #main-music-card) :is(h1, h2, h3, p, span) {
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.48);
}

/* =========================================================================
   Apple iOS 26 / macOS Tahoe Liquid Glass Controls: Buttons, Tiles, Sliders
   ========================================================================= */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top),
  .aud-btn,
  .settings-category-tile,
  #ui-controls-items button
) {
  border-radius: 9999px;
  border-color: rgba(255, 255, 255, 0.24);
  box-shadow:
    0 6px 18px -8px rgba(0, 0, 0, 0.44),
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    inset 0 -1px 0 rgba(170, 225, 255, 0.14);
  transition:
    transform 0.34s var(--rg-spring),
    box-shadow 0.24s ease,
    border-color 0.22s ease,
    background-color 0.22s ease,
    opacity 0.24s ease !important;
}

/* Only non-positioned buttons get position:relative + overflow:hidden for touch bloom (never override .absolute/.fixed X buttons!) */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top):not(.absolute):not(.fixed):not([class*="absolute"]):not([class*="fixed"]):not(.rg-has-switch),
  .aud-btn,
  .settings-category-tile
) {
  position: relative;
  overflow: hidden;
}

/* Touch-Point Illumination Bloom (SwiftUI .glassEffect(.regular.interactive())) */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top):not(.rg-ios-switch):not(.absolute):not(.fixed):not([class*="absolute"]):not([class*="fixed"]),
  .aud-btn,
  .settings-category-tile
)::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 3;
  opacity: 0;
  background: radial-gradient(
    92px circle at var(--rg-tx, 50%) var(--rg-ty, 50%),
    rgba(255, 255, 255, 0.56) 0%,
    rgba(140, 220, 255, 0.22) 38%,
    transparent 72%
  );
  transition: opacity 0.22s ease;
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top):not(.absolute):not(.fixed),
  .aud-btn,
  .settings-category-tile
):is(.rg-gel-active, :active)::after {
  opacity: 1;
  transition: opacity 0.04s ease;
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  .settings-category-tile,
  .settings-item,
  #global-settings-menu,
  #lyrics-settings-menu,
  .aud-btn
) {
  border-radius: 18px !important;
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top),
  .aud-btn,
  .settings-category-tile
):hover {
  border-color: rgba(255, 255, 255, 0.46);
  box-shadow:
    0 10px 24px -8px rgba(0, 0, 0, 0.52),
    0 4px 16px -4px rgba(var(--rg-shadow-tint), 0.30),
    inset 0 1.25px 0 rgba(255, 255, 255, 0.68),
    inset 0 -1px 0 rgba(170, 225, 255, 0.22);
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) :is(
  button:not(#pwa-install-btn):not(#back-to-top):not(.absolute):not(.fixed):not([class*="-translate-"]),
  .aud-btn,
  .settings-category-tile
):active {
  transform: translate3d(var(--rg-dx, 0px), var(--rg-dy, 0px), 0) scale(0.96) !important;
  transition-duration: 0.08s !important;
}

/* Interactive Gel-Swell + Lean (driven by Rust WASM rg_nudge_step) */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end) .rg-gel-active {
  transform: translate3d(var(--rg-dx, 0px), var(--rg-dy, 0px), 0) scale(var(--rg-sx, 1.045), var(--rg-sy, 1.045)) !important;
  border-color: rgba(255, 255, 255, 0.78) !important;
  box-shadow:
    0 14px 30px -6px rgba(0, 0, 0, 0.55),
    0 4px 20px -2px rgba(var(--rg-shadow-tint), 0.45),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.92),
    inset 0 -1.5px 1px rgba(150, 225, 255, 0.40) !important;
  transition: border-color 0.1s ease, box-shadow 0.1s ease !important;
}

/* =========================================================================
   iOS 26 / macOS Tahoe Control Center (#ui-controls) Liquid Capsule Morph
   ========================================================================= */
#ui-controls {
  border-radius: 9999px !important;
  padding: 4px !important;
  transition:
    transform 0.42s var(--rg-spring),
    border-radius 0.38s var(--rg-spring),
    box-shadow 0.30s ease !important;
}

#ui-controls #ui-controls-toggle,
#ui-controls #ui-controls-items button {
  border-radius: 9999px !important;
  background: rgba(255, 255, 255, 0.04) !important;
  background-color: rgba(255, 255, 255, 0.04) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  box-shadow:
    0 4px 12px -4px rgba(0, 0, 0, 0.38),
    inset 0 1.25px 0 rgba(255, 255, 255, 0.42),
    inset 0 -1px 0 rgba(170, 225, 255, 0.12) !important;
}

/* Control Center State Clarity: OFF (dimmed clear glass) vs ON (illuminated tinted iOS 26 capsule + dot) */
#ui-controls #ui-controls-items button.rg-cc-off {
  background: rgba(255, 255, 255, 0.03) !important;
  background-color: rgba(255, 255, 255, 0.03) !important;
  border-color: rgba(255, 255, 255, 0.14) !important;
}

#ui-controls #ui-controls-items button.rg-cc-off svg {
  opacity: 0.48;
  filter: grayscale(0.35);
  transition: opacity 0.22s ease, filter 0.22s ease;
}

#ui-controls #ui-controls-items button.rg-cc-on {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(var(--rg-cc-accent, 56, 189, 248), 0.26) 100%
  ) !important;
  border-color: rgba(255, 255, 255, 0.68) !important;
  box-shadow:
    0 6px 18px -4px rgba(0, 0, 0, 0.45),
    0 0 18px -2px rgba(var(--rg-cc-accent, 56, 189, 248), 0.55),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.88),
    inset 0 -1.5px 1px rgba(var(--rg-cc-accent, 56, 189, 248), 0.42) !important;
}

#ui-controls #ui-controls-items button.rg-cc-on svg {
  opacity: 1;
  color: rgb(var(--rg-cc-icon, 255, 255, 255)) !important;
  filter: drop-shadow(0 0 6px rgba(var(--rg-cc-accent, 56, 189, 248), 0.72));
  transition: opacity 0.22s ease, filter 0.22s ease, color 0.22s ease;
}

#ui-controls #ui-controls-items button.rg-cc-on::before {
  content: "";
  position: absolute;
  bottom: 3px;
  left: 50%;
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  transform: translateX(-50%);
  background: rgb(var(--rg-cc-icon, 255, 255, 255));
  box-shadow: 0 0 6px rgba(var(--rg-cc-accent, 56, 189, 248), 0.95);
  pointer-events: none;
  z-index: 4;
}

#ui-controls.is-open,
#ui-controls.ui-controls-open {
  box-shadow:
    0 24px 52px -18px rgba(0, 0, 0, 0.62),
    0 10px 32px -12px rgba(var(--rg-shadow-tint), 0.36),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.82),
    inset 0 -1.5px 1px rgba(170, 225, 255, 0.36) !important;
}

#ui-controls #ui-controls-items {
  transition:
    max-width 0.46s var(--rg-spring),
    opacity 0.24s ease,
    transform 0.42s var(--rg-spring) !important;
}

#ui-controls:not(.is-open):not(.ui-controls-open) #ui-controls-items button {
  opacity: 0;
  transform: scale(0.42) translateY(4px);
}

#ui-controls.is-open #ui-controls-items button,
#ui-controls.ui-controls-open #ui-controls-items button {
  opacity: 1;
  transform: translate3d(var(--rg-dx, 0px), var(--rg-dy, 0px), 0) scale(1);
}

#ui-controls.is-open #ui-controls-items > :nth-child(1),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(1) { transition-delay: 20ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(2),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(2) { transition-delay: 45ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(3),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(3) { transition-delay: 70ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(4),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(4) { transition-delay: 95ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(5),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(5) { transition-delay: 120ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(6),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(6) { transition-delay: 145ms; }
#ui-controls.is-open #ui-controls-items > :nth-child(7),
#ui-controls.ui-controls-open #ui-controls-items > :nth-child(7) { transition-delay: 170ms; }

/* =========================================================================
   Draggable Liquid Glass Droplet Lens (iOS 26 Tab Bar / Segmented Controls)
   ========================================================================= */
.rg-seg-track {
  position: relative !important;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.rg-seg-track > :not(.rg-lens-blob) {
  position: relative;
  z-index: 2;
}

.rg-lens-blob {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  pointer-events: none;
  border-radius: 18px;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.04) 50%,
    rgba(130, 210, 255, 0.16) 100%
  );
  border: 1.5px solid rgba(255, 255, 255, 0.62);
  box-shadow:
    0 10px 26px -6px rgba(0, 0, 0, 0.45),
    0 4px 16px -4px rgba(var(--rg-shadow-tint), 0.35),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.90),
    inset 0 -1.5px 1px rgba(140, 215, 255, 0.36);
  transform-origin: center center;
  will-change: transform, width, height, opacity;
  transition: opacity 0.2s ease, box-shadow 0.22s ease;
}

.rg-lens-blob.rg-dragging {
  z-index: 4;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.30) 0%,
    rgba(255, 255, 255, 0.05) 46%,
    rgba(130, 215, 255, 0.24) 100%
  );
  border-color: rgba(255, 255, 255, 0.94);
  box-shadow:
    0 18px 40px -6px rgba(0, 0, 0, 0.58),
    0 6px 24px -2px rgba(var(--rg-shadow-tint), 0.52),
    inset 0 2px 2px rgba(255, 255, 255, 0.98),
    inset 0 -2px 2px rgba(140, 220, 255, 0.46);
}

/* =========================================================================
   Exact iOS 26 Liquid Glass Pill Toggle Switch (.rg-ios-switch)
   - Track: 60x28px, Apple SystemGreen (#34C759) when on
   - Thumb: Elongated 32x22px white pill at rest
   - Hold/Drag: Swells into clear magnifying Liquid Glass lens over track
   ========================================================================= */
.rg-has-switch {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 0.75rem !important;
  overflow: visible !important;
}

#btn-toggle-perf.rg-has-switch,
#btn-toggle-sound.rg-has-switch,
#btn-toggle-haptic.rg-has-switch {
  grid-column: span 2 / span 2 !important;
  width: 100% !important;
}

.rg-has-switch:has(.rg-ios-switch:is(.is-dragging, :active)) {
  transform: none !important;
}

.rg-ios-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 60px;
  height: 28px;
  border-radius: 9999px;
  padding: 3px;
  background: rgba(120, 120, 128, 0.38);
  border: 1px solid rgba(255, 255, 255, 0.20);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.36);
  cursor: pointer;
  touch-action: none;
  flex-shrink: 0;
  overflow: visible;
  transition: background-color 0.26s ease, border-color 0.26s ease;
}

.rg-ios-switch.is-on {
  background: rgba(52, 199, 89, 0.88);
  border-color: rgba(134, 239, 172, 0.68);
}

.rg-switch-thumb {
  width: 32px;
  height: 22px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow:
    0 3px 8px rgba(0, 0, 0, 0.36),
    inset 0 1.5px 1px rgba(255, 255, 255, 1);
  transform: translate3d(0, 0, 0);
  transition:
    transform 0.32s var(--rg-spring),
    background 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease;
  pointer-events: none;
}

.rg-ios-switch.is-on .rg-switch-thumb {
  transform: translate3d(22px, 0, 0);
}

/* On press/drag: swells beyond track into crystal-clear magnifying Liquid Glass lens */
.rg-ios-switch:is(.is-dragging, :active) .rg-switch-thumb {
  background: linear-gradient(
    155deg,
    rgba(255, 255, 255, 0.30) 0%,
    rgba(255, 255, 255, 0.04) 52%,
    rgba(135, 215, 255, 0.22) 100%
  );
  border: 1.5px solid rgba(255, 255, 255, 0.96);
  box-shadow:
    0 10px 24px rgba(0, 0, 0, 0.50),
    0 0 0 1px rgba(255, 150, 200, 0.24),
    inset 0 2px 2px rgba(255, 255, 255, 0.98),
    inset 0 -2px 2px rgba(115, 215, 255, 0.52);
  transition: background 0.12s ease, box-shadow 0.12s ease;
}

/* Apple Glass Inputs & Selects */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  input[type="text"],
  input[type="search"],
  select
) {
  background: rgba(255, 255, 255, 0.06) !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 2px 6px rgba(0, 0, 0, 0.22) !important;
  border-radius: 14px !important;
}

/* Exact iOS 26 / macOS Tahoe Liquid Glass Slider (thin track + clear capsule lens thumb) */
html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  height: 5px !important;
  border-radius: 9999px !important;
  background: rgba(255, 255, 255, 0.16) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.38), 0 1px 0 rgba(255, 255, 255, 0.16) !important;
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 28px;
  height: 18px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.92);
  border: 1.5px solid rgba(255, 255, 255, 1);
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.42),
    inset 0 1.5px 1px rgba(255, 255, 255, 1);
  cursor: pointer;
  transition:
    transform 0.24s var(--rg-spring),
    width 0.24s var(--rg-spring),
    height 0.24s var(--rg-spring),
    background 0.16s ease,
    box-shadow 0.16s ease;
}

html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) input[type="range"]:active::-webkit-slider-thumb {
  width: 38px;
  height: 24px;
  transform: scale(1.12);
  background: linear-gradient(
    155deg,
    rgba(255, 255, 255, 0.30) 0%,
    rgba(255, 255, 255, 0.04) 55%,
    rgba(130, 215, 255, 0.24) 100%
  );
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 10px 24px rgba(0, 0, 0, 0.52),
    inset 0 2px 2px rgba(255, 255, 255, 0.98),
    inset 0 -2px 2px rgba(120, 215, 255, 0.48);
}

html:not(.dark) :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  #header-section,
  #main-music-card,
  #mini-player-toggle,
  #kart-mini-toggle,
  #footer-bubble,
  #footer-expandable-menu,
  #back-to-top,
  #cp-trigger,
  #ui-controls,
  .glass-card,
  .glow-card,
  .glass-stage,
  .glass-panel
) {
  background: rgba(255, 255, 255, 0.045) !important;
  background-color: rgba(255, 255, 255, 0.045) !important;
  border: 1px solid rgba(255, 255, 255, 0.56) !important;
  --rg-rim-alpha: 0.92;
  --rg-dark-edge: 0.06;
  --rg-shadow-alpha: 0.14;
}

html:not(.dark) #ui-controls-items button {
  background: rgba(255, 255, 255, 0.38) !important;
  color: #0f172a !important;
  border-color: rgba(15, 23, 42, 0.12) !important;
}

/* Reduced Transparency mode */
html.gp-reduced-transparency :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  #header-section,
  #main-music-card,
  #mini-player-toggle,
  #kart-mini-toggle,
  #footer-bubble,
  #footer-expandable-menu,
  #back-to-top,
  #cp-trigger,
  #ui-controls,
  .glass-card,
  .glow-card,
  .glass-stage,
  .glass-panel
) {
  background: rgba(15, 23, 42, 0.78) !important;
  background-color: rgba(15, 23, 42, 0.78) !important;
}

html.gp-reduced-transparency:not(.dark) :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode) :is(
  #header-section,
  #main-music-card,
  #mini-player-toggle,
  #kart-mini-toggle,
  #footer-bubble,
  #footer-expandable-menu,
  #back-to-top,
  #cp-trigger,
  #ui-controls,
  .glass-card,
  .glow-card,
  .glass-stage,
  .glass-panel
) {
  background: rgba(248, 250, 252, 0.84) !important;
  background-color: rgba(248, 250, 252, 0.84) !important;
}

@supports (mask-composite: exclude) or (-webkit-mask-composite: xor) {
  html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end):not(.gp-android-lowend) :is(
    #header-section,
    #main-music-card,
    #mini-player-toggle,
    #footer-bubble,
    #footer-expandable-menu,
    #ui-controls,
    .glass-card,
    .glow-card,
    .glass-panel
  )::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1.5px;
    pointer-events: none;
    z-index: 25;
    background: linear-gradient(
      var(--rg-angle, 135deg),
      rgba(255, 255, 255, 0.90) 0%,
      rgba(255, 140, 185, var(--rg-dispersion)) 16%,
      rgba(255, 255, 255, 0.08) 46%,
      rgba(105, 225, 255, var(--rg-dispersion)) 80%,
      rgba(255, 255, 255, 0.55) 100%
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
  }

  html :is(body.liquid-glass-active, html.gp-glass body, body):not(.standby-mode):not(.low-end):not(.gp-android-lowend) :is(
    #header-section,
    #main-music-card,
    .glass-card,
    .glow-card,
    .glass-panel
  )::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: 2;
    opacity: var(--rg-glow, 0);
    background: radial-gradient(
      280px circle at var(--rg-gx, 50%) var(--rg-gy, 50%),
      rgba(255, 255, 255, 0.14) 0%,
      rgba(var(--rg-shadow-tint), 0.10) 36%,
      transparent 72%
    );
    mix-blend-mode: screen;
    transition: opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

:is(html.gp-android-lowend, body.low-end) {
  --rg-dispersion: 0.10;
  --rg-shadow-alpha: 0.10;
}

@media (prefers-reduced-motion: reduce) {
  html *::after, .rg-lens-blob {
    display: none !important;
  }
}
"#;

struct State {
    cur_x: f32,
    cur_y: f32,
    vel_x: f32,
    vel_y: f32,
    rim_alpha: f32,
    shadow_alpha: f32,
    angle_deg: f32,
    // Sliding Liquid Glass droplet spring (x, y, w, h)
    bx: f32,
    by: f32,
    bw: f32,
    bh: f32,
    bvx: f32,
    bvy: f32,
    bvw: f32,
    bvh: f32,
    bstretch: f32,
    // Touch/Hold/Drag Gel-Push micro-displacement spring (px)
    nx: f32,
    ny: f32,
    nvx: f32,
    nvy: f32,
}

struct SyncState(UnsafeCell<State>);
unsafe impl Sync for SyncState {}

static STATE: SyncState = SyncState(UnsafeCell::new(State {
    cur_x: 50.0,
    cur_y: 50.0,
    vel_x: 0.0,
    vel_y: 0.0,
    rim_alpha: 0.68,
    shadow_alpha: 0.26,
    angle_deg: 135.0,
    bx: 0.0,
    by: 0.0,
    bw: 0.0,
    bh: 0.0,
    bvx: 0.0,
    bvy: 0.0,
    bvw: 0.0,
    bvh: 0.0,
    bstretch: 1.0,
    nx: 0.0,
    ny: 0.0,
    nvx: 0.0,
    nvy: 0.0,
}));

#[inline(always)]
fn clamp_f32(v: f32, lo: f32, hi: f32) -> f32 {
    if v < lo { lo } else if v > hi { hi } else { v }
}

#[inline(always)]
fn abs_f32(v: f32) -> f32 {
    if v < 0.0 { -v } else { v }
}

#[inline(always)]
fn atan2_deg(y: f32, x: f32) -> f32 {
    let ax = abs_f32(x);
    let ay = abs_f32(y);
    let mn = if ax < ay { ax } else { ay };
    let mx = if ax > ay { ax } else { ay };
    if mx < 1e-5 { return 135.0; }
    let a = mn / mx;
    let s = a * a;
    let mut r = ((-0.0464964749 * s + 0.15931422) * s - 0.327622764) * s * a + a;
    if ay > ax { r = 1.5707963 - r; }
    if x < 0.0 { r = 3.1415927 - r; }
    if y < 0.0 { r = -r; }
    r * 57.29578
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_css_ptr() -> *const u8 {
    APPLE_GLASS_CSS.as_ptr()
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_css_len() -> usize {
    APPLE_GLASS_CSS.len()
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_spring_reset(x: f32, y: f32) {
    unsafe {
        let s = &mut *STATE.0.get();
        s.cur_x = clamp_f32(x, 0.0, 100.0);
        s.cur_y = clamp_f32(y, 0.0, 100.0);
        s.vel_x = 0.0;
        s.vel_y = 0.0;
        s.angle_deg = atan2_deg(s.cur_y - 50.0, s.cur_x - 50.0) + 180.0;
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_spring_step(target_x: f32, target_y: f32, stiffness: f32, damping: f32, dt: f32) -> i32 {
    let dt_c = clamp_f32(dt, 0.001, 0.05);
    let tx = clamp_f32(target_x, 0.0, 100.0);
    let ty = clamp_f32(target_y, 0.0, 100.0);
    unsafe {
        let s = &mut *STATE.0.get();
        let ax = (tx - s.cur_x) * stiffness - s.vel_x * damping;
        let ay = (ty - s.cur_y) * stiffness - s.vel_y * damping;
        s.vel_x += ax * dt_c;
        s.vel_y += ay * dt_c;
        s.cur_x = clamp_f32(s.cur_x + s.vel_x * dt_c, 0.0, 100.0);
        s.cur_y = clamp_f32(s.cur_y + s.vel_y * dt_c, 0.0, 100.0);
        s.angle_deg = atan2_deg(s.cur_y - 50.0, s.cur_x - 50.0) + 180.0;

        if abs_f32(tx - s.cur_x) > 0.12 || abs_f32(ty - s.cur_y) > 0.12 || abs_f32(s.vel_x) > 0.18 || abs_f32(s.vel_y) > 0.18 {
            1
        } else {
            s.cur_x = tx;
            s.cur_y = ty;
            s.vel_x = 0.0;
            s.vel_y = 0.0;
            0
        }
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_reset(x: f32, y: f32, w: f32, h: f32) {
    unsafe {
        let s = &mut *STATE.0.get();
        s.bx = x;
        s.by = y;
        s.bw = w;
        s.bh = h;
        s.bvx = 0.0;
        s.bvy = 0.0;
        s.bvw = 0.0;
        s.bvh = 0.0;
        s.bstretch = 1.0;
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_step(tx: f32, ty: f32, tw: f32, th: f32, dt: f32) -> i32 {
    let dt_c = clamp_f32(dt, 0.001, 0.05);
    let k = 320.0;
    let d = 26.0;
    unsafe {
        let s = &mut *STATE.0.get();
        let ax = (tx - s.bx) * k - s.bvx * d;
        let ay = (ty - s.by) * k - s.bvy * d;
        let aw = (tw - s.bw) * k - s.bvw * d;
        let ah = (th - s.bh) * k - s.bvh * d;
        s.bvx += ax * dt_c;
        s.bvy += ay * dt_c;
        s.bvw += aw * dt_c;
        s.bvh += ah * dt_c;
        s.bx += s.bvx * dt_c;
        s.by += s.bvy * dt_c;
        s.bw += s.bvw * dt_c;
        s.bh += s.bvh * dt_c;

        let speed = abs_f32(s.bvx) + abs_f32(s.bvy);
        s.bstretch = clamp_f32(1.0 + speed * 0.00018, 1.0, 1.14);

        if abs_f32(tx - s.bx) > 0.3 || abs_f32(ty - s.by) > 0.3 || abs_f32(tw - s.bw) > 0.3 || speed > 1.0 {
            1
        } else {
            s.bx = tx;
            s.by = ty;
            s.bw = tw;
            s.bh = th;
            s.bvx = 0.0;
            s.bvy = 0.0;
            s.bvw = 0.0;
            s.bvh = 0.0;
            s.bstretch = 1.0;
            0
        }
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_get_x() -> f32 { unsafe { (*STATE.0.get()).bx } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_get_y() -> f32 { unsafe { (*STATE.0.get()).by } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_get_w() -> f32 { unsafe { (*STATE.0.get()).bw } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_get_h() -> f32 { unsafe { (*STATE.0.get()).bh } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_blob_get_stretch() -> f32 { unsafe { (*STATE.0.get()).bstretch } }

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_x() -> f32 { unsafe { (*STATE.0.get()).cur_x } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_get_y() -> f32 { unsafe { (*STATE.0.get()).cur_y } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_get_angle() -> f32 { unsafe { (*STATE.0.get()).angle_deg } }

#[unsafe(no_mangle)]
pub extern "C" fn rg_compute_optics(r: f32, g: f32, b: f32, is_dark: i32) {
    let rn = clamp_f32(r / 255.0, 0.0, 1.0);
    let gn = clamp_f32(g / 255.0, 0.0, 1.0);
    let bn = clamp_f32(b / 255.0, 0.0, 1.0);
    let luma = 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;

    unsafe {
        let s = &mut *STATE.0.get();
        if is_dark != 0 {
            s.rim_alpha = clamp_f32(0.56 + (1.0 - luma) * 0.20, 0.52, 0.78);
            s.shadow_alpha = clamp_f32(0.20 + luma * 0.14, 0.18, 0.34);
        } else {
            s.rim_alpha = clamp_f32(0.80 + luma * 0.16, 0.74, 0.96);
            s.shadow_alpha = clamp_f32(0.10 + luma * 0.10, 0.08, 0.22);
        }
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_rim_alpha() -> f32 { unsafe { (*STATE.0.get()).rim_alpha } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_get_shadow_alpha() -> f32 { unsafe { (*STATE.0.get()).shadow_alpha } }

#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_reset(x: f32, y: f32) {
    unsafe {
        let s = &mut *STATE.0.get();
        s.nx = clamp_f32(x, -12.0, 12.0);
        s.ny = clamp_f32(y, -12.0, 12.0);
        s.nvx = 0.0;
        s.nvy = 0.0;
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_step(tx: f32, ty: f32, dt: f32) -> i32 {
    let dt_c = clamp_f32(dt, 0.001, 0.05);
    let txc = clamp_f32(tx, -10.0, 10.0);
    let tyc = clamp_f32(ty, -10.0, 10.0);
    let k = 420.0;
    let d = 24.0;
    unsafe {
        let s = &mut *STATE.0.get();
        let ax = (txc - s.nx) * k - s.nvx * d;
        let ay = (tyc - s.ny) * k - s.nvy * d;
        s.nvx += ax * dt_c;
        s.nvy += ay * dt_c;
        s.nx = clamp_f32(s.nx + s.nvx * dt_c, -12.0, 12.0);
        s.ny = clamp_f32(s.ny + s.nvy * dt_c, -12.0, 12.0);
        if abs_f32(txc - s.nx) > 0.06 || abs_f32(tyc - s.ny) > 0.06 || abs_f32(s.nvx) > 0.2 || abs_f32(s.nvy) > 0.2 {
            1
        } else {
            s.nx = txc;
            s.ny = tyc;
            s.nvx = 0.0;
            s.nvy = 0.0;
            0
        }
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_get_x() -> f32 { unsafe { (*STATE.0.get()).nx } }
#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_get_y() -> f32 { unsafe { (*STATE.0.get()).ny } }

#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_get_sx() -> f32 {
    unsafe {
        let s = &*STATE.0.get();
        clamp_f32(1.045 + abs_f32(s.nx) * 0.008 - abs_f32(s.ny) * 0.004, 0.98, 1.12)
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_nudge_get_sy() -> f32 {
    unsafe {
        let s = &*STATE.0.get();
        clamp_f32(1.045 + abs_f32(s.ny) * 0.008 - abs_f32(s.nx) * 0.004, 0.98, 1.12)
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_switch_rubber(pos: f32, max_pos: f32) -> f32 {
    if pos < 0.0 {
        let over = -pos;
        -(over * 6.0) / (over + 18.0)
    } else if pos > max_pos {
        let over = pos - max_pos;
        max_pos + (over * 6.0) / (over + 18.0)
    } else {
        pos
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_lyric_word_progress(elapsed_ms: f32, duration_ms: f32) -> f32 {
    if duration_ms <= 0.0 {
        return 1.0;
    }
    clamp_f32(elapsed_ms / duration_ms, 0.0, 1.0)
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_lyric_char_state(word_progress: f32, start_ratio: f32, end_ratio: f32) -> i32 {
    if word_progress <= 0.0 {
        0
    } else if word_progress >= end_ratio {
        2
    } else if word_progress >= start_ratio {
        1
    } else {
        0
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_lyric_hold_scale(duration_ms: f32) -> f32 {
    let t = clamp_f32((duration_ms - 180.0) / 720.0, 0.0, 1.0);
    let eased = t * t * (3.0 - 2.0 * t);
    1.04 + eased * 0.12
}

struct BootCell(UnsafeCell<[u8; 96]>);
unsafe impl Sync for BootCell {}
static BOOT_BUF: BootCell = BootCell(UnsafeCell::new([0; 96]));
struct LenCell(UnsafeCell<usize>);
unsafe impl Sync for LenCell {}
static BOOT_LEN_CELL: LenCell = LenCell(UnsafeCell::new(0));

#[unsafe(no_mangle)]
pub extern "C" fn rg_build_boot_status(is_dark: i32, ver_major: i32, ver_minor: i32, ver_patch: i32) -> usize {
    fn push_bytes(buf: &mut [u8; 96], pos: &mut usize, src: &[u8]) {
        for &b in src {
            if *pos < buf.len() {
                buf[*pos] = b;
                *pos += 1;
            }
        }
    }
    fn push_num(buf: &mut [u8; 96], pos: &mut usize, mut n: i32) {
        if n <= 0 {
            push_bytes(buf, pos, b"0");
            return;
        }
        let mut tmp = [0u8; 12];
        let mut i = 0usize;
        while n > 0 && i < tmp.len() {
            tmp[i] = b'0' + (n % 10) as u8;
            n /= 10;
            i += 1;
        }
        while i > 0 {
            i -= 1;
            push_bytes(buf, pos, &[tmp[i]]);
        }
    }
    unsafe {
        let buf = &mut *BOOT_BUF.0.get();
        let mut pos = 0usize;
        push_bytes(buf, &mut pos, if is_dark != 0 { b"WASM Ready \xC2\xB7 v" } else { b"WASM Light \xC2\xB7 v" });
        push_num(buf, &mut pos, ver_major);
        push_bytes(buf, &mut pos, b".");
        push_num(buf, &mut pos, ver_minor);
        push_bytes(buf, &mut pos, b".");
        push_num(buf, &mut pos, ver_patch);
        *BOOT_LEN_CELL.0.get() = pos;
        buf.as_ptr() as usize
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_boot_status_len() -> usize {
    unsafe { *BOOT_LEN_CELL.0.get() }
}
