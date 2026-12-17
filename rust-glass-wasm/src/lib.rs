//! Rust-Glass WebAssembly Optical, Style & Spring Physics Engine
//! - Zero live backdrop-filter (eliminates per-frame GPU backdrop re-rendering)
//! - Single-pass cached GPU paint (`contain: layout style`)
//! - Ultra-transparent crystal-clear Apple Clear Liquid Glass by default (0.012 dark / 0.045 light, 0px blur)
//! - Built-in `html.gp-reduced-transparency` mode for users who want lower transparency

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
}

/* Ultra-transparent Apple Clear Liquid Glass: zero backdrop-filter by default (mobile/low-end safe) */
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

/* ~20% lightweight blur (4px) ONLY on capable desktop GPUs; 0% cost on mobile/low-end */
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

/* Reduced Transparency mode (user toggle in Settings) - still 0 backdrop-filter */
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

/* Apple Curved Bevel + Chromatic Edge Dispersion (center 100% clear) */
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

  /* Dynamic Apple Caustic Highlight following pointer spring */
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
  html *::after {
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
}));

#[inline(always)]
fn clamp_f32(v: f32, lo: f32, hi: f32) -> f32 {
    if v < lo { lo } else if v > hi { hi } else { v }
}

#[inline(always)]
fn atan2_deg(y: f32, x: f32) -> f32 {
    let ax = if x < 0.0 { -x } else { x };
    let ay = if y < 0.0 { -y } else { y };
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

        let dx = if tx > s.cur_x { tx - s.cur_x } else { s.cur_x - tx };
        let dy = if ty > s.cur_y { ty - s.cur_y } else { s.cur_y - ty };
        let vx = if s.vel_x < 0.0 { -s.vel_x } else { s.vel_x };
        let vy = if s.vel_y < 0.0 { -s.vel_y } else { s.vel_y };
        if dx > 0.12 || dy > 0.12 || vx > 0.18 || vy > 0.18 {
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
pub extern "C" fn rg_get_x() -> f32 {
    unsafe { (*STATE.0.get()).cur_x }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_y() -> f32 {
    unsafe { (*STATE.0.get()).cur_y }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_angle() -> f32 {
    unsafe { (*STATE.0.get()).angle_deg }
}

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
pub extern "C" fn rg_get_rim_alpha() -> f32 {
    unsafe { (*STATE.0.get()).rim_alpha }
}

#[unsafe(no_mangle)]
pub extern "C" fn rg_get_shadow_alpha() -> f32 {
    unsafe { (*STATE.0.get()).shadow_alpha }
}
