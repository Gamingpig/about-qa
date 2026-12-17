//! Rust-Glass WebAssembly Optical & Spring Physics Engine
//! Ported from rust-glass 0.4.0 (animation.rs, material.rs, gpu/glass.wgsl).
//! Compiled to wasm32-unknown-unknown with zero external dependencies.

use core::cell::UnsafeCell;

struct State {
    cur_x: f32,
    cur_y: f32,
    vel_x: f32,
    vel_y: f32,
    rim_alpha: f32,
    shadow_alpha: f32,
    disp_r: f32,
    disp_b: f32,
}

struct SyncState(UnsafeCell<State>);
unsafe impl Sync for SyncState {}

static STATE: SyncState = SyncState(UnsafeCell::new(State {
    cur_x: 50.0,
    cur_y: 50.0,
    vel_x: 0.0,
    vel_y: 0.0,
    rim_alpha: 0.42,
    shadow_alpha: 0.22,
    disp_r: 1.18,
    disp_b: 0.82,
}));

#[inline(always)]
fn clamp_f32(v: f32, lo: f32, hi: f32) -> f32 {
    if v < lo { lo } else if v > hi { hi } else { v }
}

/// Critically damped / underdamped spring step (from rust-glass animation.rs)
#[unsafe(no_mangle)]
pub extern "C" fn rg_spring_reset(x: f32, y: f32) {
    unsafe {
        let s = &mut *STATE.0.get();
        s.cur_x = clamp_f32(x, 0.0, 100.0);
        s.cur_y = clamp_f32(y, 0.0, 100.0);
        s.vel_x = 0.0;
        s.vel_y = 0.0;
    }
}

/// Steps 2D pointer-glow spring and returns packed settling flag (1 = still moving, 0 = settled)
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

/// Computes Apple-style adaptive rim & tinted shadow opacity from cover RGB (0..255)
/// Mirrors luminance adaptation & shadow_tint from rust-glass glass.wgsl
#[unsafe(no_mangle)]
pub extern "C" fn rg_compute_optics(r: f32, g: f32, b: f32, is_dark: i32) {
    let rn = clamp_f32(r / 255.0, 0.0, 1.0);
    let gn = clamp_f32(g / 255.0, 0.0, 1.0);
    let bn = clamp_f32(b / 255.0, 0.0, 1.0);
    let luma = 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;

    unsafe {
        let s = &mut *STATE.0.get();
        if is_dark != 0 {
            s.rim_alpha = clamp_f32(0.32 + (1.0 - luma) * 0.18, 0.28, 0.52);
            s.shadow_alpha = clamp_f32(0.16 + luma * 0.14, 0.14, 0.30);
        } else {
            s.rim_alpha = clamp_f32(0.58 + luma * 0.20, 0.52, 0.78);
            s.shadow_alpha = clamp_f32(0.10 + luma * 0.10, 0.08, 0.22);
        }
        // Chromatic bevel dispersion factor (Red bends further than Blue)
        s.disp_r = 1.0 + 0.18 * (0.6 + luma * 0.4);
        s.disp_b = 1.0 - 0.18 * (0.6 + luma * 0.4);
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
