/* Thin WebAssembly loader/bridge for js/rust-glass-engine.wasm (all Liquid Glass CSS & physics run in Rust) */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__GP_RUST_GLASS_INIT__) return;
  window.__GP_RUST_GLASS_INIT__ = true;

  var REDUCED_KEY = 'gp_reduced_transparency';
  function applyReducedTransparencyState(enabled) {
    document.documentElement.classList.toggle('gp-reduced-transparency', !!enabled);
    var btn = document.getElementById('btn-toggle-reduced-transparency');
    var lbl = document.getElementById('btn-reduced-transparency-label');
    if (lbl) lbl.textContent = enabled ? 'Transparenz verringern: Ein' : 'Transparenz verringern: Aus';
    if (btn) {
      btn.classList.toggle('border-cyan-400/60', !!enabled);
      btn.classList.toggle('bg-cyan-500/20', !!enabled);
      btn.classList.toggle('text-cyan-200', !!enabled);
    }
  }

  try {
    applyReducedTransparencyState(localStorage.getItem(REDUCED_KEY) === '1');
  } catch (_) {}

  window.toggleReducedTransparency = function () {
    var next = !document.documentElement.classList.contains('gp-reduced-transparency');
    try { localStorage.setItem(REDUCED_KEY, next ? '1' : '0'); } catch (_) {}
    applyReducedTransparencyState(next);
    if (typeof window.showSystemToast === 'function') {
      window.showSystemToast(next ? '🪟 Transparenz verringert (besserer Kontrast)' : '💎 Maximale Apple-Transparenz aktiv');
    }
  };

  if (typeof WebAssembly !== 'object') return;

  var wasm = null;
  var SELECTOR = '#header-section, #main-music-card, .glass-card, .glow-card, .glass-panel';
  var activeEl = null, rafId = 0, lastTime = 0, targetX = 50, targetY = 50;

  function injectRustCss(e) {
    var ptr = e.rg_get_css_ptr();
    var len = e.rg_get_css_len();
    var bytes = new Uint8Array(e.memory.buffer, ptr, len);
    var css = new TextDecoder('utf-8').decode(bytes);
    var style = document.getElementById('rust-glass-wasm-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'rust-glass-wasm-style';
      document.head.appendChild(style);
    }
    style.textContent = css;
  }

  function syncOptics() {
    if (!wasm) return;
    var hex = window.currentVibrantColor;
    var r = 99, g = 102, b = 241;
    if (typeof hex === 'string') {
      var c = hex.trim().replace(/^#/, '');
      if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
      if (/^[0-9a-fA-F]{6}$/.test(c)) {
        r = parseInt(c.slice(0, 2), 16);
        g = parseInt(c.slice(2, 4), 16);
        b = parseInt(c.slice(4, 6), 16);
      }
    }
    var isDark = document.documentElement.classList.contains('dark') ? 1 : 0;
    wasm.rg_compute_optics(r, g, b, isDark);
    document.documentElement.style.setProperty('--rg-shadow-tint', r + ', ' + g + ', ' + b);
    document.documentElement.style.setProperty('--rg-rim-alpha', wasm.rg_get_rim_alpha().toFixed(3));
    document.documentElement.style.setProperty('--rg-shadow-alpha', wasm.rg_get_shadow_alpha().toFixed(3));
  }

  function step(now) {
    if (!activeEl || !wasm) { rafId = 0; return; }
    var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;
    var moving = wasm.rg_spring_step(targetX, targetY, 260, 26, dt) === 1;
    activeEl.style.setProperty('--rg-gx', wasm.rg_get_x().toFixed(2) + '%');
    activeEl.style.setProperty('--rg-gy', wasm.rg_get_y().toFixed(2) + '%');
    activeEl.style.setProperty('--rg-angle', wasm.rg_get_angle().toFixed(1) + 'deg');
    rafId = moving ? requestAnimationFrame(step) : 0;
  }

  var url = 'js/rust-glass-engine.wasm?v=24.245.142';
  (typeof WebAssembly.instantiateStreaming === 'function'
    ? WebAssembly.instantiateStreaming(fetch(url), {})
    : fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return WebAssembly.instantiate(b, {}); })
  ).then(function (res) {
    wasm = res.instance.exports;
    window.__GP_RUST_GLASS_WASM__ = true;
    window.syncRustGlassTint = syncOptics;
    injectRustCss(wasm);
    syncOptics();
    setInterval(function () { if (!document.hidden) syncOptics(); }, 2500);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('pointermove', function (e) {
      if (!wasm || document.body.classList.contains('low-end') || document.body.classList.contains('standby-mode')) return;
      var el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
      if (el !== activeEl) {
        if (activeEl) activeEl.style.setProperty('--rg-glow', '0');
        activeEl = el;
        if (activeEl) {
          var rect = activeEl.getBoundingClientRect();
          if (rect.width && rect.height) {
            targetX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
            targetY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
            wasm.rg_spring_reset(targetX, targetY);
            activeEl.style.setProperty('--rg-gx', targetX.toFixed(2) + '%');
            activeEl.style.setProperty('--rg-gy', targetY.toFixed(2) + '%');
          }
          activeEl.style.setProperty('--rg-glow', '1');
        }
      }
      if (activeEl) {
        var r2 = activeEl.getBoundingClientRect();
        if (r2.width && r2.height) {
          targetX = Math.max(0, Math.min(100, ((e.clientX - r2.left) / r2.width) * 100));
          targetY = Math.max(0, Math.min(100, ((e.clientY - r2.top) / r2.height) * 100));
          if (!rafId) { lastTime = 0; rafId = requestAnimationFrame(step); }
        }
      }
    }, { passive: true });
    document.addEventListener('pointerleave', function () {
      if (activeEl) { activeEl.style.setProperty('--rg-glow', '0'); activeEl = null; }
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, { passive: true });
  }).catch(function () {});
})();
