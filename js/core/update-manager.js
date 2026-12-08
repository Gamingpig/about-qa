/**
 * Update Manager v2.1
 * Delegiert an manualCheckForUpdates(true) für einheitliche Update-Prüfung (Settings + System-Info)
 */
window.checkManualUpdates = async function() {
    const statusDiv = document.getElementById('settings-update-status');
    if (statusDiv) {
        statusDiv.innerText = 'Prüfe auf Updates…';
        statusDiv.style.color = '#60a5fa';
    }
    if (typeof window.manualCheckForUpdates === 'function') {
        try {
            await window.manualCheckForUpdates(true);
            return;
        } catch (e) {
            if (statusDiv) {
                statusDiv.innerText = 'Update-Prüfung fehlgeschlagen.';
                statusDiv.style.color = '#ef4444';
            }
            return;
        }
    }
    if (statusDiv) {
        statusDiv.innerText = 'Update-Prüfung nicht initialisiert.';
        statusDiv.style.color = '#94a3b8';
    }
};
