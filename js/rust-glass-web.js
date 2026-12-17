/* ==========================================================================
   Rust-Glass Web Engine (Real Rust WebAssembly + Spring Physics Controller)
   Loads compiled Rust WASM (js/rust-glass-engine.wasm) built from
   rust-glass-wasm/src/lib.rs (ported from rust-glass 0.4.0).
   - 0% idle CPU (rAF only runs while spring is settling)
   - Syncs --rg-shadow-tint, --rg-rim-alpha, --rg-shadow-alpha via Rust WASM
   ========================================================================== */
(function initRustGlassWebEngine() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__GP_RUST_GLASS_INIT__) return;
  window.__GP_RUST_GLASS_INIT__ = true;

  var wasm = null;
  var SELECTOR = '#header-section, #main-music-card, .glass-card, .glow-card, .glass-panel';

  function loadWasm() {
    var wasmUrl = 'js/rust-glass-engine.wasm?v=24.245.135';
    if (typeof WebAssembly !== 'object') return;
    var setup = function (res) {
      wasm = res && res.instance && res.instance.exports ? res.instance.exports : null;
      if (wasm) {
        window.__GP_RUST_GLASS_WASM__ = true;
        syncShadowTint();
      }
    };
    if (typeof WebAssembly.instantiateStreaming === 'function') {
      WebAssembly.instantiateStreaming(fetch(wasmUrl), {}).then(setup).catch(function () {
        fetch(wasmUrl).then(function (r) { return r.arrayBuffer(); })
          .then(function (buf) { return WebAssembly.instantiate(buf, {}); })
          .then(setup).catch(function () {});
      });
    } else {
      fetch(wasmUrl).then(function (r) { return r.arrayBuffer(); })
        .then(function (buf) { return WebAssembly.instantiate(buf, {}); })
        .then(setup).catch(function () {});
    }
  }

  function parseHexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return null;
    var clean = hex.trim().replace(/^#/, '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  var lastTint = '';
  function syncShadowTint() {
    try {
      var rgb = parseHexToRgb(window.currentVibrantColor);
      if (!rgb) return;
      var tuple = rgb[0] + ', ' + rgb[1] + ', ' + rgb[2];
      var isDark = document.documentElement.classList.contains('dark') ? 1 : 0;
      if (tuple !== lastTint) {
        lastTint = tuple;
        document.documentElement.style.setProperty('--rg-shadow-tint', tuple);
      }
      if (wasm && wasm.rg_compute_optics) {
        wasm.rg_compute_optics(rgb[0], rgb[1], rgb[2], isDark);
        document.documentElement.style.setProperty('--rg-rim-alpha', wasm.rg_get_rim_alpha().toFixed(3));
        document.documentElement.style.setProperty('--rg-shadow-alpha', wasm.rg_get_shadow_alpha().toFixed(3));
      }
    } catch (_) {}
  }

  window.syncRustGlassTint = syncShadowTint;
  loadWasm();
  syncShadowTint();
  setInterval(function () {
    if (!document.hidden) syncShadowTint();
  }, 2500);

  var reducedMotion = false;
  try {
    reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (_) {}
  if (reducedMotion || document.documentElement.classList.contains('gp-android-lowend')) return;

  var activeEl = null;
  var curX = 50, curY = 50, targetX = 50, targetY = 50;
  var velX = 0, velY = 0;
  var rafId = 0;
  var lastTime = 0;

  function stepSpring(now) {
    if (!activeEl) { rafId = 0; return; }
    var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    var moving = false;
    if (wasm && wasm.rg_spring_step) {
      moving = wasm.rg_spring_step(targetX, targetY, 260, 26, dt) === 1;
      curX = wasm.rg_get_x();
      curY = wasm.rg_get_y();
    } else {
      var ax = (targetX - curX) * 260 - velX * 26;
      var ay = (targetY - curY) * 260 - velY * 26;
      velX += ax * dt;
      velY += ay * dt;
      curX += velX * dt;
      curY += velY * dt;
      moving = Math.abs(targetX - curX) > 0.12 || Math.abs(targetY - curY) > 0.12 || Math.abs(velX) > 0.18 || Math.abs(velY) > 0.18;
    }

    activeEl.style.setProperty('--rg-gx', curX.toFixed(2) + '%');
    activeEl.style.setProperty('--rg-gy', curY.toFixed(2) + '%');

    if (moving) {
      rafId = requestAnimationFrame(stepSpring);
    } else {
      activeEl.style.setProperty('--rg-gx', targetX.toFixed(2) + '%');
      activeEl.style.setProperty('--rg-gy', targetY.toFixed(2) + '%');
      rafId = 0;
    }
  }

  function updateTarget(el, clientX, clientY) {
    var rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    targetY = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(stepSpring);
    }
  }

  document.addEventListener('pointermove', function (e) {
    if (document.body.classList.contains('low-end') || document.body.classList.contains('standby-mode')) return;
    var el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
    if (el !== activeEl) {
      if (activeEl) activeEl.style.setProperty('--rg-glow', '0');
      activeEl = el;
      if (activeEl) {
        var rect = activeEl.getBoundingClientRect();
        if (rect.width && rect.height) {
          curX = targetX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
          curY = targetY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
          velX = 0;
          velY = 0;
          if (wasm && wasm.rg_spring_reset) wasm.rg_spring_reset(curX, curY);
          activeEl.style.setProperty('--rg-gx', curX.toFixed(2) + '%');
          activeEl.style.setProperty('--rg-gy', curY.toFixed(2) + '%');
        }
        activeEl.style.setProperty('--rg-glow', '1');
      }
    }
    if (activeEl) updateTarget(activeEl, e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('pointerdown', function (e) {
    if (document.body.classList.contains('low-end') || document.body.classList.contains('standby-mode')) return;
    var el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
    if (el) {
      activeEl = el;
      el.style.setProperty('--rg-glow', '1');
      updateTarget(el, e.clientX, e.clientY);
    }
  }, { passive: true });

  document.addEventListener('pointerleave', function () {
    if (activeEl) {
      activeEl.style.setProperty('--rg-glow', '0');
      activeEl = null;
    }
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { passive: true });
})();
