#!/usr/bin/env node
/**
 * Gamingpig PWA Performance Budget Gate (4x CPU, 390x844, Warm SW Cache)
 * Usage: NODE_PATH=<dir-with-playwright-core>/node_modules node scripts/perf-gate.js [url]
 */
const fs = require('fs');
const path = require('path');

let chromium;
try {
  ({ chromium } = require('playwright-core'));
} catch (e) {
  console.error('Missing playwright-core. Install in a temp dir and pass NODE_PATH=.../node_modules');
  process.exit(2);
}

const TARGET_URL = process.argv[2] || 'https://gamingpig.github.io/About-Gamingpig/';
const REPO_ROOT = path.resolve(__dirname, '..');
const CHROME_PATH = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const RUNS = 5;

const BUDGETS = {
  loadMedianMs: 850,
  loadP95Ms: 1000,
  loadMaxMs: 1000,
  dclMedianMs: 800,
  evalMedianMs: 420,
  recalcMedianMs: 550,
  nodesMedian: 2000,
};

function stats(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  const median = s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  const p95Idx = Math.min(s.length - 1, Math.ceil(0.95 * s.length) - 1);
  return {
    min: Math.round(s[0] * 10) / 10,
    median: Math.round(median * 10) / 10,
    p95: Math.round(s[p95Idx] * 10) / 10,
    max: Math.round(s[s.length - 1] * 10) / 10,
    spread: Math.round((s[s.length - 1] - s[0]) * 10) / 10,
  };
}

function analyzeTrace(events) {
  let parseHtmlMs = 0, evalScriptMs = 0, recalcStyleMs = 0;
  for (const ev of events) {
    if (ev.ph !== 'X' || typeof ev.dur !== 'number') continue;
    const ms = ev.dur / 1000;
    if (ev.name === 'ParseHTML') parseHtmlMs += ms;
    else if (ev.name === 'EvaluateScript' || ev.name === 'v8.evaluateModule') evalScriptMs += ms;
    else if (ev.name === 'UpdateLayoutTree') recalcStyleMs += ms;
  }
  return { parseHtmlMs, evalScriptMs, recalcStyleMs };
}

function checkStaticSafety() {
  const sw = fs.readFileSync(path.join(REPO_ROOT, 'sw.js'), 'utf8');
  const idx = fs.readFileSync(path.join(REPO_ROOT, 'index.html'), 'utf8');
  const mainJs = fs.readFileSync(path.join(REPO_ROOT, 'js', 'app-main.js'), 'utf8');

  const swProtected = sw.includes('gamingpig-cache-v24.245.149') && sw.includes('baseline');
  const idxProtected = idx.includes('gamingpig-cache-v24.245.149') && idx.includes('baseline');

  // Warn if unguarded layout reads appear in known boot hotspots
  const warnings = [];
  const bootTail = mainJs.slice(-20000);
  if (/\.getBoundingClientRect\s*\(/.test(bootTail)) {
    warnings.push('Warning: getBoundingClientRect() found in app-main.js boot tail');
  }
  const mskMatch = mainJs.match(/function getManualScaleKey\(\)\{[^}]*\}/);
  if (mskMatch && !mskMatch[0].includes('standByActive')) {
    warnings.push('Warning: getManualScaleKey() reads layout without standByActive guard');
  }
  return { baselineProtected: swProtected && idxProtected, warnings };
}

