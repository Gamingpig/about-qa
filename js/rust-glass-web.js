/* Thin WebAssembly loader/bridge for js/rust-glass-engine.wasm (all Liquid Glass CSS & physics run in Rust) */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__GP_RUST_GLASS_INIT__) return;
  window.__GP_RUST_GLASS_INIT__ = true;

  var REDUCED_KEY = 'gp_reduced_transparency';
  function syncSwitchVisual(btn, isOn) {
    var sw = btn && btn.querySelector ? btn.querySelector('.rg-ios-switch') : null;
    if (sw) sw.classList.toggle('is-on', !!isOn);
  }

  function applyReducedTransparencyState(enabled) {
    document.documentElement.classList.toggle('gp-reduced-transparency', !!enabled);
    var btn = document.getElementById('btn-toggle-reduced-transparency');
    var lbl = document.getElementById('btn-reduced-transparency-label');
    if (lbl) lbl.textContent = enabled ? 'Transparenz verringern: Ein' : 'Transparenz verringern: Aus';
    if (btn) {
      btn.classList.toggle('border-cyan-400/60', !!enabled);
      btn.classList.toggle('bg-cyan-500/20', !!enabled);
      btn.classList.toggle('text-cyan-200', !!enabled);
      syncSwitchVisual(btn, enabled);
    }
  }

  function isFlatDesignRequired() {
    var body = document.body;
    var root = document.documentElement;
    if (!body) return false;
    var isLiquid = body.classList.contains('liquid-glass-active');
    var isLowEnd = body.classList.contains('low-end') || root.getAttribute('data-gp-render-tier') === 'eco';
    return !isLiquid || isLowEnd;
  }

  function applyFlatDesignState(isFlat) {
    var root = document.documentElement;
    root.classList.toggle('gp-flat-design', !!isFlat);
    var rgStyle = document.getElementById('rust-glass-wasm-style');
    if (rgStyle) rgStyle.disabled = !!isFlat;
    if (!isFlat && wasm && (!rgStyle || !rgStyle.textContent)) {
      injectRustCss(wasm);
    }
    if (isFlat) {
      root.style.setProperty('--rg-rim-alpha', '0');
      root.style.setProperty('--rg-shadow-alpha', '0');
      root.style.removeProperty('--rg-shadow-tint');
      if (activeEl) {
        activeEl.style.setProperty('--rg-glow', '0');
        activeEl = null;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  }

  function syncReducedTransparencyWithLiquid() {
    var isLiquid = !!(document.body && document.body.classList.contains('liquid-glass-active'));
    var isFlat = isFlatDesignRequired();
    applyFlatDesignState(isFlat);
    if (!isLiquid || isFlat) {
      applyReducedTransparencyState(true);
    } else {
      var saved = false;
      try { saved = localStorage.getItem(REDUCED_KEY) === '1'; } catch (_) {}
      applyReducedTransparencyState(saved);
    }
  }

  try {
    var lgSaved = localStorage.getItem('gp_liquid_glass_enabled');
    var redSaved = localStorage.getItem(REDUCED_KEY) === '1';
    if (lgSaved !== 'true') {
      applyFlatDesignState(true);
      applyReducedTransparencyState(true);
    } else {
      applyReducedTransparencyState(redSaved);
    }
  } catch (_) {}
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', syncReducedTransparencyWithLiquid);
  }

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
    if (!e || isFlatDesignRequired()) return;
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
    if (style.textContent !== css) style.textContent = css;
  }

  var _lastOpticsKey = '';
  function syncOptics() {
    if (isFlatDesignRequired()) {
      if (_lastOpticsKey !== 'flat') {
        _lastOpticsKey = 'flat';
        applyFlatDesignState(true);
      }
      return;
    }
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
    var opticsKey = r + ',' + g + ',' + b + ',' + isDark;
    if (opticsKey === _lastOpticsKey) return;
    _lastOpticsKey = opticsKey;
    wasm.rg_compute_optics(r, g, b, isDark);
    document.documentElement.style.setProperty('--rg-shadow-tint', r + ', ' + g + ', ' + b);
    document.documentElement.style.setProperty('--rg-rim-alpha', wasm.rg_get_rim_alpha().toFixed(3));
    document.documentElement.style.setProperty('--rg-shadow-alpha', wasm.rg_get_shadow_alpha().toFixed(3));
  }

  function step(now) {
    if (!activeEl || !wasm || document.hidden || isFlatDesignRequired()) { rafId = 0; return; }
    var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;
    var moving = wasm.rg_spring_step(targetX, targetY, 260, 26, dt) === 1;
    activeEl.style.setProperty('--rg-gx', wasm.rg_get_x().toFixed(2) + '%');
    activeEl.style.setProperty('--rg-gy', wasm.rg_get_y().toFixed(2) + '%');
    activeEl.style.setProperty('--rg-angle', wasm.rg_get_angle().toFixed(1) + 'deg');
    rafId = moving ? requestAnimationFrame(step) : 0;
  }

  // Draggable Liquid Glass Droplet for segmented controls (iOS 26 Phone/WhatsApp tab style)
  function initSegmentedDroplets() {
    if (isFlatDesignRequired()) return;
    var tracks = document.querySelectorAll('#audience-hub .grid, #pixel-guard-card .grid, [role="tablist"]');
    tracks.forEach(function (track) {
      if (track.__rgInit) return;
      var items = Array.prototype.slice.call(track.querySelectorAll('button'));
      if (items.length < 2) return;
      track.__rgInit = true;
      track.classList.add('rg-seg-track');

      var blob = document.createElement('div');
      blob.className = 'rg-lens-blob';
      blob.style.opacity = '0';
      track.insertBefore(blob, track.firstChild);

      var bRaf = 0, bLast = 0, tx = 0, ty = 0, tw = 0, th = 0, dragging = false, hoverItem = null;

      function itemRect(el) {
        return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
      }

      function stepBlob(now) {
        if (!wasm) { bRaf = 0; return; }
        var dt = bLast ? Math.min((now - bLast) / 1000, 0.05) : 0.016;
        bLast = now;
        var moving = wasm.rg_blob_step(tx, ty, tw, th, dt) === 1;
        var stretch = wasm.rg_blob_get_stretch();
        var scaleBoost = dragging ? 1.05 : 1.0;
        blob.style.width = wasm.rg_blob_get_w().toFixed(1) + 'px';
        blob.style.height = wasm.rg_blob_get_h().toFixed(1) + 'px';
        blob.style.transform = 'translate3d(' + wasm.rg_blob_get_x().toFixed(1) + 'px,' + wasm.rg_blob_get_y().toFixed(1) + 'px,0) scale(' + (stretch * scaleBoost).toFixed(3) + ',' + ((2.0 - stretch * 0.96) * scaleBoost).toFixed(3) + ')';
        bRaf = moving ? requestAnimationFrame(stepBlob) : 0;
      }

      function moveTo(el, instant) {
        if (!el || !wasm) return;
        var r = itemRect(el);
        if (!r.w || !r.h) return;
        tx = r.x; ty = r.y; tw = r.w; th = r.h;
        blob.style.opacity = '1';
        if (instant) {
          wasm.rg_blob_reset(tx, ty, tw, th);
          blob.style.width = tw + 'px';
          blob.style.height = th + 'px';
          blob.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
        } else if (!bRaf) {
          bLast = 0;
          bRaf = requestAnimationFrame(stepBlob);
        }
      }

      function findActive() {
        return items.find(function (b) {
          return b.classList.contains('active') || b.classList.contains('bg-indigo-600') || b.classList.contains('bg-indigo-600/30') || b.getAttribute('aria-selected') === 'true';
        }) || null;
      }

      var initial = findActive();
      if (initial) moveTo(initial, true);

      function itemAtPoint(cx, cy) {
        for (var i = 0; i < items.length; i++) {
          var rc = items[i].getBoundingClientRect();
          if (cx >= rc.left && cx <= rc.right && cy >= rc.top && cy <= rc.bottom) return items[i];
        }
        return null;
      }

      track.addEventListener('pointerdown', function (e) {
        var hit = itemAtPoint(e.clientX, e.clientY);
        if (!hit) return;
        dragging = true;
        hoverItem = hit;
        blob.classList.add('rg-dragging');
        moveTo(hit, blob.style.opacity === '0');
      }, { passive: true });

      window.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var hit = itemAtPoint(e.clientX, e.clientY);
        if (hit && hit !== hoverItem) {
          hoverItem = hit;
          moveTo(hit, false);
        }
      }, { passive: true });

      window.addEventListener('pointerup', function () {
        if (!dragging) return;
        dragging = false;
        blob.classList.remove('rg-dragging');
        if (hoverItem) {
          moveTo(hoverItem, false);
          hoverItem.click();
          hoverItem = null;
        }
      }, { passive: true });

      items.forEach(function (btn) {
        btn.addEventListener('click', function () {
          setTimeout(function () {
            var act = findActive();
            if (act) moveTo(act, false);
          }, 20);
        });
      });
    });
  }

  function readStore(key) {
    try {
      if (window.AppStorage && typeof window.AppStorage.getItem === 'function') {
        return window.AppStorage.getItem(key);
      }
      return localStorage.getItem(key);
    } catch (_) { return null; }
  }

  // Draggable iOS 26 Liquid Glass Switches on Settings toggles
  function initDraggableSwitches() {
    var toggleIds = [
      { id: 'btn-toggle-reduced-transparency', check: function () { return document.documentElement.classList.contains('gp-reduced-transparency'); } },
      { id: 'btn-toggle-liquid', check: function () { return document.body.classList.contains('liquid-glass-active'); } },
      { id: 'btn-toggle-perf', check: function () { return document.body.classList.contains('low-end'); } },
      { id: 'btn-toggle-song-animation', check: function () { return readStore('gp_song_change_animation') !== 'false'; } },
      { id: 'btn-toggle-auto-update-overlay', check: function () { return readStore('gp_auto_update_overlay_track') === 'true'; } },
      { id: 'btn-settings-toggle-canvas', check: function () { return readStore('canvasEnabled') !== 'false'; } },
      { id: 'btn-toggle-sound', check: function () { return readStore('uiSoundEnabled') !== 'false'; } },
      { id: 'btn-toggle-haptic', check: function () { return readStore('hapticEnabled') !== 'false'; } }
    ];

    toggleIds.forEach(function (cfg) {
      var btn = document.getElementById(cfg.id);
      if (!btn || btn.__rgSwitchInit) return;
      btn.__rgSwitchInit = true;
      btn.classList.add('rg-has-switch');

      var sw = document.createElement('span');
      sw.className = 'rg-ios-switch' + (cfg.check() ? ' is-on' : '');
      sw.innerHTML = '<span class="rg-switch-thumb"></span>';

      var labelWrap = document.createElement('span');
      labelWrap.className = 'rg-switch-label inline-flex items-center gap-2 min-w-0 truncate';
      var syncing = false;

      function rebuildAndSync() {
        if (syncing) return;
        syncing = true;
        try {
          if (!btn.classList.contains('rg-has-switch')) btn.classList.add('rg-has-switch');
          var hadWrap = btn.contains(labelWrap);
          var nodes = Array.prototype.slice.call(btn.childNodes);
          var newNodes = nodes.filter(function (n) {
            if (n === sw || n === labelWrap) return false;
            if (n.nodeType === 3 && !n.nodeValue.trim()) { btn.removeChild(n); return false; }
            return true;
          });
          if (!hadWrap && newNodes.length) labelWrap.textContent = '';
          newNodes.forEach(function (n) { labelWrap.appendChild(n); });
          if (!hadWrap) btn.insertBefore(labelWrap, btn.firstChild);
          if (!btn.contains(sw)) btn.appendChild(sw);
          sw.classList.toggle('is-on', cfg.check());
        } finally {
          syncing = false;
        }
      }

      rebuildAndSync();
      if (typeof MutationObserver === 'function') {
        new MutationObserver(function () {
          if (!syncing && (!btn.classList.contains('rg-has-switch') || !btn.contains(sw) || btn.childNodes.length > 2)) rebuildAndSync();
        }).observe(btn, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      }

      var thumb = sw.querySelector('.rg-switch-thumb');
      var dragging = false, startX = 0, startOn = false, moved = false;

      sw.addEventListener('click', function (e) {
        e.stopPropagation();
        e.preventDefault();
      });

      sw.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startOn = sw.classList.contains('is-on');
        sw.classList.add('is-dragging');
        var base = startOn ? 22 : 0;
        thumb.style.transform = 'translate3d(' + base + 'px,0,0) scale(1.30, 1.26)';
        if (sw.setPointerCapture) try { sw.setPointerCapture(e.pointerId); } catch (_) {}
      });

      sw.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 3) moved = true;
        var base = startOn ? 22 : 0;
        var raw = base + dx;
        var pos = wasm && wasm.rg_switch_rubber ? wasm.rg_switch_rubber(raw, 22) : Math.max(-4, Math.min(26, raw));
        thumb.style.transform = 'translate3d(' + pos.toFixed(1) + 'px,0,0) scale(1.30, 1.26)';
      });

      function endDrag(e, allowToggle) {
        if (!dragging) return;
        dragging = false;
        sw.classList.remove('is-dragging');
        thumb.style.transform = '';
        if (allowToggle) {
          var dx = e.clientX - startX;
          var wantToggle = !moved || (startOn ? dx < -10 : dx > 10);
          if (wantToggle) btn.click();
        }
        setTimeout(rebuildAndSync, 35);
      }

      sw.addEventListener('pointerup', function (e) { endDrag(e, true); });
      sw.addEventListener('pointercancel', function (e) { endDrag(e, false); });
      btn.addEventListener('click', function () {
        setTimeout(rebuildAndSync, 35);
      });
    });
  }

  // Touch-Point Illumination + Gel-Swell/Lean on buttons, Control Center icons & tiles
  function initGelPush() {
    var GEL_SEL = '#ui-controls-items button, #ui-controls-toggle, .aud-btn, .settings-category-tile, button:not(#pwa-install-btn):not(#back-to-top)';
    var gEl = null, gStartX = 0, gStartY = 0, gTx = 0, gTy = 0, gRaf = 0, gLast = 0;

    function updateTouchPoint(el, cx, cy) {
      var rc = el.getBoundingClientRect();
      if (!rc.width || !rc.height) return;
      var px = Math.max(0, Math.min(100, ((cx - rc.left) / rc.width) * 100));
      var py = Math.max(0, Math.min(100, ((cy - rc.top) / rc.height) * 100));
      el.style.setProperty('--rg-tx', px.toFixed(1) + '%');
      el.style.setProperty('--rg-ty', py.toFixed(1) + '%');
    }

    function stepGel(now) {
      if (!gEl || !wasm) { gRaf = 0; return; }
      var dt = gLast ? Math.min((now - gLast) / 1000, 0.05) : 0.016;
      gLast = now;
      var moving = wasm.rg_nudge_step(gTx, gTy, dt) === 1;
      gEl.style.setProperty('--rg-dx', wasm.rg_nudge_get_x().toFixed(2) + 'px');
      gEl.style.setProperty('--rg-dy', wasm.rg_nudge_get_y().toFixed(2) + 'px');
      if (wasm.rg_nudge_get_sx) {
        gEl.style.setProperty('--rg-sx', wasm.rg_nudge_get_sx().toFixed(3));
        gEl.style.setProperty('--rg-sy', wasm.rg_nudge_get_sy().toFixed(3));
      }
      if (moving) {
        gRaf = requestAnimationFrame(stepGel);
      } else {
        gRaf = 0;
        if (gTx === 0 && gTy === 0 && !gEl.classList.contains('rg-gel-active')) {
          gEl.style.removeProperty('--rg-dx');
          gEl.style.removeProperty('--rg-dy');
          gEl.style.removeProperty('--rg-sx');
          gEl.style.removeProperty('--rg-sy');
          gEl = null;
        }
      }
    }

    document.addEventListener('pointerdown', function (e) {
      if (!wasm || document.body.classList.contains('low-end') || document.body.classList.contains('standby-mode')) return;
      if (e.target && e.target.closest && e.target.closest('.rg-ios-switch, .rg-seg-track')) return;
      var el = e.target && e.target.closest ? e.target.closest(GEL_SEL) : null;
      if (!el || el.classList.contains('absolute') || el.classList.contains('fixed') || el.id === 'close-modal' || el.id === 'lang-picker-close-btn' || el.id === 'settings-search-clear') return;
      if (gEl && gEl !== el) {
        gEl.classList.remove('rg-gel-active');
        gEl.style.removeProperty('--rg-dx');
        gEl.style.removeProperty('--rg-dy');
        gEl.style.removeProperty('--rg-sx');
        gEl.style.removeProperty('--rg-sy');
      }
      gEl = el;
      gStartX = e.clientX;
      gStartY = e.clientY;
      gTx = 0; gTy = 0;
      wasm.rg_nudge_reset(0, 0);
      updateTouchPoint(gEl, e.clientX, e.clientY);
      gEl.classList.add('rg-gel-active');
    }, { passive: true });

    window.addEventListener('pointermove', function (e) {
      if (!gEl || !wasm || !gEl.classList.contains('rg-gel-active')) return;
      var dx = e.clientX - gStartX;
      var dy = e.clientY - gStartY;
      gTx = Math.max(-7, Math.min(7, dx * 0.22));
      gTy = Math.max(-7, Math.min(7, dy * 0.22));
      updateTouchPoint(gEl, e.clientX, e.clientY);
      if (!gRaf) { gLast = 0; gRaf = requestAnimationFrame(stepGel); }
    }, { passive: true });

    function releaseGel() {
      if (!gEl || !wasm) return;
      gEl.classList.remove('rg-gel-active');
      gTx = 0; gTy = 0;
      if (!gRaf) { gLast = 0; gRaf = requestAnimationFrame(stepGel); }
    }

    window.addEventListener('pointerup', releaseGel, { passive: true });
    window.addEventListener('pointercancel', releaseGel, { passive: true });
  }

  function initControlCenterStates() {
    var specs = [
      { id: 'liquid-glass-toggle', accent: '56, 189, 248', icon: '103, 232, 249', check: function () { return document.body.classList.contains('liquid-glass-active'); } },
      { id: 'tutorial-start-btn', accent: '168, 85, 247', icon: '216, 180, 254', check: function () { return document.body.classList.contains('tutorial-mode'); } },
      { id: 'layout-toggle-btn', accent: '99, 102, 241', icon: '165, 180, 252', check: function () { var p = readStore('gp_layout_pref') || readStore('layoutPreference'); return p === 'desktop' || p === 'mobile'; } },
      { id: 'standby-toggle', accent: '249, 115, 22', icon: '253, 186, 116', check: function () { return document.body.classList.contains('standby-mode'); } },
      { id: 'settings-global-toggle', accent: '236, 72, 153', icon: '249, 168, 212', check: function () { var m = document.getElementById('settings-modal'); return !!(m && !m.classList.contains('hidden')); } },
      { id: 'perf-toggle', accent: '52, 211, 153', icon: '110, 231, 183', check: function () { return document.body.classList.contains('low-end'); } },
      { id: 'theme-toggle', accent: '250, 204, 21', icon: '253, 224, 71', check: function () { return document.documentElement.classList.contains('dark'); } }
    ];

    var ccRaf = 0;
    function syncCC() {
      ccRaf = 0;
      syncReducedTransparencyWithLiquid();
      specs.forEach(function (s) {
        var btn = document.getElementById(s.id);
        if (!btn) return;
        var on = !!s.check();
        var prev = btn.getAttribute('aria-pressed');
        var next = on ? 'true' : 'false';
        if (!btn.__rgCcStyled) {
          btn.__rgCcStyled = true;
          btn.style.setProperty('--rg-cc-accent', s.accent);
          btn.style.setProperty('--rg-cc-icon', s.icon);
        }
        if (prev !== next) {
          btn.classList.toggle('rg-cc-on', on);
          btn.classList.toggle('rg-cc-off', !on);
          btn.setAttribute('aria-pressed', next);
        }
      });
    }
    function scheduleSyncCC() {
      if (ccRaf) return;
      ccRaf = requestAnimationFrame(syncCC);
    }

    syncCC();
    var uiCtrl = document.getElementById('ui-controls');
    if (uiCtrl) {
      uiCtrl.addEventListener('click', function () { setTimeout(scheduleSyncCC, 35); }, { passive: true });
    }
    if (typeof MutationObserver === 'function') {
      var obs = new MutationObserver(scheduleSyncCC);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-gp-render-tier'] });
      obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      var sm = document.getElementById('settings-modal');
      if (sm) obs.observe(sm, { attributes: true, attributeFilter: ['class'] });
    }
  }

  var url = 'js/rust-glass-engine.wasm?v=24.245.190';
  (typeof WebAssembly.instantiateStreaming === 'function'
    ? WebAssembly.instantiateStreaming(fetch(url), {})
    : fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return WebAssembly.instantiate(b, {}); })
  ).then(function (res) {
    wasm = res.instance.exports;
    window.__GP_RUST_GLASS_WASM__ = true;
    window.__GP_RUST_WASM_EXPORTS__ = wasm;
    try {
      var badge = document.getElementById('gp-instant-shell-badge');
      if (badge && wasm.rg_build_boot_status && wasm.rg_get_boot_status_len) {
        var isDark = document.documentElement.classList.contains('dark') ? 1 : 0;
        var vm = /v?(\d+)\.(\d+)\.(\d+)/.exec(String(window.ONBOARDING_VERSION || '24.245.190'));
        var ptr = wasm.rg_build_boot_status(isDark, vm ? +vm[1] : 24, vm ? +vm[2] : 245, vm ? +vm[3] : 177);
        var len = wasm.rg_get_boot_status_len();
        badge.textContent = new TextDecoder().decode(new Uint8Array(wasm.memory.buffer, ptr, len));
      }
    } catch (_) {}
    window.syncRustGlassTint = syncOptics;
    var initGlassUI = function () {
      if (isFlatDesignRequired()) {
        applyFlatDesignState(true);
      } else {
        injectRustCss(wasm);
        syncOptics();
      }
      setTimeout(function () {
        initSegmentedDroplets();
        initDraggableSwitches();
        initGelPush();
        initControlCenterStates();
      }, 120);
    };
    if (document.readyState === 'complete') requestAnimationFrame(initGlassUI);
    else window.addEventListener('load', function () { requestAnimationFrame(initGlassUI); }, { once: true });
    setInterval(function () { if (!document.hidden) syncOptics(); }, 2500);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var activeRect = null;
    window.addEventListener('resize', function () { activeRect = null; }, { passive: true });
    window.addEventListener('scroll', function () { activeRect = null; }, { passive: true });
    document.addEventListener('pointermove', function (e) {
      if (!wasm || document.hidden || isFlatDesignRequired() || document.body.classList.contains('low-end') || document.body.classList.contains('standby-mode')) return;
      var el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
      if (el !== activeEl) {
        if (activeEl) activeEl.style.setProperty('--rg-glow', '0');
        activeEl = el;
        activeRect = null;
        if (activeEl) {
          activeRect = activeEl.getBoundingClientRect();
          if (activeRect.width && activeRect.height) {
            targetX = Math.max(0, Math.min(100, ((e.clientX - activeRect.left) / activeRect.width) * 100));
            targetY = Math.max(0, Math.min(100, ((e.clientY - activeRect.top) / activeRect.height) * 100));
            wasm.rg_spring_reset(targetX, targetY);
            activeEl.style.setProperty('--rg-gx', targetX.toFixed(2) + '%');
            activeEl.style.setProperty('--rg-gy', targetY.toFixed(2) + '%');
          }
          activeEl.style.setProperty('--rg-glow', '1');
        }
      }
      if (activeEl) {
        if (!activeRect) activeRect = activeEl.getBoundingClientRect();
        if (activeRect.width && activeRect.height) {
          targetX = Math.max(0, Math.min(100, ((e.clientX - activeRect.left) / activeRect.width) * 100));
          targetY = Math.max(0, Math.min(100, ((e.clientY - activeRect.top) / activeRect.height) * 100));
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
