/**
 * Update Manager v2.0
 * Handhabt die manuelle Suche nach System-Updates (System-Info & Settings)
 */
window.checkManualUpdates = async function() {
    const statusDiv = document.getElementById('settings-update-status');
    const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 6000) : null;

    if (statusDiv) {
        statusDiv.innerText = 'Prüfe auf Updates…';
        statusDiv.style.color = '#60a5fa';
    }

    try {
        const simMs = (typeof window.getDevSimulatedLoadingMs === 'function') ? window.getDevSimulatedLoadingMs() : 0;
        if (simMs > 0) await new Promise(r => setTimeout(r, simMs));

        let hasWaiting = false;
        if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistration) {
            const reg = await navigator.serviceWorker.getRegistration().catch(() => null);
            if (reg) {
                await reg.update().catch(() => {});
                hasWaiting = Boolean(reg.waiting);
            }
        }

        const fetchOpts = { cache: 'no-store' };
        if (ctrl) fetchOpts.signal = ctrl.signal;
        const res = await fetch('./version.json?_t=' + Date.now(), fetchOpts);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const remote = await res.json();

        const remoteVer = String((remote && remote.version) || '').replace(/^v/i, '').trim();
        const currentVer = String(window.ONBOARDING_VERSION || window.LOADED_SITE_VERSION || '')
            .split(/[·•]/)[0]
            .replace(/^v/i, '')
            .trim();

        const toNum = (v) => {
            if (typeof window.parseVersionNum === 'function') return window.parseVersionNum(v);
            const parts = String(v || '').split('.').map(n => parseInt(n, 10) || 0);
            return (parts[0] || 0) * 1e6 + (parts[1] || 0) * 1e3 + (parts[2] || 0);
        };

        const isNewer = hasWaiting || (remoteVer && currentVer && toNum(remoteVer) > toNum(currentVer));

        if (isNewer) {
            const targetVer = remoteVer || currentVer || 'neu';
            if (statusDiv) {
                statusDiv.innerText = 'Update gefunden: v' + targetVer;
                statusDiv.style.color = '#f59e0b';
            }
            if (typeof window.updateSettingsSystemUpdateUI === 'function') {
                window.updateSettingsSystemUpdateUI({
                    version: targetVer,
                    shortNotes: (remote && remote.shortNotes) || [],
                    forceReady: hasWaiting
                });
            }
            if (typeof window.showUpdatePrompt === 'function') {
                window.showUpdatePrompt('Version v' + targetVer + ' verfügbar!', targetVer, (remote && remote.shortNotes) || []);
            }
            if (typeof window.checkLiveVersionForUpdateScreen === 'function') {
                window.checkLiveVersionForUpdateScreen();
            }
        } else {
            const activeVer = currentVer || remoteVer || '24.245.113';
            if (statusDiv) {
                statusDiv.innerText = 'Dein System ist aktuell (v' + activeVer + ')';
                statusDiv.style.color = '#10b981';
            }
            if (typeof window.updateSettingsSystemUpdateUI === 'function') {
                window.updateSettingsSystemUpdateUI(null);
            }
            if (typeof window.showSystemToast === 'function') {
                window.showSystemToast('🟢 System ist auf dem neuesten Stand (v' + activeVer + ')');
            }
        }
    } catch (e) {
        console.warn('[UpdateManager] Fehler bei Update-Prüfung:', e);
        if (statusDiv) {
            statusDiv.innerText = 'Update-Prüfung fehlgeschlagen.';
            statusDiv.style.color = '#ef4444';
        }
        if (typeof window.showSystemToast === 'function') {
            window.showSystemToast('⚠️ Update-Prüfung fehlgeschlagen (Netzwerk/Timeout)', 'warning');
        }
    } finally {
        if (timer) clearTimeout(timer);
    }
};