(async () => {
  const staticCheck = checkStaticSafety();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);

  await page.goto(TARGET_URL, { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  await page.evaluate(async () => {
    if (navigator.serviceWorker) await navigator.serviceWorker.ready;
    if (Array.isArray(window.GP_UPDATE_PACKAGES)) {
      window.GP_UPDATE_PACKAGES.forEach(p => localStorage.setItem(p.key, '1'));
    }
    localStorage.setItem('tutorialCompletedV5', 'true');
  });
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(1000);

  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const runs = [];
  let tier2Leaks = [];

  for (let i = 0; i < RUNS; i++) {
    const evs = [];
    const onT = pr => { if (pr.value) evs.push(...pr.value); };
    client.on('Tracing.dataCollected', onT);
    await client.send('Tracing.start', {
      categories: 'devtools.timeline,v8.execute',
      transferMode: 'ReportEvents',
    });
    await page.reload({ waitUntil: 'load' });
    const nodesAtLoad = await page.evaluate(() => document.getElementsByTagName('*').length);
    await page.waitForTimeout(350);
    const done = new Promise(r => client.once('Tracing.tracingComplete', r));
    await client.send('Tracing.end');
    await done;
    client.off('Tracing.dataCollected', onT);

    const t = analyzeTrace(evs);
    const m = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        dclMs: nav.domContentLoadedEventEnd,
        loadMs: nav.loadEventEnd,
        res: performance.getEntriesByType('resource').map(r => ({
          name: r.name.split('/').pop().split('?')[0],
          start: r.startTime,
        })),
      };
    });

    for (const r of m.res) {
      if (['app-extras.js', 'app-media-db.js', 'now', 'current'].includes(r.name) && r.start < m.loadMs) {
        tier2Leaks.push(`Run ${i + 1}: ${r.name} started at ${r.start.toFixed(1)}ms < load ${m.loadMs.toFixed(1)}ms`);
      }
    }

    runs.push({
      dclMs: m.dclMs,
      loadMs: m.loadMs,
      parseHtmlMs: t.parseHtmlMs,
      evalScriptMs: t.evalScriptMs,
      recalcStyleMs: t.recalcStyleMs,
      nodesAtLoad,
    });
  }

  await client.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const flat = await page.evaluate(() => {
    if (typeof window.setBatteryEcoThreshold === 'function') window.setBatteryEcoThreshold(30);
    if (typeof window.applyBatteryEcoCheck === 'function') window.applyBatteryEcoCheck({ charging: false, level: 0.25 });
    const card = document.getElementById('main-music-card');
    const cs = card ? getComputedStyle(card) : null;
    const rgStyle = document.getElementById('rust-glass-wasm-style');
    return {
      flatClass: document.documentElement.classList.contains('gp-flat-design'),
      rgNotInjected: !rgStyle || rgStyle.disabled === true,
      backdropNone: cs ? cs.backdropFilter === 'none' : false,
      shadowNone: cs ? cs.boxShadow === 'none' : false,
    };
  });

  await browser.close();

  const dcl = stats(runs.map(r => r.dclMs));
  const load = stats(runs.map(r => r.loadMs));
  const parse = stats(runs.map(r => r.parseHtmlMs));
  const evalS = stats(runs.map(r => r.evalScriptMs));
  const recalc = stats(runs.map(r => r.recalcStyleMs));
  const nodes = stats(runs.map(r => r.nodesAtLoad));

  const checks = [
    { name: 'load (4x CPU)', s: load, limit: `Med <= ${BUDGETS.loadMedianMs}, p95/Max < ${BUDGETS.loadMaxMs}`, pass: load.median <= BUDGETS.loadMedianMs && load.p95 < BUDGETS.loadP95Ms && load.max < BUDGETS.loadMaxMs },
    { name: 'domContentLoaded (4x)', s: dcl, limit: `Med <= ${BUDGETS.dclMedianMs}`, pass: dcl.median <= BUDGETS.dclMedianMs },
    { name: 'ParseHTML (4x)', s: parse, limit: 'info', pass: true },
    { name: 'EvaluateScript (4x)', s: evalS, limit: `Med <= ${BUDGETS.evalMedianMs}`, pass: evalS.median <= BUDGETS.evalMedianMs },
    { name: 'UpdateLayoutTree (4x)', s: recalc, limit: `Med <= ${BUDGETS.recalcMedianMs}`, pass: recalc.median <= BUDGETS.recalcMedianMs },
    { name: 'DOM-Knoten @ load', s: nodes, limit: `Med <= ${BUDGETS.nodesMedian}`, pass: nodes.median <= BUDGETS.nodesMedian },
    { name: 'Tier-2-Leak (nach load)', s: { median: tier2Leaks.length, p95: tier2Leaks.length, max: tier2Leaks.length, spread: 0 }, limit: '0 Leaks', pass: tier2Leaks.length === 0 },
    { name: 'baseline-pwa Isolation', s: { median: staticCheck.baselineProtected ? 1 : 0, p95: '-', max: '-', spread: '-' }, limit: 'sw.js + index.html', pass: staticCheck.baselineProtected },
    { name: 'Flat-Design Quickcheck', s: { median: (flat.flatClass && flat.rgNotInjected && flat.backdropNone && flat.shadowNone) ? 1 : 0, p95: '-', max: '-', spread: '-' }, limit: 'shadow:none, blur:none, no rgStyle', pass: flat.flatClass && flat.rgNotInjected && flat.backdropNone && flat.shadowNone },
  ];

  console.log(JSON.stringify({ checks, warnings: staticCheck.warnings, tier2Leaks, flat }, null, 2));
  const allPass = checks.every(c => c.pass);
  process.exit(allPass ? 0 : 1);
})();
