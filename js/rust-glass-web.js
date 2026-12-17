/* ==========================================================================
   Rust-Glass Web Engine (JS Spring & Dynamic Tint Controller)
   Ported from rust-glass 0.4.0 (animation.rs spring physics + glass.wgsl tint)
   - 0% CPU when idle (only runs rAF while pointer is actively moving/settling)
   - Syncs --rg-shadow-tint to window.currentVibrantColor / Ambilight
   ========================================================================== */
(function initRustGlassWebEngine() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__GP_RUST_GLASS_INIT__) return;
  window.__GP_RUST_GLASS_INIT__ = true;

  var SELECTOR = [
    '#main-music-card',
    '#mini-player-toggle',
    '#footer-bubble',
    '#footer-expandable-menu',
    '.glass-card',
    '.glow-card',
    '.glass-panel'
  ].join(',');

  function parseHexToRgbTuple(hex) {
    if (!hex || typeof hex !== 'string') return null;
    var clean = hex.trim().replace(/^#/, '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    return r + ', ' + g + ', ' + b;
  }

  var lastTint = '';
  function syncShadowTint() {
    try {
      var tuple = parseHexToRgbTuple(window.currentVibrantColor);
      if (tuple && tuple !== lastTint) {
        lastTint = tuple;
        document.documentElement.style.setProperty('--rg-shadow-tint', tuple);
      }
    } catch (_) {}
  }

  // Expose hook for music-card color updates & poll lightly only when visible
  window.syncRustGlassTint = syncShadowTint;
  syncShadowTint();
  setInterval(function () {
    if (!document.hidden) syncShadowTint();
  }, 2500);

  // Skip pointer-glow spring on reduced-motion or low-end devices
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

    // Critically-damped spring (matches rust-glass animation.rs feel)
    var stiffness = 260;
    var damping = 26;
    var ax = (targetX - curX) * stiffness - velX * damping;
    var ay = (targetY - curY) * stiffness - velY * damping;
    velX += ax * dt;
    velY += ay * dt;
    curX += velX * dt;
    curY += velY * dt;

    activeEl.style.setProperty('--rg-gx', curX.toFixed(2) + '%');
    activeEl.style.setProperty('--rg-gy', curY.toFixed(2) + '%');

    if (Math.abs(targetX - curX) > 0.15 || Math.abs(targetY - curY) > 0.15 || Math.abs(velX) > 0.2 || Math.abs(velY) > 0.2) {
      rafId = requestAnimationFrame(stepSpring);
    } else {
      curX = targetX;
      curY = targetY;
      activeEl.style.setProperty('--rg-gx', curX.toFixed(2) + '%');
      activeEl.style.setProperty('--rg-gy', curY.toFixed(2) + '%');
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
