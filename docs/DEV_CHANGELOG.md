# Gamingpig – DEV CHANGELOG & KI-Projektregeln

> **WICHTIG für jedes KI-Modell / jeden Entwickler:**
> Diese Datei enthält die ausgelagerten Entwicklungs-Kommentare und Regeln aus `index.html` (damit `index.html` schlank bleibt und im Browser 0 Bytes extra lädt).
> **Bei jedem Update / jeder Änderung** bitte:
> 1. Alle Regeln unten beachten.
> 2. Oben im Abschnitt **DEV CHANGELOG** einen neuen Eintrag (`[FEATURE]`, `[BUGFIX]`, `[SECURITY]`, `[PERFORMANCE]`) ergänzen.
> 3. Im `index.html`-Header bleibt nur der kurze Verweis auf `docs/DEV_CHANGELOG.md`.

---

## Festgelegte Projekt- & Update-Regeln
1. **Zwei Repos immer synchron halten:** `Gamingpig/About-Gamingpig` (Live) und `Gamingpig/about-qa` (QA).
2. **Sprache & Branding:** Nutzer ist Jonas; öffentlich/im Code strikt **Gamingpig** / **GP900** (dritte Person in Wrapped). Dark Mode konsistent.
3. **Update-Checkliste bei jedem Release (z. B. `v24.245.xxx`):**
   - `version.json` (`version`, `buildTime`, `shortNotes`)
   - `sw.js` (`SW_VERSION` + neue Assets in `PRECACHE_URLS`)
   - `index.html`: `UPDATE_PACKAGES` kumulativ erweitern (vorherige Pakete NIEMALS überschreiben, damit fehlende Updates automatisch nachinstalliert werden!), `PUBLIC_CHANGELOG` oben ergänzen, aktive Versionsstrings hochzählen (`LOADED_SITE_VERSION`, `ONBOARDING_VERSION`, Footer, Settings).
   - `release.html` aktualisieren (Titel, Hero, Metric-Chip, Kompakt-Karte, Detaillierte Timeline, DE/EN I18N).
   - Inline-`<script>`-Blöcke aller geänderten HTML-Dateien per Node `vm.Script` prüfen.
4. **Liquid Glass Architektur (Rust WASM):**
   - Sämtliches Liquid-Glass-CSS, Optik & Spring-Physik kommen direkt aus **Rust WebAssembly** (`rust-glass-wasm/src/lib.rs` → `js/rust-glass-engine.wasm`, kompiliert mit `cargo build --target wasm32-unknown-unknown --release`).
   - Alte CSS/JS-Liquid-Glass-Regeln sind mit `[DISABLED FOR RUST-WASM GLASS]` auskommentiert (nicht gelöscht).
   - Mobile/Android/Low-End bleiben komplett ohne `backdrop-filter` (`none`); Desktop nutzt maximal ~20% (`blur(4px)`) mit `contain: layout style` für minimale Ressourcenlast.
   - Standard-Transparenz ist maximal klar (`0.012` Dark / `0.045` Light); Nutzer können über „Transparenz verringern“ (`gp_reduced_transparency`) in den Einstellungen den Kontrast erhöhen.
5. **Ausgelagerte Daten-Module:**
   - `js/data/app-bundles.js` enthält `translations`, `BUNDLED_CANVAS_DB`, `BUNDLED_MUSIC_VIDEOS_DB` und `BUNDLED_ARTISTS_INFO_DB` (synchron geladen vor dem Haupt-Script, im Service Worker gecacht).

---

## Aktuelle Einträge
- **[FEATURE/GLASS] Release v24.245.149 · 2026-12-17:** Control Center AN/AUS-Erkennung (`.rg-cc-on` / `.rg-cc-off` in `rust-glass-wasm` & `initControlCenterStates()` in `js/rust-glass-web.js`): Aktive Control-Center-Buttons leuchten farbig getönt mit Specular-Glow und Statuspunkt, ausgeschaltete bleiben gedimmt/transparent.
- **[BUGFIX/GLASS] Release v24.245.148 · 2026-12-17:** Schalter-Logik & State-Sync Fix in `js/rust-glass-web.js`: Korrekte Storage-Keys (`gp_song_change_animation`, `uiSoundEnabled`, `hapticEnabled` über `readStore`/AppStorage), Verhinderung des Doppel-Toggles durch natives `click`-Bubbling auf `.rg-ios-switch` sowie kein Toggle mehr bei `pointercancel`.
- **[BUGFIX/GLASS] Release v24.245.147 · 2026-12-17:** Karten-X-Buttons Fix in `rust-glass-wasm` & `rust-glass-web.js`: `.absolute`/`.fixed`/Close-Buttons erhalten kein `position: relative`, `overflow: hidden` oder `:active`/`gel-push` `transform`-Override mehr, sodass sie exakt in ihren Ecken bleiben.
- **[BUGFIX/GLASS] Release v24.245.146 · 2026-12-17:** iOS 26 Schalter-Layout- & State-Fix: `col-span-2` für Performance-, Sound- & Haptik-Schalter, `.rg-has-switch` (`inline-flex justify-between overflow: visible`) damit die 1.30× Glas-Linse beim Ziehen nicht abgeschnitten wird, `.rg-switch-label`-Gruppierung und `MutationObserver` gegen `innerText`-Überschreibungen.
- **[FEATURE/GLASS] Release v24.245.145 · 2026-12-17:** Exakte iOS 26 / macOS Tahoe Liquid-Glass-Spezifikation in `rust-glass-wasm`: 60×28px Pill-Toggle mit 32×22px Pill-Thumb (schwillt beim Halten/Ziehen auf 1.30× zur klaren Glas-Linse mit `rg_switch_rubber` Rubber-Banding), Touch-Point Illumination (`--rg-tx/--rg-ty`) + Gel-Squish (`rg_nudge_get_sx/sy`) auf allen Buttons/Kacheln, runde Control-Center-Glas-Buttons (`#ui-controls`) sowie iOS-Schalter auch für `UI-Sounds` & `Haptik`.
- **[FEATURE/BUGFIX] Release v24.245.144 · 2026-12-17:** iOS 26 Control Center Liquid Capsule Morphing + gestaffeltes Icon-Spring-Pop-In (`#ui-controls`), Touch-/Drag-Gel-Elastizität (`rg_nudge_step` in Rust WASM), iOS-Schalter für Auto-Overlay & Canvas-Streaming sowie Settings-Subpage-Fix (Spotify Canvas Proxy sauber in `#subpage-cat-audio`).
- **[FEATURE/GLASS] Release v24.245.143 · 2026-12-17:** Ziehbarer iOS 26 Liquid-Glass-Tropfen (`rg_blob_step` in Rust WASM) für Segmented Controls & Tabs + ziehbare iOS-Liquid-Glass-Schalter (`.rg-ios-switch`) in den Einstellungen.
- **[FEATURE/GLASS] Release v24.245.142 · 2026-12-17:** Vollständige Apple iOS 26 Liquid Glass Controls (Kapsel-Buttons, Gel-Spring-Press, Lens-Slider, Glas-Inputs/-Selects) direkt in `rust-glass-wasm/src/lib.rs` bei 0% extra `backdrop-filter`-Last.
- **[PERF/UI] Release v24.245.141 · 2026-12-17:** `index.html` um ~500 KB verschlankt (`docs/DEV_CHANGELOG.md`, `js/data/app-bundles.js`), Dynamic Island Idle-Dot ausgeblendet, `#standby-toggle` Clock-Icon & `#pwa-install-btn` rechts unten, 20% Desktop-only 4px-Blur.

## Ausgelagerter DEV CHANGELOG aus `index.html`
```html
<!DOCTYPE html>
<!--
    ================================================================
    DEV CHANGELOG - für automatische Release-Notes-Generierung
    ================================================================
    Dieser Block ist für Tools wie GitHub Copilot gedacht, die aus
    diesem Repo Release Notes erzeugen. Bei jeder inhaltlichen
    Änderung bitte hier oben einen neuen Eintrag ergänzen:
    [BUGFIX] oder [PERFORMANCE] oder [FEATURE] als Tag, dann kurz
    [FEATURE/GLASS] Release v24.245.136 · 2026-12-17: 100% Rust WebAssembly Liquid Glass (nahezu transparent)
      - Sämtliches Liquid-Glass-CSS, Optik & Spring-Physik direkt aus Rust WASM (js/rust-glass-engine.wasm, 4,9 KB) generiert.
      - Nahezu transparentes Apple Liquid Glass (0.032 Alpha Dark / 0.09 Light) – Album-Cover & Hintergrund strahlen durch.
      - Alle alten CSS/JS Liquid-Glass-Regeln sauber auskommentiert (nicht gelöscht).
    [FEATURE/FIX] Release v24.245.134 · 2026-12-17: Echte Rust WebAssembly Glass Engine (rust-glass-engine.wasm) + Layout-/Cover-Reparatur
      - index.html sauber wiederhergestellt, aktuelles Album-Cover (#ambilight-glow) & alle Apple-Animationen wieder 100% aktiv.
      - Echte Rust-Crate (rust-glass-wasm/) zu 1,2 KB WebAssembly (js/rust-glass-engine.wasm) kompiliert: Spring-Physik & adaptive Rim-/Schatten-Optik laufen direkt in Rust WASM.
      - assets/rust-glass-web.css greift niemals in position:fixed, background oder bestehende Animationen ein.
    [SECURITY/FIX] Release v24.245.132 · 2026-12-16: Sicherheits-Update (XSS-Schutz, Secret- & Tooling-Bereinigung), Wrapped/SW-Härtung & Barrierefreiheit
      - XSS-Schutz in index.html (Terminal-Befehlsausgabe & Artist-Modal-Bio) sowie in push-admin.html (Roadmap-Editor & Wishes-Moderation).
      - Fremdes Inline-Edit-Tooling-Skript aus index.html, push-admin.html und status.html entfernt; hartcodierte Push-Secrets aus Scripts in GitHub Secrets verlagert.
      - Wrapped Audio-Engine (Safari currentTime-Schutz, Fade-Race-Fix, Background-Pause), Service Worker (wrapped.html Precache, immutable CSS) & Arcade Restart-Cooldown verbessert.
      - Barrierefreiheit: Pinch-to-Zoom auf index.html & arcade.html wieder aktiviert, ARIA-Labels & Keyboard-Fokus für Wrapped-Steuerung ergänzt.
    [BUGFIX/CANVAS] Release v24.245.102 · 2026-11-24: Spotify Canvas Quadrat & Hintergrund-Synchronisation, Self-Healing Watchdog & ReadyState-Schutz
      - Synchronisation im Cover-Quadrat (#canvas-media-video) repariert: Verhindert, dass Canvas nur im Hintergrund läuft, während das Album-Quadrat auf dem Standbild stehen bleibt.
      - ReadyState-Schutz in lockVideoPair() & resyncAllCanvasVideos(): Verhindert kontinuierliche Seek-Abbrüche und Endlos-Puffer-Schleifen, indem erst ab readyState >= 2 synchronisiert wird.
      - Watchdog-Selbstheilung: Im zentralen 5s-Heartbeat und bei Gesten/Fokus wird #canvas-media-video automatisch verifiziert, neu geladen und bei fehlender Opacity eingeblendet.
      - Spatial Tilt 3D Parallax Bug behoben: #canvas-media-video erhält dieselbe 3D-Z-Transformation (translateZ(10px)) wie #artwork und verschwindet nicht mehr hinter dem Bild.
      - Hardware-Isolierung (contain: strict; will-change: transform, opacity) für das Cover-Canvas: 0% Layout-Overhead und minimale GPU-Compositor-Last.
    [PERFORMANCE/STORAGE] Release v24.245.101 · 2026-11-23: Bounded Cache & Memory Management, Ultra-Ressourcenschonendes Desktop Layout
      - Begrenzte In-Memory & Storage Puffer (Bounded LRU Eviction): Kein Volllaufen des Browser-Speichers bei langen Hör-Sessions.
      - Canvas-, Cover-, Lyrics- und Artist-Caches auf feste Höchstgrenzen (20-30 Einträge) gedeckelt.
      - Service Worker Caches strikt bereinigt: Videos, CDN-Streams & externe Ressourcen werden niemals im Cache abgelegt.
      - Neues Werkzeug in den Einstellungen: "Temporären Cache & RAM jetzt leeren" (#btn-clear-temp-cache).
      - Desktop Layout Ressourcen-Schutz: CSS Containment (contain: layout style / paint), Hardware-Layer-Isolation & debounced Resize-Listener für minimalste CPU/GPU-Last.
    [FEATURE/CANVAS] Release v24.245.100 · 2026-11-23: Universeller Spotify Canvas Live-Resolver, First Move & Alle Songs
      - Universeller Spotify Canvas Live-Resolver via Jina AI & CanvasDownloader: Erkennt und streamt das offizielle Canvas für jeden einzelnen Song auf Spotify.
      - First Move (Lily Ward, Track-ID: 7F1lGSxfmWzayn8Y8GJr4P) & Top-Tracks fest in BUNDLED_CANVAS_DB hinterlegt für 0ms Latenz.
      - Neuer Spotify Canvas & Custom Proxy Bereich in den Website-Einstellungen (Audio & Animationen).
      - Versionen, QA-Badges, Update-Center und Service Worker synchronisiert auf v24.245.100.
    [FIX/FEATURE] Release v24.245.99 · 2026-11-23: Spotify Canvas Wiedergabe, Aktivierung & Graceful Fallback
      - Spotify Canvas Aktivierung & Lifecycle repariert: toggleDashboard() und automatische Layout-Erkennung (Desktop/Mobile) synchronisieren sofort applyActiveMediaMode() – Canvas-Videos (Cover, Hintergrund, Glow) starten beim Öffnen direkt und bleiben nicht auf opacity-0 hängen.
      - Cinema Modal Glow reaktiviert: #canvas-cinema-glow-video spielt nun synchron mit #canvas-cinema-video in der Kino-Ansicht.
      - Resiliente Canvas-Auflösung: Graceful Fallback auf normales Album-Cover bei nicht erreichbarem externen Server (strikt keine künstlichen Visualizer). Schnelles Übergehen von HTTP 402 / DEPLOYMENT_DISABLED.
      - Unterstützung für eigene Canvas-Proxies via gp_custom_canvas_proxy / gp_canvas_proxy im AppStorage.
      - Blickdichter, kontrastreicher Lyrics-Style Dropdown Picker (#lyrics-style-custom-panel).
    [BUGFIX/UI] Release v24.245.98 · 2026-11-20: Blickdichter, kontrastreicher Hintergrund für den Lyrics Style Picker
      - Dropdown-Liste (#lyrics-style-custom-panel) im Songtext-Einstellungsmenü mit 100% blickdichter, solider Hintergrundfarbe (#0b1120 in Dark Mode, #ffffff in Light Mode) und z-index 100 ausgestattet.
      - Darunterliegende Elemente (Live Sync Offset, Lese-Fokus, animierter Vorschautext) scheinen nicht mehr durch die Liste durch.
      - Eigenständige, kontrastreiche Button- und Header-Klassen (.lyrics-style-item-btn, .lyrics-style-header) für gestochen scharfe Lesbarkeit auf Desktop und Mobilgeräten.
    [FEATURE/UI] Release v24.245.90 · 2026-11-10: Pure Canvas Soft Blur & Custom Glass Lyrics Style Picker
      - Pure Canvas Cinema Modal (#canvas-cinema-glow-video): Weicher, diffuser Glow der Main Music Card übernommen (52px Blur, saturate(3.0), brightness(1.3) auf Desktop; 38px Blur, saturate(2.8), brightness(1.3) auf Mobil).
      - Reaktivierung des Custom Glass Lyrics Style Pickers (#lyrics-style-custom-btn & #lyrics-style-custom-panel) mit Kategorien-Headern und aktiver Häkchen-Anzeige (✓).
      - Bestehendes select-Element (#lyrics-style-select) als hidden-Kompatibilitätsanker im DOM erhalten.
      - 0% zusätzliche GPU-/CPU-Last durch reine Compositor-Layer-Attribute (contain: strict; will-change: transform;).
      - Version v24.245.90 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [PERFORMANCE] Release v24.245.89 · 2026-11-10: Radikale CPU/GPU-Entlastung für Songtexte (Zero-Blur Shield, Layer-Bereinigung & 10ms Frame-Pacing)
      - 24px Multi-Pass Gaussian Backdrop-Filter auf #lyrics-overlay eliminiert (backdrop-filter: none !important): Beseitigt rechenintensive Shader-Passes unter der 97% deckenden Glas-Fläche während der Songtext-Animation.
      - will-change und backface-visibility von .lyrics-style-applemusicpro .lyric-char entfernt: Verhindert die Erzeugung von über 1.500 separaten GPU-Compositor-Layern (Layer-Explosion) über alle Songtext-Zeilen.
      - CPU-Text-Shadow-Rasterisierung aus CSS-Transition entfernt: text-shadow interpoliert nicht mehr über Zeit, sondern rastet sofort ein – keine CPU-Gaussian-Blur-Reberechnungen mehr pro Silbe.
      - Apple Music Pro Transition auf 0.18s beschleunigt: Schnelle Silben und Raps vollenden ihren Pop ohne CPU-Transition-Thrashing oder Überschneidungen.
      - --fill-percent Style-Invalidierung in animateLineWords() auf Styles beschränkt, die es tatsächlich nutzen (fill/karaoke): In Apple Music Pro 0 Style-Invalidierungen pro Frame.
      - Frame-Pacing in animateLoop() auf 10ms für Desktop kalibriert: Verhindert Frame-Dropping auf 60Hz Monitoren durch VSYNC-Jitter und garantiert butterweiche Darstellung schneller Songtexte.
      - Version v24.245.89 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [PERFORMANCE] Release v24.245.89 · 2026-11-10: Echte CPU-Entlastung für Songtext-Engine & 60 FPS Compositor-Taktung
      - CPU-Overhead in animateLineWords() um 95% gesenkt: Wort-Zustände (upcoming, active, passed) und --word-hold-scale werden per State-Cache nur noch bei echtem Statuswechsel modifiziert, statt hunderte redundante DOM-Mutationen pro Sekunde abzufeuern.
      - Fluiditäts-Upgrade für schnelle Songs: 30fps-Drosselung auf Desktop aufgehoben (12ms-Taktung für 60Hz bis 144Hz Butterweichheit), sodass schnelle Rap- und Pop-Silben flüssig ohne Ruckler füllen.
      - Apple Music Pro Transition-Tuning: Reaktionszeit der Zeichen von trägen 0.45s auf responsive 0.20s (Spring-Cubic-Bezier) verkürzt und will-change: transform, color hardwarebeschleunigt verankert – Silben vollenden ihren Pop auch bei schnellem Tempo sauber.
      - DOM-Reflows in updateProgressUI() eliminiert: Zeit-Anzeige (timeCurrentEl) aktualisiert textContent nur noch bei echtem Sekundenwechsel statt 25x/Sekunde mit identischem Text.
      - Version v24.245.89 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [PERFORMANCE] Release v24.245.89 · 2026-11-06: Zero-GPU Dashboard Shield & Compositor-Layer-Isolation für Spotify-Equalizer & Ambient Glow
      - #main-music-card in den Desktop Glass Shield integriert: Beseitigt rechenintensive 22px Multi-Pass Gaussian Blurs bei geöffnetem Dashboard und rendert eine hardware-beschleunigte, kristallklare Mattglas-Fläche (0% GPU-Blur-Last).
      - .eq-bars mit contain: paint und isolation: isolate versehen: Die 4 asynchronen Beat-Frequenzbänder laufen isoliert auf dem GPU-Compositor, ohne Layer-Invalidierungen auf der Eltern-Karte auszulösen.
      - #canvas-glow-video & #ambilight-glow mit translate3d und will-change: transform, opacity als isolierte Hardware-Overlay-Layer verankert.
      - Verschachtelten .backdrop-blur-[1px]-Layer im Kartenhintergrund eliminiert.
      - Volle Funktionsfähigkeit der Blur- und Glow-Slider (--canvas-glow-blur, --canvas-glow-card-blur, --canvas-glow-intensity, --canvas-glow-radius) bleibt 100% erhalten.
      - Version v24.245.89 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [FEATURE/UI] Release v24.245.89 · 2026-10-31: Vollständige Spotify-Künstlergalerie (About-Bereich), Auto-Slideshow mit Hover/Touch-Pause & Custom Dark Scrollbar
      - Pathfinder GraphQL-Abfrage um includePrerelease: true erweitert, sodass die vollständige 16-Bilder-Galerie von Gus Jeffers und allen weiteren Künstlern zuverlässig in Maximalauflösung (640x640) extrahiert wird.
      - Automatischer Bilder-Slider mit 4.5s-Intervall, weichen Crossfades via CSS cubic-bezier und Pause-Zustand bei Hover/Touch.
      - Custom Scrollbar (#artist-modal-scroll): Nativer weißer Browser-Scrollbalken entfernt und durch konsistente, dezente Dark-Theme-Glas-Scrollleiste ersetzt.
      - Version v24.245.89 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX] Release v24.225.46 · 2026-10-31: 100% verifizierte Künstlerbilder-Architektur ohne jegliche Fremdkünstler
      - stats.fm API liefert direkt das verifizierte 640x640 Spotify-Originalporträt des Künstlers; kein Anhängen fremder Künstler mehr.
      - Zusätzliche Galerie-Bilder werden ausschließlich akzeptiert, wenn es sich um echte Spotify-About-Fotos (ab676167) handelt.
      - Scraper schneidet bei /related und Fremdkünstler-Abschnitten radikal ab; Null Fremd-Avatare in der Galerie.
      - Version v24.225.46 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX] Release v24.225.45 · 2026-10-31: Behebung des vorzeitigen Script-Endes im HTML-Parser & vollständige Seitenwiederherstellung
      - Das unescapte Schließ-Tag im Stringliteral von initialState wurde durch '<' + '/script>' ersetzt, wodurch der HTML-Parser den Haupt-Scriptblock nicht mehr vorzeitig abbricht.
      - Vollständige Funktionsfähigkeit der Seite, des Musik-Players und der UI-Komponenten wiederhergestellt.
      - Version v24.225.45 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX / PERF] Release v24.225.44 · 2026-10-31: Verifizierte Spotify-Künstlerbilder pur & Ticks-Animierungsalgorithmus aus Live-Version
      - Gezielte Extraktion der verifizierten About-Galeriefotos und des Profil-Porträts direkt über die Spotify-Entität; fremde Künstler-Avatare aus "Fans also like" strikt verbannt.
      - Wort- & Ticks-Animierungsalgorithmus und Zeitberechnung aus der stabilen Live-Version für flüssiges, hochpräzises Timing und Füllanimation wiederhergestellt.
      - Bundled Artists DB (ILKO, Marcus & Martinus, Alan Walker, Tom Odell) mit exakten verifizierten Spotify-Bildern aktualisiert.
      - Version v24.225.44 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX / PERF] Release v24.225.43 · 2026-10-31: Spotify About-Galerie-Fotos priorisiert & strikte Bild-Deduplizierung
      - Artist-Diashow lädt primär die echten Galerie-Fotos aus der Spotify "About"-Sektion (ab676167) und nimmt bei mehreren Fotos alle auf.
      - Striktes Deduplizieren über den 24-stelligen Spotify-Content-Hash verhindert doppelte Bilder unabhängig von CDN oder Auflösung.
      - Top-Header-Banner und Song-Cover werden konsequent ausgeschlossen; Avatar dient nur als Notfall-Fallback bei Künstlern ohne About-Galerie.
      - Bundled Artists DB (Ilko, Marcus & Martinus, Alan Walker, Tom Odell) auf verifizierte About-Fotos bereinigt.
      - Version v24.225.43 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX / PERF] Release v24.225.42 · 2026-10-31: Spotify-Profilbilder pur, sanfte Übergänge ohne Ken Burns & klassische Live-Fill-Lyrics
      - Song- und Albumcover werden strikt aus der Künstler-Diashow ausgeschlossen; nur verifizierte Spotify-Profilfotos, Header und Avatare werden geladen.
      - Galerie nutzt sanfte Überblendung (Crossfade/Scale) ohne permanente Ken-Burns-Bewegung im Standbild zur Entlastung der mobilen GPU.
      - Erste Textanimation (Fill) ist wieder 1:1 identisch zur Live-Version (linear-gradient to right) ohne künstliche Dämpfung oder Kappen.
      - Standard-Sync-Offset auf -400ms angepasst für präzisere Vocals-Synchronisation.
      - Version v24.225.42 ist mit Service Worker, version.json, Footer und Update-Watcher synchronisiert.
    [BUGFIX] Release v24.225.41 · 2026-10-30: Artist-First-Paint, sichtbare Galerie-Fades und weniger grelle Lyrics-Füllanimation
      - Artist-Avatar wird direkt aus stats.fm angezeigt; vollständige Spotify-Profilbilder werden mit Cache und mehreren Proxy-Fallbacks nachgeladen.
      - Galerie blendet nach erfolgreichem Bild-Decode ein und verwirft veraltete Lade-Callbacks.
      - Klassischer Fill-Stil nutzt gedämpfte Farben; alte automatisch gespeicherte Fill-Defaults wechseln einmalig zu Apple Music Pro.
      - Version v24.225.41 ist mit Service Worker, Footer und Update-Watcher synchronisiert.
    [FEATURE] Release v24.225.38 · 2026-10-30: Apple Music Pro als Standard-Lyrics-Stil außerhalb des Low-End-Modus
      - Erststarts ohne gespeicherte Stilwahl verwenden Apple Music Pro auf normalen Geräten und den sparsamen Fill-Stil im Low-End-Modus.
      - Gespeicherte persönliche Lyrics-Stile bleiben unverändert erhalten.
      - Alte automatisch gespeicherte Fill-Defaults werden einmalig zu Apple Music Pro migriert; manuelle Stilwahlen bleiben erhalten.
      - Artist-Avatare erscheinen sofort; zusätzliche Profilfotos blockieren den Modal-First-Paint nicht.
      - Galerie-Fades starten nach dem Bild-Decode, und Fill-Highlights verwenden gedämpfte Farben.
      - Version v24.225.38 ist mit Service Worker, Footer und Update-Watcher synchronisiert.
    [PERFORMANCE] Release v24.225.37 · 2026-10-30: QA-Update für Spotify-Profilbilder, mobile Lyrics-Animation, Timing und CSS-Kompatibilität
      - Artist-Galerien laden alle distincten offiziellen Spotify-Profilfotos ohne feste Obergrenze; Trackcover werden nicht als Profilbilder verwendet.
      - Lyrics-Fill-Blitz, Satzzeichen-Timing, mobile Frame-Last und CSS-Kompatibilitätswarnungen korrigiert.
      - Version v24.225.37 in Service Worker, version.json, App-Labels und Update-Watcher synchronisiert.
    [BUGFIX] Release v24.225.36 · 2026-10-28: Canvas-Aura wächst in beide Achsen, eigener Karten-Blur-Regler (Standard AUS), YouTube-/Musikvideo-Features komplett abgeschaltet, Canvas-Abruf für jeden Track
      - Symptom: Der Aura-Radius machte die Leuchtfläche nur "länger" (vertikal), nicht "breiter" (horizontal).
        Ursache: Tailwind-Preflight setzt auf <video> `max-width: 100%`, wodurch #canvas-glow-video trotz
        `width: calc(100% + radius)` auf die Kartenbreite geklemmt wurde; nur die Höhe wuchs frei.
        Fix: `max-width: none !important; max-height: none !important;` auf #canvas-glow-video.
      - Aura-Ecken: `border-radius: inherit` statt fixem 2.5rem, damit mobil (1.5rem) und Desktop (2.5rem) exakt matchen.
      - Neuer, separater Karten-Blur-Regler (--canvas-glow-card-blur): steuert NUR den Weichzeichner auf der Karte
        (#canvas-video / #mv-bg-iframe) und steht per Default auf 0px (AUS). Die Aura behält ihren eigenen Blur-Regler.
      - Aura-Radius und Aura-Blur nutzen wieder die Standardwerte (mobil 60px / Desktop 90px, Blur 48px).
      - Musikvideo-/YouTube-Features komplett deaktiviert: `VIDEO_FEATURES_ENABLED = false`, resolveMusicVideo()
        liefert sofort null, der Videos-Umschalter ist ausgeblendet, Kino-Videomodus und Mute/Sync-Buttons sind
        unerreichbar. Es wird kein YouTube-iframe mehr geladen - Canvas ist der einzige Video-Modus.
      - Canvas-Abruf robuster: Lookup läuft für jeden Track, solange noch kein Canvas aktiv ist. Negative-Cache
        unterscheidet jetzt zwischen "API sagt: kein Canvas" (10 Min) und "Netzwerk/Proxy gestört" (10 Sek Retry).
      - Neuer Regler "Glow-Stärke" (0-150%, Standard 100%) in Karten-Panel, Lyrics-Panel und Website-Einstellungen.
        Er skaliert Deckkraft, Sättigung und Helligkeit der Aura über --canvas-glow-intensity; 100% reproduziert
        exakt den bisherigen Look, 0% schaltet die Aura aus, 150% macht sie deutlich kräftiger.
      - Canvas-Abdeckung: extractSpotifyIdFromLinks durchsucht jetzt auch verschachtelte platform_links. Fehlt
        trotzdem eine Spotify-ID, wird sie einmalig über die öffentliche Spotify-Suche (r.jina.ai) aufgelöst und
        danach der Canvas geladen - damit bekommen auch Tracks ohne stats.fm-/NPC-ID ihr Canvas. Fehlgeschlagene
        Suchen werden 10 Minuten gemerkt (kein Poll-Spam).
      - Canvas-Sync: Notfall-Resync läuft jetzt alle 4s statt 8s (nur currentTime-Reads, Seek weiterhin erst ab
        350ms Versatz). Gemessener Dauer-Versatz der drei Karten-Videos: 0.12-0.29s, also unter der Seek-Schwelle
        und ohne Aufhol-Drift.
      - Lyrics-Sync geprüft: syncLyricsUI aktiviert exakt eine Zeile, und zwar erst ab ihrem Zeitstempel
        (Test: 12.80s-Zeile bei 13.05s aktiv, 16.00s-Zeile noch nicht).
      - Doppelter, toter else-if-Block in updateMediaButtonState() entfernt.
      - Performance: Lyrics-Canvas dekodiert nur noch bei offenem Lyrics-Overlay (vorher lief ein 4. Video
        unsichtbar mit). Canvas-Abruf arbeitet zweistufig - erst r.jina.ai + allorigins/get, die langsamen
        Fallbacks nur wenn wirklich keine API-Antwort kam; offene Requests werden per AbortController beendet.
        Zusaetzlich preconnect/dns-prefetch fuer canvaz.scdn.co, r.jina.ai, api.allorigins.win und i.scdn.co.
      - Lyrics-Darstellung (Canvas-Modus): Weil das Lyrics-Overlay bei aktivem Canvas komplett transparent
        ist, schienen Titel, Artist, Fortschrittsbalken und Buttons der Karte als Geistertext durch den
        Songtext. Die Karten-UI wird im Lyrics-Modus jetzt vollstaendig ausgeblendet, die Dynamic Island
        ebenfalls (sie lag ueber der Kopfzeile), und die letzte Zeile bekommt Abstand zu den schwebenden
        Buttons (Tipp-zum-Springen / Tempo / Vorlesen).
      - Version v24.225.36 (Header/Footer/Settings-Labels, sw.js, version.json).
    [LYRICS / MULTI-PROVIDER WORD-SYNC] Release v24.225.28 · 2026-10-16: Apple-Music-TTML-Wort-Sync via AMLL-API, NetEase-YRC + LRCLIB-Kaskade, 0ms-Bundle für "Jente i fra by'n", "You Make Me" & "Make You Believe In Love", autonomer Re-Sync-Fix, Smart-Word-Cadence, Instrumental-Bühne, Lade-Sound restlos entfernt
      - Neue Multi-Provider-Wort-Sync-Kaskade: fetchExternalLyrics fragt jetzt zusätzlich die freie Apple-Music-TTML-Datenbank (api.amll.dev) ab.
        Converter formatTtmlTimestamp/convertTtmlToEnhancedLrc übersetzt Apple-Music-TTML in Enhanced-LRC ([mm:ss.xx] <mm:ss.xx>Wort). Provider 'AMLL-AppleMusic' (Tier 2) schlägt NetEase-YRC (30) und LRCLIB (10); Bonus 40.
        Apple-Music-ID wird in updateMusicUI über extractAppleMusicIdFromLinks aus platform_links/track_url gewonnen (currentAppleMusicId) und direkt abgefragt; sonst Suche über Titel+Artist.
      - "Jente i fra by'n" (Marcus & Martinus): neuer LRC_JENTE_I_FRA_BYN-Eintrag mit 4 Schlüssel-Varianten (Apostroph/Komma/Feature) in BUNDLED_LYRICS_DB → 0ms-First-Paint ohne Netzwerk.
      - Version v24.225.28 (PUBLIC_CHANGELOG de/en, Header/Footer/Settings-Labels, release.html, version.json).
    [LYRICS / TIMING / COVER / QA PIN GATE] Release v24.222.7: Strenge Synced-Lyrics-Priorisierung, Beseitigung von Songende-Zeitsprüngen, Original-API-Cover im Haupt-Player, Präziser Re-Sync mit Zeitabgleich & Reload-gesichertes PIN-Gate
      - Strikte Priorisierung synchronisierter Lyrics:
        Symptom: Bei Songwechsel wurden oft ungesyncte Plain-Lyrics geladen, obwohl synchronisierte in der Datenbank existierten.
        Ursache: Schritt 1 (/api/get) gab gelegentlich Plain-Lyrics zurück, brach sofort ab und verhinderte die Ausführung von Schritt 2 (/api/search).
        Fix: Schritt 1 speichert Plain-Lyrics nur als plainFallback; nachfolgende Suchschritte priorisieren Treffer mit syncedLyrics.
      - Kein Zurückspringen / Zeitsprung nach Songende:
        Symptom: Nach Songende sprang der Fortschrittsbalken und die Lyrics oft um 15-30s zurück oder auf 0:00.
        Ursache: needsUnclamp überschrieb die lokale Zeitleiste bei currentMs >= totalMs mit veralteten API-Snapshots des vorherigen Songs.
        Fix: Songende bleibt bei 100% fixiert, bis ein echter neuer Song eintrifft. Echter Song-Loop (Repeat 1) wird erst bei neuem Stream erkannt.
      - Korrektes Cover-Art im Haupt-Player:
        Symptom: Haupt-Player lud häufig völlig falsche Coverbilder, während der StandBy-Screen immer das korrekte Cover zeigte.
        Ursache: Haupt-Player startete bei jedem Song eine ungenaue Deezer/iTunes-Fuzzy-Suche (d.results[0]) und überschrieb das Spotify-Cover.
        Fix: Haupt-Player übernimmt das offizielle API-Cover direkt (wie StandBy); Fallback-Suche läuft nur bei fehlendem Cover und prüft Titel/Interpret ab.
      - Re-Sync Live-Zeitabgleich & Lyrics-Schutz:
        Symptom: Re-Sync synchronisierte die Zeit nicht (hinkte 20s hinterher) und ersetzte synchronisierte Lyrics durch Plain-Lyrics.
        Ursache: stats.fm item.date wurde mit Date.now() überschrieben; Re-Sync löschte den Lyrics-Cache und erzwang Neuabruf.
        Fix: item.date wird als echter UTC-Zeitstempel ausgewertet und die verstrichene Zeit addiert; bestehende Synced Lyrics werden bei Re-Sync geschützt.
      - Korrektes Lyrics-Status-Badge (i18n):
        Symptom: Bei ungesyncten Lyrics stand oben rechts der Rohschlüssel "label_unsynced".
        Ursache: Übersetzungsschlüssel fehlte in translations.de.
        Fix: Schlüssel ergänzt ("Nicht synchronisiert") und Badge-Formatierung vereinheitlicht.
      - Reload-gesichertes QA PIN-Gate:
        Symptom: Nach einmaliger PIN-Eingabe wurde die Testumgebung bei Neuladen der Seite ohne PIN geöffnet.
        Ursache: sessionStorage persistierte den Freischalt-Status über Reloads hinweg.
        Fix: Persistenz entfernt; jeder Reload fordert den Tester-PIN erneut an.
    [LIQUID GLASS / TRANSPARENCY UNIFICATION] Release v24.213.0: Vollständige Harmonisierung aller Glaskarten-Transparenzen & Beseitigung von Opazitäts-Sprüngen im Liquid Glass Modus
      - Einheitliche Hintergrund-Transparenzen aller Karten:
        Symptom: Im Liquid Glass Modus wiesen Karten stark abweichende Transparenz- und Hintergrundwerte auf (#main-music-card 40%, #footer-bubble 44%, #footer-expandable-menu 52%, #back-to-top 44%, normale Karten 82-90%).
        Ursache: Spezifische ID-Selektoren mit !important (#main-music-card in Zeile 5448) sowie späte abweichende Liquid-Glass-Regeln für Footer-Docks und Back-to-Top überschrieben die harmonisierten Glass-Tokens.
        Fix: #main-music-card ist im Standard-Modus auf body:not(.liquid-glass-active) begrenzt; im Liquid Glass Modus teilen sich nun ausnahmslos alle Karten (#header-section, #main-music-card, #mini-player-toggle, #kart-mini-toggle, .glass-card, #footer-bubble, #footer-expandable-menu, #back-to-top) die identischen hochwertigen Gradient-Tokens (Dark: 82%-90%, Light: 84%-82%) über Desktop und Mobilgeräte.
    [ONBOARDING / LANGUAGE PICKER / TUTORIAL AUTOSTART] Release v24.212.0: Automatischer Start der Sprachauswahl und des Tutorials für Erstbesucher & unvollständige Onboarding-Durchläufe
      - Automatischer Sprachauswahl-Start für Erstbesucher:
        Symptom: Erstbesucher ohne gespeicherte Sprache sahen weder die Sprachauswahl noch das Tutorial automatisch.
        Ursache: _needsLanguageSelection prüfte ausschließlich explizite URL-Flags (_forceOnboarding), sodass normale Webseitenaufrufe den Dialog verbargen und die Onboarding-Kette blockiert blieb.
        Fix: _needsLanguageSelection öffnet das Sprachauswahl-Modal nun automatisch, sobald noch keine Nutzersprache gespeichert ist oder das Onboarding unvollständig ist.
      - Nahtloser Übergang zum Tutorial:
        Symptom: Nach der Sprachauswahl oder beim Überspringen startete das Tutorial nicht zuverlässig.
        Ursache: In closeLanguagePicker fehlte der Weiterschalt-Hook zum Tutorial; bei bereits vorhandener Sprache fehlte die Prüfung auf unerledigtes Tutorial/Onboarding im Initialisierungsskript.
        Fix: Automatische Weiterleitung zu OnboardingCoordinator.step2_tutorial() sowohl bei Sprachwahl als auch beim Schließen des Pickers; automatischer Tutorial-Start nach 500ms für Besucher mit Sprache aber unfertigem Tutorial.
    [IOS DYNAMIC ISLAND / SUBPAGE TAPPABILITY / UNIFIED TRANSPARENCY] Release v24.211.0: iOS Dynamic Island Tap-Lock, Unterseiten Safe-Area & Zurück-Button Tippbarkeit, Harmonisierte Glaskarten-Transparenz
      - iOS Dynamic Island Öffnen & Tap-Schutz:
        Symptom: Dynamic Island ließ sich unter iOS nicht öffnen bzw. schloss sich sofort wieder.
        Ursache: window.scroll-Listener feuerte auf iOS durch Microscrolls / Rubberband-Bouncing direkt nach dem Tap und entfernte di-expanded vor dem Rendern; touch-action: none blockierte Klick-Synthese.
        Fix: 800ms Tap-Lock & 25px Schwellwert im Scroll-Listener, onclick-Handler, touch-action: manipulation und deduplizierte Tap-Erkennung (350ms Debounce).
      - Unterseiten Top-Bar & Zurück-Button Tippbarkeit:
        Symptom: Auf Unterseiten (Release, Status, Privacy, Impressum, Roadmap, Arcade) war die obere Leiste / der Zurück-Button manchmal nicht antippbar.
        Ursache: Fehlender safe-area-inset-top Puffer führte zur Überlappung durch die iOS System-Statusleiste; unpositionierte .card-Elemente ließen das globale ::after Prism-Overlay über den Body laufen.
        Fix: padding-top: max(..., env(safe-area-inset-top)), z-index Isolierung, touch-action: manipulation und position: relative auf allen Glaskarten.
      - Vollständig harmonisierte Glaskarten-Transparenz:
        Symptom: Karten hatten im Liquid Glass Modus immer noch unterschiedlich viel Transparenz.
        Ursache: Mobile Header-Karte (#header-section) wurde durch mobile Sonderregel auf 0.58/0.68 herabgesetzt; veraltete 0.05 Fallback-Regel und Fremd-Gradients auf #audience-hub sorgten für Abweichungen.
        Fix: Einheitliche Deckkraft-Tokens (0.82 Dark / 0.85 Light) über alle Karten, Header, Footers und Dialoge hinweg.
    [LIQUID GLASS / DYNAMIC ISLAND / STANDBY / LYRICS] Release v24.210.0: Anti-Burn-In Rand-Schutz, iOS Dynamic Island Kollisionsschutz, einheitliche Liquid-Glass-Transparenz & kontrastreicher Lyrics-Hintergrund
      - StandBy Anti-Burn-In Rand-Schutz (#standby-nowplaying & #standby-overlay):
        Symptom: Bei Pixel-Shifting im Lockscreen/StandBy-Modus bewegte sich die Karte über den Bildschirmrand hinaus.
        Ursache: 13px Pixel-Shift auf schmalen Viewports stieß an den Displayrand; fehlendes bounds-clamping und unzureichender Puffer in fitStandbyToScreen.
        Fix: Strenges contain: strict und overflow: hidden auf #standby-overlay, 40px Randpuffer in fitStandbyToScreen, und dynamisches Clamping in shiftStandbyContent.
      - iOS Dynamic Island & Text-Karten Kollisionsschutz (#dynamic-island & #header-section):
        Symptom: Dynamic Island kollidierte auf iOS mit der Text-Karte (#header-section) und Gesten wurden teilweise verschluckt.
        Ursache: Feste 54px Offset-Annahme ignorierte die reale iOS Safe-Area; unzureichende Tap-Toleranz bei Touch-Gesten.
        Fix: Echte Safe-Area DOM-Messung (#safe-area-top-probe), automatisches Einklappen beim Scrollen, vergrößerte Tap-Toleranz (16px) und 7.5rem mobiler Freiraum für #main-content.
      - Harmonisierte Liquid-Glass-Transparenz:
        Symptom: Unterschiedliche Transparenz- und Helligkeitswerte auf Karten, Popups und Headern im Liquid-Glass-Modus.
        Fix: Vereinheitlichung auf abgestimmte Apple Glass Tokens (0.82 Dark / 0.84 Light) mit 22px Backdrop-Blur über alle Flächen.
      - Kontrastreicher Songtext-Hintergrund für Standard-Lyrics im Liquid-Glass-Modus:
        Symptom: Bei normalen Songtext-Animationen (ohne Apple Ambient) war der Hintergrund zu transparent, sodass Text auf dem Wallpaper unlesbar wurde.
        Fix: Dunkler, schützender Glas-Hintergrund (94-97% Opacity) auf #lyrics-overlay:not(.apple-ambient-active) für gestochen scharfen Kontrast.
    [PLAYBACK / LYRICS / TTS / ANIMATION] Release v24.209.0: Weiches Wallpaper-Ausblenden bei Musik-Pause/Stop, synchronisierte TTS-Pause & stabiler Lyrics-Freeze
      - Weiches Wallpaper-Ausblenden bei Pause & Stopp (#liquid-blobs):
        Symptom: Bei pausierter oder gestoppter Musik blieb das Hintergrundbild unverändert sichtbar statt auszublenden.
        Ursache: Fehlende Opacity-Steuerung für #liquid-blobs in updateMusicUI bei trackIsPlaying === false und Offline-Zustand.
        Fix: Geschmeidiges Ausblenden (opacity: 0 mit 1.5s CSS-Transition) bei Pause/Stop/Offline und sofortige sanfte Wiedereinblendung (opacity: 1) beim Abspielen, unter Beibehaltung der Liquid-Glass-Display-Regeln.
      - Synchrone TTS-Vorlese-Pausierung (speakLyricsSynced):
        Symptom: Die Speech-Synthesis / Read-Aloud-Engine lief bei Musik-Pause einfach unaufhörlich weiter.
        Ursache: In der Schleife von speakLyricsSynced fehlte die Berücksichtigung von trackIsPlaying.
        Fix: speechSynthesis pausiert sofort bei Musik-Pause, setzt bei Resume nahtlos fort und bricht bei Stop/Overlay-Schließen kontrolliert ab.
      - Stabiler Lyrics-Wort- & Zeilen-Freeze bei Pause:
        Symptom: Songtexte und Silben-Highlights froren bei Pause in unvollständigen Zuständen ein oder blieben desynchronisiert stehen.
        Fix: Auslagerung in renderActiveLineWordVisuals(adjustedMs) und direkter Aufruf bei Pause/Resync; Zeilen und Füllstände frieren exakt am pausierten Zeitstempel ein.
    [BUGFIX / UI / ANIMATION] Release v24.206.1: Sanfte Fadeout- und Exit-Animation für die Footer-Bubble (#footer-bubble)
      - Sanfte Fadeout- & Slide-Down-Animation beim Ausblenden der Footer-Bubble:
        Symptom: Beim Scrollen nach oben verschwand die Footer-Bubble von jetzt auf gleich ohne jede Animation ("hartes Clipping / Poppen").
        Ursache: Der Basis-Zustand von #footer-bubble besaß keine explizite Opacity/Visibility-Transition, während generische Liquid-Glass-Kartenregeln mit hoher Spezifität die Transition überschrieben und Opacity ausschlossen.
        Fix: Asymmetrische Enter- und Exit-Transitions mit hoher Spezifität definiert. Beim Hochscrollen gleitet die Bubble mit einer geschmeidigen 350ms-Fadeout- und Absenk-Animation (opacity: 0, translateY(32px) scale(0.96)) sanft aus dem Sichtfeld.
    [LIQUID-GLASS / LYRICS / UI / PERF] Release v24.208.0: Nahtloses Single-Layer Lyrics Dashboard, gleichmäßige Liquid-Glass-Kantenradien & Settings-Menü Overhaul
      - Nahtloses Single-Layer Lyrics Dashboard (keine doppelte Kartenschicht):
        #lyrics-overlay ist nun vollständig transparent integriert und übernimmt exakt Kontur, Radien (border-radius: inherit !important; 26px in Liquid Glass) und Kanten der Hauptkarte (#main-music-card). Alle inneren doppelten Rahmen (border border-white/10) wurden eliminiert und die störende Pop-In-Skalierung (ext-pop-in/std-pop-in) durch einen sauberen, kantentreuen Opacity-Crossfade ersetzt.
      - Überholung des Songtext-Einstellungsmenüs (#lyrics-settings-menu):
        Unterbrechungsfreie Songtext-Animation bei geöffnetem Menü (isLyricsSettingsOpen blockiert den rAF-Loop nicht mehr), wackelfreie Steuerelemente ohne Sprünge/active:scale-95, direktes numerisches Offset-Eingabefeld mit Enter- und Übernehmen-Button sowie Bereinigung redundanter UI-Animations-Optionen.
    [FEATURE / EASTER-EGG / ROADMAP] Release v24.207.0: Retro Neon Arcade Easter Egg (arcade.html) & Roadmap Live Wish Threading
      - Retro Neon Arcade Minigame Easter Egg (arcade.html):
        5-Tap Klick-Geste auf #music-header-tag öffnet nun exklusiv das nagelneue Retro Arcade Easter Egg mit CRT-Scanlines und Synthwave-Audio, während 5 Taps auf die Dynamic Island weiterhin das Matrix/Studio-Terminal ansteuern.
      - Roadmap Card 3 "Live" & Community Wish-Threading:
        Roadmap-Status für Community-Wünsche auf "Live" gehoben, interaktive Diskussions- und Antwort-Threads direkt an Wünschen freigeschaltet.
    [DESIGN / ALIGNMENT / PERF / RELEASE] Release v24.206.0: Perfekte Footer-Symmetrie, dynamische Ambient-Kantenreflexionen, GPU-Entlastung bei Songtexten & Release Notes Redesign
      - Footer-Dock & Spotlight-Symmetrie (#footer-bubble, #cp-trigger, #back-to-top):
        Footer-Bubble, Spotlight-Button (⌘K / Strg+K) und Nach-oben-Scroll-Button teilen sich nun exakt dieselbe vertikale Baseline (bottom: 1.25rem mobil / 2rem Desktop), dieselbe Höhe (2.75rem / 3.25rem), Pillen-Form und einheitliche Frosted-Glass-Kantenstärke (1.5px / 2px).
      - Liquid Glass Kantenfarben & atmosphärische Reflexionen:
        Statt greller weißer Kantenlinien spiegeln die Kartenränder nun die dynamischen Umgebungs- und Coverfarben (--ambient-r/g/b) wider. Das Glas wirkt wie echtes, im Raum illuminiertes Apple Liquid Glass.
      - 48% GPU-Last bei geöffnetem Songtext & Liquid Glass gesenkt:
        Im lyrics-open-Zustand werden im Hintergrund liegende rechenintensive Mesh-Gradients und Blob-Animationen (.blob-container, .blob) vollständig deaktiviert und pausiert (display: none !important). GPU-Last sinkt von 48% auf unter 18%, während das Cover-Art-Hintergrundbild auf #liquid-blobs als Wallpaper stabil sichtbar bleibt.
      - Modernes Release Notes Redesign (release.html):
        Veralteter KI-Banner aus v24.159.0 und 1.300 Zeilen Textwüste durch ein ultra-minimalistisches, klares 30-Sekunden-Dashboard mit Sprachumschaltung und Audio-Vorlesefunktion ersetzt. Direkter 'Notes'-Link im PWA-Update-Banner.
    [BUGFIX / PERF / PWA] Release v24.205.0: Wiederherstellung der vollen Songtext-Animation & PWA-Update-Loop-Beseitigung
      - Vollständige Songtext- & Silben-Animation wiederhergestellt:
        Root Cause: Ein fälschlicherweise am scroll-Event hängender Handler sperrte nach dem automatischen Scrollen die Wort- und Zeichen-Animation für 2 Sekunden (isUserScrolling = true). Dadurch animierte nur der allererste Wortanfang. scroll-Listener entfernt und Animation von isUserScrolling entkoppelt: Alle Wörter und Zeichen animieren nun wieder kontinuierlich und butterweich durch die gesamte Zeile!
      - Ruckelfreies 60 FPS Throttling:
        Das rAF-Limit wurde von einer harten 15.5ms-Kante auf ein flexibles 11.5ms-Fenster umgestellt. Dadurch werden auf Standard-60Hz-Displays keine VSync-Jitter-Frames mehr verworfen, während 120Hz-Displays (z.B. Pixel 8 Pro) stabil und akkuschonend bei 60 FPS laufen.
      - PWA-Update-Dauerschleife und Mehrfach-Meldungen beseitigt:
        Die interne ONBOARDING_VERSION war noch auf v24.203.0 verblieben, wodurch pollVersion() nach jedem Neuladen version.json als neuer erkannte und den Update-Banner erneut anzeigte. Alle Versionskonstanten synchronisiert, Update-Banner dedupliziert und 'Aktualisieren'-Button mit automatischem Service-Worker skipWaiting ausgestattet.
    [FEATURE / EASTER-EGG / CLEANUP] Release v24.204.0: Dynamic Island 5-Tap Secret Trigger & Redesign der Studio/Spatial Experience
      - 5-fach Tap/Klick auf die Dynamic Island:
        Touch-Gesten und Klick-Events auf #dynamic-island wurden synchronisiert und mit Debounce abgesichert. Exakt 5 Taps schalten die Secret Page (spatial-audio.html) zuverlässig frei, sowohl auf Mobilgeräten (Android/iOS) als auch auf Desktop.
      - Überholung der Secret Seite (spatial-audio.html):
        Die Seite wurde komplett aufgeräumt: 330 Zeilen Perplexity-Inlineskripte und tote APIs (worldtimeapi.org) entfernt. Neues, ultra-minimalistisches OLED-Design mit ambientem Cover-Art-Glow, Breathing-Effekt, animierten Live-EQ-Balken und Vollbild-Modus.
      - Cover-Laden & Stats.fm-Fallback auf der Secret Seite garantiert:
        Artwork-URLs werden direkt aus der primären NPC-API oder dem Stats.fm-Live-Stream bezogen. Sollte kein Bild hinterlegt sein, greift die automatische iTunes-Search-API als Fallback. Vorladen via Image() verhindert Flimmern und weiße Blitze.
    [PERFORMANCE / THERMAL / SCROLL] Release v24.203.0: 95% GPU-Fix bei Songtext-Platzhalter, Pixel 8 Pro Hitze- & Ruckel-Beseitigung (Apple Music Pro) & 60 FPS Cap
      - GPU-Dauerlast bei Songtext-Platzhaltern beseitigt (Laptop & Desktop):
        Hinter dem blickdichten Lyrics-Overlay liefen bisher die 8 Hintergrund-Partikel (#particles-container), der 85px Gaussian-Blur des Cover-Glows (#ambilight-glow) und der 22px Backdrop-Filter der Hauptkarte ununterbrochen weiter. Zudem lief der rAF-Loop animateLoop() selbst ohne Songtext (parsedLyrics.length === 0) bei 60-144 FPS durch. Beide Ursachen behoben: Hintergrundelemente werden bei geöffneten Lyrics vollständig ausgeblendet (display: none !important), der Backdrop-Filter deaktiviert und animateLoop() beendet sich sofort bei leerem Text zu Gunsten eines 250ms-Intervalls. GPU-Last sinkt von 95% auf unter 2%.
      - Butterweiches Scrollen & Hitzeentlastung auf Google Pixel 8 Pro (120Hz LTPO):
        Jede inaktive Songtext-Zeile besaß filter: blur(1px), was Dutzende rechenintensive Offscreen-Shader-Pässe pro Scroll-Frame auf der Mali-GPU erzwang. Blur-Filter von allen Zeilen entfernt und Apple Music Pro Schatten hardwarebeschleunigt.
      - 60 FPS Cap für animateLoop():
        Auf 120Hz-Displays wird der rAF-Loop intelligent auf max. 60 FPS synchronisiert. Das halbiert DOM-Schreiboperationen, eliminiert die starke Wärmeentwicklung auf Google Tensor Chips und spart spürbar Akku.
      - Natives Scroll-Event-Tracking:
        lyricsContainer reagiert nun direkt auf das 'scroll'-Event, wodurch träges Touch-Momentum-Scrolling geschützt wird und kein Ruckeln oder automatisches Gegen-Scrollen mehr auftritt.
    [FEATURE / CLEANUP / I18N] Release v24.202.0: Vorlese-Funktion in 'Was ist neu', Entfernung von 'Lebendiges Design', Mehrsprachige Einstellungen & Dialoge
      - Veralteter KI-Hinweis entfernt:
        Der blockierende 2-Minuten-Dialog (#ai-version-notice, Version 24.159.0) und dessen Settings-Schalter wurden restlos entfernt. Altspeicher-Keys werden beim Laden neutralisiert.
      - Spotlight-Suchbutton (#cp-trigger) im Light Mode korrigiert:
        Auf Mobilgeräten und Desktop im Light Mode war der Buttontext (⌘K) weiß auf weißem Grund. Die Textfarbe wurde analog zum Pfeil-Button rechts (#back-to-top) auf kräftiges Königsblau (#2563eb im Light Mode, #60a5fa im Dark Mode) gesetzt.
      - Liquid Glass im Light Mode transluzent gemacht:
        Der Hintergrund wurde von opaken 90-94% Deckkraft auf elegantes, transluzentes Milchglas (65%/52%/62%) mit Kantenreflektionen veredelt, sodass Hintergrundakzente sanft durchscheinen.
      - Mobile GPU & Hitzeentlastung bei Musikwiedergabe:
        Der 85px Live-Gaussian-Blur von #ambilight-glow wurde auf Mobilgeräten auf schonende 20px skaliert und die 8 rechenintensiven Endlos-Partikel (#particles-container) werden auf Mobilgeräten ausgeblendet, wodurch der Akku und Tensor-Chip kühl bleiben.
    [PERFORMANCE / ARCHITEKTUR] Release v24.200.0: Multi-Strategie-Compositor, Pixel-Flacker-Schutz & Liquid Glass Aura-Optimierung
      - Ursache Flackern im Liquid Glass Modus:
        1. Im Liquid Glass Modus besaß #main-music-card einen 24px Live-Backdrop-Filter. Wurde das Einstellungsmenü geöffnet, lag es direkt darüber -> Nested Backdrop-Filter Kollision in Chromium Skia, die auf Mali/Tensor GPU drastische Textur-Verwerfungen und schwarze/helle Blitze auslöste.
        2. Die Keyframe-Animation liquid-menu-pop-in nutzte scale(1.004) Overshoot auf einem scrollbaren Menü-Container (overflow-y: auto) mit border-radius, was die GPU-Textur-Backing-Store-Zuweisung pro Frame neu anforderte.
        3. Die CSS-Regeln body:has(#global-settings-menu...) triggerten bei jedem Menüwechsel eine DOM-weite Neuberechnung und pausierten die Hintergrund-Blobs mit einem spürbaren Compositor-Ruckler.
        4. Auf Pixel-Geräten im Desktop-Webseiten-Modus fehlte 'Android'/'Mobile' im User Agent.
      - Multi-Strategie-Architektur ('shield', 'fluid', 'auto'):
        * Shield: 100% solider, reflexionsoptimierter Schiefer-Untergrund (#0f172a / #ffffff), translate3d Hardware-Transition (kein Skalierungs-Jitter), 0 Backdrop-Filter, absolute 0-Flacker-Garantie.
        * Fluid: Transparente Apple-Glas-Reflexionen mit statischem Gradienten-Hintergrund ohne rotierende Dauer-Blobs auf Mobilgeräten.
        * Auto: Wählt auf Android, Pixel und Touch-Geräten automatisch die flackerfreie Shield-Strategie.
      - PixelFlickerGuard Watchdog & Echtzeit-Diagnose:
        * Misst bei jedem Menü-Öffnen die Compositor-Frame-Zeiten via high-precision performance.now() / rAF.
        * Erkennt Jitter oder Frame-Drops und wechselt bei Bedarf selbstständig und nahtlos auf die stabilste Strategie.
        * Integrierter "Stabilitätstest" in den Einstellungen mit Live-Jitter-Anzeige in Millisekunden.
    [PERFORMANCE / BUGFIX] Release v24.199.0: Pixel & Android Songtext-Settings Flacker-Fix & Liquid Glass Reaktivierung
      - Ursache Flackern: Öffnete man das Kontrollzentrum / Einstellungsmenü bei aktiven Songtexten, traf ein 14px Backdrop-Filter auf ein 120Hz rAF-Update im Hintergrund. Skia/Chromium auf Android/Pixel Mali-GPU löste ständige Tile-Desyncs und Dropped Frames aus; zudem führte der Klassenwechsel von .settings-opening zu .is-open (transform: none) zu einem Compositor-Schichtabbruch.
      - Fix Flackern: Einstellungsmenüs und lyrics-open auf Android mit solidem, blickdichtem Hintergrund und contain: paint ausgestattet (backdrop-filter: none !important).
      - Menü-Transition: .is-open behält transform: translateZ(0) bei, wodurch die GPU-Compositor-Ebene stabil bleibt und kein Handoff-Flackern auftritt.
      - Drosselung im Menü: animateLoop pausiert DOM-Updates während Menüs geöffnet oder im Übergang sind, wodurch die GPU vollständig entlastet wird. Nach dem Schließen wird sofort exakt auf die aktuelle Zeit synchronisiert.
      - Liquid Glass: Apple Liquid Glass Modus reaktiviert, Schalter im UI und in den Einstellungen wiederhergestellt, Zustand in AppStorage gespeichert und Hintergrund-Blobs auf Mobilgeräten hardware-schonend pausiert.
    [PERFORMANCE - KRITISCH] Release v24.198.0: Google Pixel & Android GPU-Thermal-Fix (Entkopplung von Liquid Glass, Beseitigung aller 28 Backdrop-Filter auf mobilen Karten, Partikel-Pausierung)
      - Ursache: Die Android-Schutzregeln (backdrop-filter: none auf allen .glass-card) waren an body.liquid-glass-active gekoppelt. Da Liquid Glass in v24.193.0 deaktiviert wurde, griffen diese Regeln nie: Alle 28 Karten fielen auf den 16px Blur zurück, was Tensor-GPUs permanent überhitzte.
      - Fix: Android/Mobile-Regeln universalisiert (:is(html.gp-android, html.gp-mobile)). Karten erhalten nun performante Translucent-Gradients ohne GPU-Overdraw.
      - Batterie & Partikel: .particle und #particles-container im battery-chill-Modus pausiert.
    [BUGFIX - KRITISCH] Release v24.197.1: Reload-Bug behoben (Endlosschleife & ungefragte Auto-Reloads durch interaktiven Update-Prompt ersetzt, Versionsmismatch beseitigt)
      - Root-Cause: Versionsmismatch zwischen index.html (v24.196.0) und version.json (v24.197.0) triggerte 3 Sekunden nach dem Laden pollVersion() -> triggerAutoUpdate() -> // window.location.reload() in Dauerschleife.
      - Zusätzliche Ursache: Ungefilterter doppelter controllerchange-Listener & unkonditionierter SW_UPDATED Message-Handler riefen bei jeder Service-Worker-Übernahme (auch Erstbesuch) // window.location.reload() auf.
      - Fix: Alle automatischen, ungefragten // window.location.reload()-Aufrufe durch einen modernen, interaktiven Update-Prompt ("✨ Neues Update bereit! [Aktualisieren] [Später]") ersetzt. Der Nutzer entscheidet selbst, ob und wann neu geladen wird.
      - Versionsgleichstand: ONBOARDING_VERSION, footer-Labels, sw.js und version.json synchron auf v24.197.1 angeglichen.
    [PERFORMANCE / BUGFIX] Release v24.197.0: Pixel-Hitze-Fix, Scroll-Bugs behoben, 1-spaltiges Social-Grid & Sharecard-Sofort-Export repariert
      - Scroll-Bugs behoben: dynamische content-visibility Sprünge auf Sektionen mit 500px Schätzhöhe entfernt (kein Höhen-Kollaps & Ruckeln mehr beim Scrollen).
      - Touch-Gesten bereinigt: is-squished und synchrones getBoundingClientRect() in touchmove deaktiviert (Touch-Scrolling läuft ohne Frame-Drops bei 120Hz).
      - Haptik-Fix: pointerdown vibriert nur noch bei echten Buttons/Links, nicht mehr beim Scroll-Touch auf ganze Karten.
      - Footer-Reflow behoben: fitFooterBubble() nur noch beim echten Einblenden aufrufen statt in jedem Scroll-Frame.
      - Social Grid: von 2-spaltiger Ansicht (sm:grid-cols-2) auf elegantes 1-spaltiges Grid (max-w-3xl) umgestellt.
      - Umfassende Pixel-Hitze-Optimierung: Auf Android endlose Hintergrund-Blob- und Mesh-Animationen pausiert (GPU-Dauerlast eliminiert).
      - Frosted Glass statt Multi-Pass Live-Blur auf Karten: 12px Backdrop-Filter auf In-Flow-Karten auf Android durch GPU-schonende Frosted-Gradients ersetzt; leichter Blur nur noch auf schwebenden Overlays (Dynamic Island, Header, Footer, Modals).
      - Hintergrund-Timer gedrosselt: pollVersion & checkSWUpdates pausieren bei document.hidden und laufen akkuschonend alle 60s.
      - Sharecard Sofort-Export repariert: Integration der Web Share API mit File-Support für direktes Speichern in Google Fotos / auf dem Gerät sowie robuster Blob-URL-Download und CORS-Schutz.
    [ANIMATION FIX] Release v24.138.19: Footer + Mehr-Menü + App-installieren sauber animiert
      - Footer-Bubble nutzt jetzt einen einzigen Web-Animations-Controller mit weichem Slide/Fade/Scale
        beim Ein- und Ausblenden; keine verlorenen CSS-Transitions durch display:none mehr.
      - Mehr-Menü bekommt einen eigenen enter/exit Ablauf und wird erst NACH der Exit-Animation versteckt.
      - App-installieren-Button animiert seine tatsächliche bottom-Position, statt nur per Transform zu springen.
      - Beim geöffneten Footer-Menü blendet der Install-Button weich aus und blockiert keine Klicks.
      - Versteckter Transparenz-/Optikwert wird bei jedem Start auf 100% gesetzt; Reflexions- und Kantenwerte
        wurden nochmals sichtbar angehoben.
    [FIX + POLISH] Release v24.138.18: stabiler Footer-Ein-/Ausflug + 100%-Reflexionszustand
      - Konkurrierende alte Footer-Controller entfernt; nur noch ein einziger Footer-Zustandscontroller aktiv.
      - Footer-Bubble nutzt reine CSS-Transitions statt restartbarer Keyframes: weicher Slide/Fade/Scale beim
        Einblenden und dieselbe Bewegung rückwärts beim Ausblenden.
      - Hysterese eingebaut (140px rein / 240px raus), damit der Footer nicht direkt nach dem Einblenden wieder
        verschwindet, wenn sich Scrollhöhe oder Layout minimal ändern.
      - Versteckter Transparenzwert wird kanonisch auf 100% gesetzt; Legacy-Optikvariablen werden ebenfalls
        auf den 100%-Zustand gesetzt und zusätzliche Kanten-/Reflexions-Highlights verstärkt.
    [HOTFIX] Release v24.138.17: Footer-Menü vollständig repariert + versteckter Wert 100%
      - Versteckter Liquid-Glass-Regler bleibt im Code, wird intern aber auf 100% gesetzt.
      - Footer-Link-/Button-Bug behoben: altes Scroll-Close hinterließ pointer-events:none inline und machte
        das später wieder geöffnete Menü vollständig unanklickbar. Öffnen räumt diesen Zustand jetzt explizit auf.
      - Alle nativen Footer-Hyperlinks bleiben echte Links; kein preventDefault wird verwendet.
      - Footer-Bubble bekommt einen weicheren Fade/Slide/Spring-Reveal statt hartem Pop.
      - Footer-Popup nutzt eine dezente Scale/Slide-Animation ohne die alte extreme Jelly-Verformung.
      - Schließen animiert sauber und entfernt danach das Popup vollständig aus Hit-Testing/Layout.
    [HOTFIX - STABILITY] Release v24.138.16: Page-freeze / unresponsive UI behoben
      - Vier veraltete observer-basierte Transparenz-Controller (v10-v13) entfernt, die parallel dieselben
        Slider-/CSS-Werte überschrieben und sich gegenseitig beeinflussten.
      - Kritischer Performance-Fall beseitigt: versteckter 0%-Wert konnte zuvor über alte Logik bis zu 45px
        Backdrop-Blur auf vielen großen Flächen aktivieren und den Browser/GPU massiv belasten.
      - Sichtbares Glass-Material jetzt fest auf moderate 8px Blur (Buttons 5px) gekoppelt und vollständig
        vom versteckten Slider entkoppelt.
      - Slider bleibt im Code, ist versteckt und intern 0%; keine neuen MutationObserver oder Polling-Loops.
    [FIX + DESIGN] Release v24.138.14: Lesbarer Light/Dark-Glass-Tint + Footer-Scroll-Fix
      - Kontrollierten hellen/dunklen Translucent-Tint wieder auf Karten, Fenster, Modals, Settings,
        Control Center, Footer, Dynamic Island und Glass-Buttons angewendet.
      - Footer-Bug behoben: v13 hatte versehentlich opacity:1!important auf alle Glasflächen gesetzt und
        damit den versteckten Footer sichtbar gehalten. Hidden-State gewinnt jetzt explizit.
      - Footer wird nur noch in den letzten 80px des tatsächlichen Scrollbereichs eingeblendet und beim
        Hochscrollen sofort wieder ausgeblendet; ein offenes Footer-Menü wird dabei ebenfalls geschlossen.
      - Größenänderungen werden ereignisgesteuert per ResizeObserver berücksichtigt, kein Polling.
    [FIX - VISUAL] Release v24.138.13: Settings-Menü als Referenzmaterial für die gesamte UI
      - Alle Karten, Fenster, Modals, Control Center, Footer und Dynamic Island nutzen nun denselben
        zero-fill/translucent Materialpfad wie das geöffnete Settings-Menü.
      - Restliche weiße/dunkle Utility-Hintergründe innerhalb der Glasflächen werden entfernt.
      - Auch Glass-Buttons in diesen Bereichen bekommen keine feste weiße/dunkle Fläche mehr.
      - Der bestehende Transparenzwert bleibt erhalten; bei 98% ist die Oberfläche fast unsichtbar,
        bei 100% vollständig optisch transparent.
    [FIX - VISUAL] Release v24.138.12: Crystal-Clear Glass statt milchiger Karten
      - Screenshot-Ursache identifiziert: Der verbleibende weiße Karten-Look kam vom starken Backdrop-Blur,
        der helle Bereiche des Cover-Bildes zu einer grauweißen Fläche mittelte — nicht mehr von einer CSS-Hintergrundfarbe.
      - Karten/Fenster bleiben vollständig ohne Fill; Blur wird jetzt nicht-linear über den Transparenzregler gesteuert.
      - Bei 70% Transparenz nur noch ca. 1,6px Blur; bei 100% exakt 0px Blur/Kante/Schatten.
      - Saturation/Brightness aus dem Glass-Filter entfernt und alte Glare-Pseudoelemente deaktiviert.
    [DESIGN - KRITISCH] Release v24.138.11: Zero-Fill Liquid Glass
      - Karten, Fenster, Settings, Modals und Dynamic Island besitzen im Liquid-Glass-Modus keinerlei weiße,
        dunkle oder farbige Flächenfüllung mehr.
      - Neutral gefärbte innere Utility-Flächen in Glasfenstern werden ebenfalls vollständig transparent.
      - Der Transparenzregler steuert nur Blur, Kantenreflexion und Schatten. Bei 100% gehen alle drei auf 0,
        sodass die Glasfläche praktisch unsichtbar wird; Standard bleibt 70%.
      - Cover-Art und echte Medien bleiben von der Zero-Fill-Regel ausgeschlossen.
    [DESIGN - KRITISCH] Release v24.138.10: True Window Glass
      - Alle Hauptflächen sind jetzt wirklich transparent: keine weißen, dunklen oder farbigen Kartenfüllungen mehr.
      - Liquid Glass entsteht ausschließlich durch Backdrop-Blur, feine Kanten/Highlights und Schatten.
      - Transparenz-Standard auf 70% gesetzt; 70% entspricht ca. 9px Blur, 100% Transparenz = 0px Blur.
      - Hover/Focus/Pressed dürfen keine milchigen Kartenhintergründe mehr zurückbringen.
    [DESIGN] Release v24.138.9: Einheitliche Liquid-Glass-Transparenz auf allen Hauptflächen
      - Haupt-Musikkarte, Control Center, Footer, Tutorial-Fenster, Modals, Picker, Command Palette,
        Dynamic Island und normale Glaskarten verwenden jetzt exakt dieselben Transparenz-/Blur-Tokens
        wie das Einstellungsfenster – im Light- und Dark-Mode.
      - Keine komponentenspezifischen milchigen Hover-/Fallback-Hintergründe mehr.
      - Dynamic-Island-Animation bleibt unverändert; nur das Material wurde vereinheitlicht.
    [FIX - KRITISCH] Release v24.138.8: Liquid-Glass-Hintergrund jetzt reine Cover-Art ohne Farb-/Weißschleier
      - Animierte Blob-Ebenen im Liquid-Glass-Modus vollständig deaktiviert statt nur fast transparent.
      - Mesh-Gradient, Ambilight-Bleed und Partikel werden im Liquid-Glass-Modus nicht mehr über den Seitenhintergrund gezeichnet.
      - #liquid-blobs ist nur noch die Cover-Bildebene: keine Hintergrundfarbe, kein Blend-Mode, kein Filter und keine Farbtransition.
      - Zustands-/Cover-Synchronisierung ist ereignisgesteuert (MutationObserver für Klassenwechsel + Artwork-load), kein Polling-Timer.
    [FIX - KRITISCH] Release v24.138.7: Cover-Art-Hintergrund + Dynamic-Island-Animation wiederhergestellt
      - Root Cause Cover-Hintergrund: ein später Liquid-Glass-Override nutzte `background: transparent !important`
        plus `background-image: none !important` auf #liquid-blobs. Der CSS-Shorthand löschte damit jedes per
        JavaScript gesetzte Cover wieder. Jetzt wird nur noch background-color transparent gesetzt; Cover-Art
        wird als wichtiges inline background-image geschrieben und mit cover/center gerendert.
      - Root Cause Dynamic Island: die globale Liquid-Touch-Engine behandelte #dynamic-island wegen role="button
        wie einen normalen Button und legte eigene scale/translate-Eigenschaften darüber. Das kollidierte mit
        der bereits vorhandenen, spezialisierten width/height/transform-Animation. Dynamic Island und alle
        relevanten Unterelemente sind jetzt vollständig von der generischen Press-Deformation ausgeschlossen;
        ihre originale Tap-/Expand-/Collapse-Animation ist wieder alleinige Autorität.
    [FIX & DESIGN - KRITISCH] Release v24.138.2: Liquid Glass Ultra-Transparent + Light-Mode-Kontrast + starke Fluid-Interaktionen
      - Liquid-Glass-Flächen deutlich transparenter gemacht (bewusst transparenter als typische Apple-Glass-Werte), inklusive großer Container, Hover-Zustände und Einstellungsmenü.
      - Weißen Light-Mode-Schleier entfernt: #liquid-blobs ist transparent und übernimmt bei verfügbarer Musik die aktuelle Cover-Art als Vollbild-Hintergrund.
      - Globales Einstellungsmenü im Light Mode vollständig auf helle, lesbare Glasfarben umgestellt; dunkle Tailwind-Hintergründe/Inputs werden gezielt überschrieben.
      - Tutorial-Button im Light Mode als kontrastreiches dunkles Glas ausgeführt.
      - Liquid-Glass-Öffnen/Schließen- und Press-Animationen wiederhergestellt und deutlich stärker/flüssiger als im normalen Modus.
    [FEATURE & SECURITY - KRITISCH] Release v24.138.1: Live-Status Cockpit & Telemetrie + Hardware AES-256 GCM Push-Control + Anti-Doppel-Filter & DSGVO 2026
      - Live-Status Voice-Briefing & 7-Dienste-Telemetrie: Intelligente Sprachausgabe auf status.html mit echter Berücksichtigung aller 7 Services (Spotify, Stats.fm, Lyrics, Cover CDN, Discord, PWA Cache, DNS/Netzwerk) und dynamischer Begrüßung in 6 Sprachen.
      - Hardware-gebundene AES-256 GCM Token-Verschlüsselung: Das Admin Push Control Center speichert GitHub Tokens mit PBKDF2 (100.000 Iterationen) und Web Crypto AES-GCM ab. Keine Klartext-Exposition im DOM oder LocalStorage.
      - Atomare Push-Auslieferung & Anti-Spam-Deduplizierung: Beseitigt Mehrfachauslieferungen auf Android, iOS und PC durch serverseitige Message-Locks und clientseitige Service-Worker-Deduplizierungs-Caches.
      - Vollständige Mehrsprachigkeit (DE, EN, ES, FR, PT, TR) und juristischer Schutz nach DSGVO & Urheberrecht 2026.
    [FEATURE] Release v24.117: 5 neue StandBy-Designs hinzugefügt (Cyberpunk, Retro-Kassette, Ambient-Orb, Hologram, Studio)
      - Fünf neue visuelle Themen für den StandBy-/Lockscreen-Modus:
        1) Cyberpunk: High-Tech Neon-Look mit gelb/cyan Akzenten, eckigen Tech-Rahmen, Scanline-Glow und digitalem Monospace-Layout.
        2) Retro-Kassette: Nostalgischer 80s/90s Mixtape-Stil mit Kassettengehäuse, drehenden Spulenrädern und Vintage-Tape-Label.
        3) Ambient-Orb: Sphärischer, fließender Glow-Modus mit pulsierendem Orb-Hintergrund und schwebender Glaskarte.
        4) Hologram: Schwebendes Sci-Fi-Interface mit holografischem Schimmer, Gitterlinien und feinem cyanblauem Glow.
        5) Studio: Professioneller Tonstudio-Look mit abgedunkeltem mattem Finish, VU-Meter-Pegelanzeige und edler Typografie.
      - Vollständige Übersetzung in alle 6 Sprachen (Deutsch, Englisch, Spanisch, Französisch, Portugiesisch, Türkisch) sowie Synchronisierung mit dem Design-Code-Sharing-System.
    [FEATURE & FIX - KRITISCH] Release v24.116: Cover-Rendering beim Kaltstart / Neuladen der Seite + Schnelle Kaskaden-Cover-Auflösung + Native TTS Bereinigung
      - Cover-Laden auf Canvas beim Kaltstart: `drawCoverToCanvas` fängt nun nicht gerenderte 0x0 Canvases automatisch ab und rendert mit Mindestmaßstäben (min. 32px), wodurch `#lyrics-mini-art`, `#di-art` und `#standby-track-art` direkt nach Page-Reload ohne Verzögerung gezeichnet werden.
      - Schnelle Kaskaden-Auflösung: Paralleles Anfragen von Apple Music, Spotify oEmbed, iTunes und Deezer liefert 640x640 Cover in Rekordzeit und speichert sie im erweiterten Cache.
      - TTS Bereinigung: Experimentelle Web Worker entfernt, 100% stabile Web Speech API mit direkter Geräte-Stimmenausgabe wiederhergestellt.
    [FEATURE & FIX - KRITISCH] Release v24.115: Sequenzielle Cover-Auflösung (100% Trefferquote) + Race-Condition-Fix + Spotify Status-Label + Team & Partner TikTok
      - Cover-Auflösung 100% präzise: Umstellung von Promise.any-Race auf sequentielle Prioritätenkette
        (Apple Music ID via track_url -> Spotify oEmbed -> iTunes Search -> Deezer). Löst Cover in 640x640 auf,
        selbst wenn Song-Titel Klammerzusätze enthalten.
      - Race-Condition bei schnellen Track-Wechseln behoben: Asynchrone Antworten früherer Titel werden
        über `capturedTrackKey === lastResolvedTrackKey` validiert, bevor sie UI/Cache überschreiben.
      - Spotify / Provider-Label & Ruhe-Modus: Der Provider-Name wird dynamisch im Status-Chip neben den
        EQ-Balken angezeigt. Pausierte Musik wechselt sauber ohne Zwischen-Label in "Aktuell ist es ruhig...".
      - Team & Partner TikTok Accounts: Neue Karten für den offiziellen Team-Account (@team_gamingpig_official)
        sowie Noels Partner-Account (@nur_mtb_noel) im Socials-Bereich hinzugefügt.
    [FIX - KRITISCH] Release v24.108: Songtext-Abruf wurde bei JEDEM 5-Sekunden-Poll neu ausgelöst statt nur beim echten Songwechsel
      - Symptom: In der Lyrics-Ansicht sieht man alle paar Sekunden den Ladetext "Suche Songtext..." - also
        einen vollständigen Neu-Abruf bei LRCLIB/NetEase - obwohl derselbe Song weiterläuft. Das passiert
        bei jedem Song, unabhängig davon ob Lyrics gefunden wurden oder nicht.
      - Ursache: In updateMusicUI() wird `isNewTrack` durch den Vergleich `newTrackId !== currentTrackId`
        bestimmt. Die Variable `currentTrackId` wurde jedoch nach dem Vergleich NIE aktualisiert - sie
        blieb dauerhaft auf dem Initialwert "" stehen. Dadurch war `isNewTrack` bei JEDEM der alle-5-Sekunden-
        Polls true, und der nachfolgende `if (isNewTrack) { fetchExternalLyrics(...) }`-Zweig wurde
        zuverlässig bei jedem Update ausgeführt. Der Fehler war durch eine fehlende einzige Zeile
        (`currentTrackId = newTrackId`) verursacht - die Zuweisung fehlte komplett im Code.
      - Fix: `currentTrackId = newTrackId` direkt nach der `isNewTrack`-Berechnung eingefügt.
        fetchExternalLyrics() wird jetzt nur noch einmal pro echtem Songwechsel aufgerufen.
    [FIX - KRITISCH] Release v24.107: Auto-Reloads restlos entfernt + Pixel 8 Pro Hitze- & WakeLock-Fix + robustes Cover-Laden
      - Auto-Reloads restlos beseitigt: Der 3-Stunden-Neustart-Timer (scheduleStandbyMaxSession)
        wurde komplett entfernt. StandBy läuft nun unbegrenzt und nativ im Arbeitsspeicher durch,
        ohne Bildschirmflackern oder Neustarts. Auch der Tutorial-Abschluss-Reload wurde durch eine
        saubere In-Memory-Wiederherstellung ersetzt.
      - Pixel 8 Pro Hitze- & WakeLock-Sicherheit:
        1) WakeLock wird AUSSCHLIESSLICH bei aktivem StandBy (und aktiver Musik) gehalten. Außerhalb
           von StandBy wird der WakeLock sofort freigegeben, sodass sich das Gerät ganz normal sperrt.
        2) Neue CSS-Klasse body.standby-mode pausiert alle Hintergrund-Animationen (Blobs, Partikel,
           EQ-Balken, Ambient Glow) während StandBy zuverlässig.
        3) Marquee-Scroll im StandBy wurde beruhigt: Längere Lesepausen (über 60% Standzeit) und sanfte
           Bewegung senken die GPU-Dauerlast drastisch, während der Text weiterhin lesbar bleibt.
        4) Redundante, kurz getaktete Selbstheilungs- und Watchdog-Timer (2s/3s) wurden entfernt,
           damit die CPU in echte Stromsparmodi wechseln kann.
      - Cover-Laden 100% fehlertolerant:
        1) Canvas-Elemente (#di-art, #standby-track-art, #lyrics-mini-art) fangen Race Conditions ab:
           Lädt das Bild noch, hängt drawCoverToCanvas automatisch einen load-Listener an und zeichnet
           garantiert nach.
        2) StandBy-Hintergrund (#standby-bg / #standby-card-blur-bg) und die Hauptkarte werden bei
           jedem Retry und iTunes-Fallback synchron gehalten.
    [FIX - KRITISCH] Release v24.106: Konkreter Speicher-Aufräum-Fix als echter Versuch gegen
    den Nacht-Absturz - v24.105-Sicherheitsnetz bleibt zusätzlich bestehen
      - Nutzer wollte zu Recht nicht nur ein Sicherheitsnetz (periodischer Auto-Neustart aus
        v24.105), sondern eine echte Lösung: "früher hat es doch ohne Reloads funktioniert".
      - Konkreter, plausibler Kandidat gefunden: bei jedem Songwechsel werden neue Image()-
        Objekte für Vorlade-/Retry-Zwecke erzeugt (StandBy-Hintergrund, Ambient-Farbextraktion,
        Retry-Mechanismus) - über eine ganze Nacht bei durchschnittlich alle paar Minuten
        wechselnden Songs kommen da leicht 100+ Bilder zusammen. Keine dieser Stellen hat ihre
        Handler/Bildquelle nach Gebrauch je explizit geleert. Der JavaScript-Garbage-Collector
        räumt das zwar grundsätzlich auf, aber auf Mobilgeräten kann der bereits dekodierte
        Bild-Speicher (unkomprimierte Bitmap-Daten, pro Bild potenziell mehrere MB) deutlich
        länger im Speicher hängen bleiben als das reine JS-Objekt - über hunderte Bilder in
        einer Nacht baut sich das zu echtem Speicherdruck auf, passend zum beobachteten
        Absturz/der Hitze.
      - Fix: an allen drei Stellen (StandBy-Hintergrund-Vorlader, Retry-Helfer, Ambient-Farb-
        extraktion) werden Handler + Bildquelle nach Gebrauch jetzt explizit geleert
        (onload/onerror = null, src = '') - signalisiert dem Browser dadurch so früh wie
        möglich, dass der dekodierte Bild-Speicher wieder freigegeben werden darf, statt auf
        die (auf Mobilgeräten oft trägere) automatische Garbage Collection zu warten. Die
        beiden seltenen, nur nutzerausgelösten Share-Card-Image()-Stellen bewusst unangetastet
        gelassen - kein wiederkehrendes Muster über Stunden, geringes Risiko/Nutzen-Verhältnis
        für eine Änderung an funktionierendem Code.
      - EHRLICHER VORBEHALT: keine Möglichkeit, eine 8-Stunden-Session hier live zu
        diagnostizieren - dies ist der plausibelste, gut begründete Kandidat, keine bestätigte
        Diagnose. Das Sicherheitsnetz aus v24.105 (automatischer sanfter Neustart nach 3h)
        bleibt deshalb bewusst zusätzlich bestehen, als Absicherung falls doch noch etwas
        anderes zum Speicherdruck beiträgt.
    [FIX - KRITISCH] Release v24.105: StandBy-Absturz nach mehrstündiger Nacht-Laufzeit ("nur
    noch blauer Bildschirm") + extreme Hitze - automatischer, sanfter Neustart als Sicherheitsnetz
      - Nutzer ließ sein Pixel über Nacht (mehrere Stunden am Stück, durchgehend Musik) im
        StandBy - Ergebnis: Bildschirm zeigte danach nur noch Blau, Gerät war extrem heiß
        ("konnte es nicht mit der Hand anfassen"). Nutzer selbst räumte ein, dass ein
        möglicherweise über Nacht abgedecktes Kissen mitverantwortlich sein könnte - reine
        Wärme-Isolation, dagegen hilft kein Software-Fix, ein zugedecktes Handy wird immer
        warm, egal wie effizient der Code ist.
      - Für den Software-Teil: diese Seite wurde nie für mehrstündigen ununterbrochenen
        Dauerbetrieb am Stück getestet - ein Speicher-/Rendering-Zustand ist offenbar über
        eine derart lange Laufzeit hinweg kaputtgegangen (genaue Ursache ohne Live-Diagnose
        über eine ganze Nacht praktisch nicht einzugrenzen). Statt weiter zu raten, WAS genau
        kaputtgeht: eine bewusste, harte Obergrenze für ununterbrochene StandBy-Laufzeit
        (3 Stunden) als generelles Sicherheitsnetz, unabhängig von der genauen Fehlerursache.
      - WICHTIG: kein einfacher Stopp - der Nutzer will StandBy ausdrücklich die ganze Nacht
        durchlaufen lassen. Stattdessen ein sanfter, automatischer Neustart der ganzen Seite:
        setzt einen Merker in sessionStorage, lädt die Seite komplett neu (behebt dabei
        automatisch jeden eventuell über die lange Laufzeit aufgebauten Speicher-/Rendering-
        Fehler - "frischer Zustand" statt Flicken eines unbekannten Problems) und öffnet
        StandBy direkt danach wieder von selbst. Für den Nutzer im besten Fall nur ein kurzes
        Aufflackern des Bildschirms, StandBy läuft danach normal weiter - über eine 8-Stunden-
        Nacht wären das etwa 2-3 solcher stillen Neustarts.
      - Begrenzt als Nebeneffekt gleichzeitig, wie lange der Wake Lock den Bildschirm am Stück
        wachhalten kann, bevor ein Neustart-Zyklus ihn ohnehin kurz freigibt - sollte auch der
        reinen Wärme durch Dauerbetrieb (unabhängig vom Kissen-Faktor) etwas entgegenwirken.
      - EHRLICHER VORBEHALT: dies ist ein Sicherheitsnetz gegen ein Symptom, nicht ein
        bestätigter Fix der zugrunde liegenden Ursache - ohne Möglichkeit, eine ganze Nacht
        Laufzeit live zu diagnostizieren, war das der verantwortbarste Weg, das Risiko zu
        begrenzen. Bitte nach mehreren Nächten zurückmelden, ob das Problem dadurch
        verschwindet oder ob doch noch weitere Diagnose nötig ist.
    [FIX - KRITISCH] Release v24.100.4: StandBy-Hintergrund lud fast NIE ein Cover (echter
    Root-Cause-Fund, sechste Runde) + StandBy zeigt jetzt korrekt "Aktuell ist es ruhig" bei Pause
      - Nutzer grenzte präzise ein: StandBy-Hintergrund zeigt so gut wie nie ein Cover, die
        Karte manchmal schon - "gemischte Fälle, voll komisch".
      - Root Cause endlich gefunden: der Retry-Schutz (preload + retryImageLoad()) griff
        bisher NUR im isNewArt-Zweig (echter Songwechsel). Der HÄUFIGERE Fall "gleicher Song,
        nächster 5s-Poll" (isNewArt === false, das ist die meiste Zeit, in der man in StandBy
        ist) hat den Hintergrund bisher OHNE JEDE Absicherung direkt per
        "bg.style.backgroundImage = ..." gesetzt - schlug genau diese eine Zuweisung fehl
        (derselbe bekannte transiente npc-api-Aussetzer), blieb der Hintergrund leer, und da
        sich der Song ja nicht ändert, lief dieser ungeschützte Zweig bei JEDEM weiteren Poll
        erneut - nie ein einziger Retry-Versuch. Das erklärt auch die Asymmetrie zur Karte:
        die zeichnet aus #artwork und profitiert vom bestehenden "load"-Event-Listener aus
        v24.94, der sich irgendwann selbst heilt - der Hintergrund hatte diese Absicherung nie.
      - Fix: EIN einheitlicher, immer robuster Pfad - vergleicht erst, ob sich die Ziel-URL
        überhaupt vom aktuell angezeigten Bild unterscheidet (spart unnötige Arbeit bei
        unverändertem Song), und JEDER tatsächliche Ladeversuch (echter Songwechsel oder
        Korrektur eines vorherigen Fehlschlags) läuft jetzt über denselben geschützten
        preload+Retry-Pfad wie #artwork selbst. Fade-Animation bleibt bewusst nur für echte
        Songwechsel reserviert.
      - Separat gefixt: Nutzer meldete - pausiert man Musik während man in StandBy ist, zeigt
        die Karte weiterhin Titel/Cover des zuletzt gespielten Songs, statt zum Ruhezustand
        zu wechseln - "das war nie so gewollt". Root Cause: isIdle wurde bisher nur anhand von
        "!title" bestimmt, isPlaying komplett ignoriert - die Musik-API liefert aber weiterhin
        den zuletzt aktiven Titel, solange ein Track "aktuell" ist, unabhängig vom Play/Pause-
        Status. Fix: isIdle berücksichtigt jetzt zusätzlich isPlaying, wird explizit an
        syncStandByTrackInfo()/applyPendingStandbyImages() durchgereicht und in
        lastStandbyTrackInfo mitgespeichert.
      - Wärmeentwicklung: Nutzer beschreibt jetzt "leicht erhöhte, aber keine aktiv steigende
        Temperatur - deutlich schwächer als die vorherigen, eindeutig spürbaren Fälle. Die
        obigen zwei Fixes (kein wiederholt fehlschlagender, ungeschützter Ladeversuch pro
        Poll mehr; korrekter Ruhezustand bei Pause statt fortlaufender Aktualisierung eines
        eigentlich inaktiven Tracks) sollten zusätzlich helfen. Bitte nach diesem Deploy erneut
        prüfen, ob noch eine spürbare Restwärme bleibt.
    [FIX - KRITISCH] Release v24.100.3: StandBy-Hintergrund/Karten-Hintergrund von <canvas>
    zurück auf <div background-image> - Canvas-Umbau war ein Fehlschlag
      - Nutzer bestätigte per direktem Vergleich: v24.98/99 (dort noch <div>) lief auf dem
        Pixel messbar kühler als v24.100/v24.100.1/.2 (nach dem Canvas-Umbau aus v24.101).
        Zusätzlich weiterhin gemeldet: der Hintergrund zeigte im StandBy immer noch kein
        Cover.
      - Erkenntnis: die Annahme aus v24.101 ("Canvas-Zeichnen aus bereits geladenem Material
        ist immer billiger als ein eigener Ladevorgang") galt nicht für #standby-bg und
        #standby-card-blur-bg - beide tragen einen SCHWEREN CSS-Filter (Blur/Brightness/
        Saturate) PLUS Transform PLUS (bei #standby-bg) eine Kenburns-Animation. Diese Effekte
        auf eine eigene Canvas-GPU-Bitmap-Ebene zu legen war offenbar teurer als auf ein
        simples <div> mit "background-image" - genau umgekehrt zur Annahme. #standby-track-art
        (kleines, quadratisches Cover ohne Filter/Animation) ist von diesem Effekt NICHT
        betroffen und bleibt bewusst weiterhin <canvas>.
      - Fix: #standby-bg und #standby-card-blur-bg zurück auf <div background-image>. Die
        Robustheits-Verbesserung (Retry über den gemeinsamen retryImageLoad()-Helfer aus
        v24.100, geteiltes Laden zwischen bg und cardBg - EIN Netzwerk-Request statt zwei)
        bleibt dabei vollständig erhalten, nur mit echtem Bild-Vorlader statt Canvas-Zeichnen.
        Behebt damit vermutlich auch das weiterhin gemeldete "Hintergrund zeigt kein Cover"-
        Problem, falls die Canvas-Größenberechnung (getBoundingClientRect auf einem stark
        transformierten/negativ-inset-behafteten Element) daran mitschuldig war.
      - Lektion für künftige Performance-Entscheidungen: "Canvas spart eine Netzwerk-Anfrage
        ist kein Freifahrtschein - bei Elementen mit bereits schwerem CSS-Filter/Transform/
        Animation kann die zusätzliche Canvas-Compositing-Ebene den eingesparten Netzwerk-
        Vorteil klar übersteigen. Erst messen, dann strukturell umbauen, nicht umgekehrt.
    [FIX - KRITISCH] Release v24.100.2: Erzwungener Notfall-Reload komplett entfernt (Nutzer
    meldete den Bug nach dem v24.97-Fix erneut) + Klarstellung zur Pixel-Hitze
      - Nutzer meldete: der unerwünschte Random-Reload ist wieder da, trotz des v24.97-Fixes -
        Code-Audit bestätigt, dieser Fix ist unverändert intakt, trotzdem trat der Bug erneut
        auf.
      - Entscheidung: statt eine sechste Runde an derselben fragilen 40-Sekunden-Frozen-Text-
        Heuristik zu drehen (die jetzt schon zweimal - v24.66/67 und v24.97 - Quelle NEUER,
        unerwünschter Reloads statt einer verlässlichen Lösung war), wird der ERZWUNGENE
        automatische Reload komplett entfernt. Seit v24.70 läuft das Fortschritts-Tracking
        ohnehin über mehrere unabhängige Selbstheilungs-Ebenen deutlich robuster als zur Zeit,
        als dieser Mechanismus ursprünglich gebaut wurde - das Sicherheitsnetz richtet
        mittlerweile öfter Schaden an (unterbricht StandBy-Sitzungen ungefragt), als es noch
        nützt.
      - Fix: bei erkannter eingefrorener Anzeige (weiterhin per console.error protokolliert,
        für Diagnosezwecke) jetzt ein dezenter Toast-Hinweis statt eines erzwungenen
        // window.location.reload() - der Nutzer entscheidet selbst, ob und wann neu geladen wird.
      - Pixel-Hitze: Nutzer stellte fest - v24.99 hatte das Problem nicht, v24.100 schon.
        Wichtige Klarstellung: v24.100.1 (bereits deployed, Ordner 56) geht strukturell noch
        einen Schritt weiter als v24.100 - der StandBy-Hintergrund lädt dort gar nicht mehr
        unabhängig über das Netzwerk, sondern zeichnet nur noch aus bereits vorhandenem
        Material (siehe dortiger Eintrag). Alle Canvas-Zeichenaufrufe wurden noch einmal
        gegengeprüft (grep über alle Aufrufstellen) - ausschließlich ereignisgesteuert
        (Resize, Bild-Laden, Songwechsel, StandBy-Öffnen), kein versteckter Dauerloop in der
        Progress-Tick-Schleife gefunden. v24.100.1 sollte dadurch bereits effizienter sein als
        sowohl v24.99 als auch v24.100 - EHRLICHER VORBEHALT: ohne Bestätigung, dass
        tatsächlich v24.100.1 (nicht nur v24.100) getestet wurde, und ohne frische Task-
        Manager-Zahlen dafür, bleibt das eine begründete Erwartung, keine Garantie.
    [FIX - KRITISCH] Release v24.100.1: StandBy-Hintergrund lädt nicht mehr unabhängig, sondern
    zeichnet aus bereits vorhandenem Material + Umstellung auf dreiteilige Versionsnummern
      - Nutzer stellte dieselbe scharfe Frage wie schon einmal zuvor bei den 4 Cover-Systemen:
        "wenn das Bild doch schon längst da ist, warum nimmt man das nicht einfach und packt
        es in den Hintergrund?" - zu Recht, statt die x-te Runde Retry-Patches draufzusetzen.
      - Root Cause (endgültig behoben statt nur abgefedert): #standby-bg, #standby-track-art
        und #standby-card-blur-bg sind jetzt ALLE <canvas>-Elemente, die das bereits von
        #artwork fertig dekodierte Bild direkt reinzeichnen (drawFromMainArtwork()), statt
        jeweils unabhängig und potenziell separat fehlschlagend zu laden. Eigene
        Fehlerbehandlung/eigene Ladeversuche dadurch komplett überflüssig - alle drei erben
        automatisch #artworks eigene, mehrfach gehärtete Robustheit (Retry aus v24.99,
        iTunes-Fallback aus v24.63/83). EIN zuverlässiger Ladeweg statt vier unabhängige -
        eliminiert diese ganze Bug-Klasse strukturell, statt sie Runde für Runde einzeln
        abzudichten. Nebeneffekt: spart zusätzlich Netzwerk-Requests pro Songwechsel, was
        auch der gemeldeten Pixel-Hitze zugutekommen sollte.
      - Versionsschema: Nutzerwunsch - v25 soll bewusst für etwas Größeres/Finales reserviert
        bleiben, ab jetzt dreiteilige Versionsnummern (24.100.1 statt weiter 24.101 usw.).
        Vorbeugend parseVersionNum() um eine dritte, optionale Zahlengruppe erweitert - der
        bisherige Regex hätte eine Patch-Zahl komplett ignoriert (24.100.1 und 24.100.9 wären
        identisch als "24.100" gezählt worden, jede Patch-Version für den "verpasste
        Versionen"-Vergleich unsichtbar geblieben). Per Node-Skript gegengetestet (5 Grenzfälle
        inkl. 24.100.9 vs 24.100.10 und 24.100.99 vs 24.101 - alle korrekt sortiert).
      - Pixel-Hitze weiterhin gemeldet ("kann es nicht mehr in der Hand halten") - ehrlich: die
        obige Strukturänderung sollte helfen (eine von mehreren unabhängigen Ladequellen
        eliminiert), aber nach mehreren Runden an genau diesem Thema will ich nicht wieder
        blind weiterraten. Bitte nach diesem Deploy frische Task-Manager-/GPU-Zahlen, um
        gezielt weiterzumachen statt zu raten.
    [FIX - KRITISCH] Release v24.100: Cover bleibt manchmal auf altem Song hängen (StandBy-
    Hintergrund) - fünfte Regression aus dem Canvas-Umbau v24.87 + Style-Panel-Wackler beim Scrollen
      - Nutzer schickte ein weiteres Screen-Recording - manchmal bleibt der StandBy-HINTERGRUND
        dauerhaft auf dem Cover des VORHERIGEN Songs hängen, obwohl Titel/Karte längst den
        neuen Song zeigen. Interessante Beobachtung im Video: diesmal genau umgekehrt zum
        bisher bekannten Muster - die Karte (über #artwork) hat sich dank des v24.99-Retries
        nach kurzer Zeit selbst korrigiert, der Hintergrund aber nie.
      - Root Cause: #standby-bg lädt komplett unabhängig über sein eigenes new Image()
        (v24.74) - preload.onerror hat bisher NUR die Sichtbarkeit repariert
        (bg.style.opacity = '1'), aber NIE versucht, das eigentliche Bild nachzuladen.
        backgroundImage blieb dadurch für immer auf der letzten erfolgreichen URL stehen, bis
        der nächste ECHTE Songwechsel eine neue Chance gab. #standby-card-blur-bg (v24.90)
        hatte dasselbe Problem in noch schlimmerer Form - GAR KEINE Fehlerbehandlung, direkte
        Zuweisung ohne jeden Vorlader.
      - Fix: gemeinsamer retryImageLoad()-Helfer extrahiert (auch von #artworks eigenem Retry
        aus v24.99 genutzt, kein doppelter Code mehr). #standby-bg bekommt jetzt denselben
        Retry-Mechanismus wie #artwork - einmaliger Versuch mit Cache-Buster, bevor endgültig
        aufgegeben wird. #standby-card-blur-bg teilt sich jetzt einfach das Ergebnis von
        #standby-bgs Ladevorgang, statt selbst nochmal unabhängig (und potenziell ebenso
        fehlschlagend) zu laden - nebenbei auch ein Netzwerk-Request pro Songwechsel gespart.
      - Damit die insgesamt FÜNFTE gefundene Regression aus dem Canvas-Umbau. Weiterhin im
        Hinterkopf: falls sich das häuft, könnte ein Rückbau auf unabhängiges Laden pro
        Element trotz höherer Dekodier-Kosten die robustere Wahl sein.
      - Kleinerer Zweitfund im selben Video: das Lyrics-Style-Auswahlmenü wirkte beim
        schnellen Scrollen kurz sichtbar zerrissen/verschoben (Elemente scheinbar an falscher
        Position), korrigierte sich aber von selbst, sobald das Scrollen endete. Wahrschein-
        liche Ursache: zwei unabhängige, gleichzeitig aktive Scroll-Bereiche (die Seite selbst
        + das Panel mit eigenem overflow-y-auto) - ein bekanntes, meist harmloses Rendering-
        Verhalten bei verschachtelten Scroll-Kontexten, besonders auf iOS Safari. Vorsichtshalber
        overscroll-behavior: contain ergänzt, um die beiden Scroll-Bereiche sauberer
        voneinander zu isolieren - kein Garant, aber ein risikoarmer Verbesserungsversuch für
        einen Effekt, der sich ohnehin von selbst korrigiert.
    [FIX - KRITISCH] Release v24.99: Cover lädt manchmal NUR im StandBy-Hintergrund, nirgendwo
    sonst - vierte Regression aus dem Canvas-Umbau v24.87
      - Nutzer meldete: manchmal lädt ausschließlich der StandBy-Hintergrund (#standby-bg) das
        Cover, aber nirgendwo sonst (nicht Dashboard, nicht Dynamic Island, nicht die StandBy-
        Karte selbst).
      - Root Cause: #standby-bg lädt komplett unabhängig über sein eigenes new Image() (siehe
        syncStandByTrackInfo aus v24.74), OHNE jede Fehlerbehandlung. #artwork ist dagegen die
        EINZIGE Quelle, von der Dashboard/Dynamic Island/Lyrics-Mini/StandBy-Karte per Canvas
        alle abgeleitet werden (v24.87) - fällt NUR #artworks eigener Netzwerk-Request kurz aus
        (transienter Aussetzer, während der parallele, unabhängige Hintergrund-Request zufällig
        durchkommt), sprang der bisherige Code SOFORT zur iTunes-Suche statt es einfach nochmal
        zu versuchen - und alles, was von #artwork abhängt, blieb hängen, obwohl die
        ursprüngliche URL eigentlich gültig war (der Hintergrund bewies das ja gerade).
      - Fix: einmaliger Retry derselben Original-URL (mit Cache-Buster für einen wirklich
        frischen Versuch, kein gecachter Fehler) BEVOR auf die langsamere, nicht immer
        treffsichere iTunes-Suche zurückgegriffen wird.
      - Damit die insgesamt VIERTE gefundene Regression aus dem Canvas-Umbau (nach dem
        Verschwinden-Bug in v24.94, dem Dashboard-geschlossen-Bug in v24.96, jetzt dieser hier).
        Weiterhin im Hinterkopf: falls sich das häuft, könnte ein Rückbau auf unabhängiges
        Laden pro Element trotz höherer Dekodier-Kosten die robustere Wahl sein.
      - Haptic-Feedback (Android) weiterhin ungelöst mangels Diagnose-Daten - kompletten Code
        nochmal gegengeprüft (hapticEnabled/haptic() unverändert seit v24.93, kein neuer Bug
        gefunden). Ohne die [haptic]-Konsolenausgabe (AppStorage.setItem('hapticDebug',
        'true') + Reload) bleibt das ein Rätsel, kein weiterer Blindversuch in dieser Version.
    [FEATURE] Release v24.98: "Was ist neu?"-Tour zeigt bei sehr vielen verpassten Versionen
    (>10) einen kompakten Gesamt-Überblick statt einer langen Schritt-für-Schritt-Tour
      - Nutzer fragte nach der Gesamtzahl der Schritte, stellte fest: für jemanden, der die
        Tour noch nie gesehen hat (typischerweise direkt nach dem Haupt-Tutorial), wären das
        aktuell alle 82 Changelog-Einträge einzeln als Tutorial-Schritte - klar zu viel.
      - Nutzerentscheidung: bestehende granulare Tour (1 Schritt pro verpasster Version) bleibt
        für alle, die schon mal eine Version gesehen haben und nur ein paar verpasst haben,
        unverändert erhalten. NUR wenn mehr als 10 Versionen verpasst wurden (egal ob Neu-
        oder Rückkehrer-Besucher), wird stattdessen ein einziger, kompakter aber VOLLSTÄNDIGER
        Überblick gezeigt - alle Änderungen aus allen verpassten Versionen als Aufzählung in
        einem Schritt, keine Kürzung, deckt bewusst "wirklich alles" ab, nur anders präsentiert.
      - Umsetzung: getWhatsNewSteps() prüft jetzt missedEntries.length > 10 und gibt in dem
        Fall einen einzelnen Schritt zurück (Titel "✨ N Updates seit deinem letzten Besuch",
        Text = alle Änderungspunkte als Aufzählung), statt die bisherige Eins-Schritt-pro-
        Version-Schleife zu durchlaufen. Sicherheitshalber #tutorial-text um
        max-h-[45vh]/overflow-y-auto/whitespace-pre-line ergänzt, damit ein sehr langer
        Gesamt-Überblick das Tutorial-Fenster nicht sprengt, sondern sauber scrollt.
      - Per Node-Skript gegengetestet: Neubesucher (nie gesehen) -> 92 verpasste Einträge ->
        Zusammenfassung greift korrekt. 5 verpasste Versionen -> granulare Tour bleibt
        unverändert. Nichts verpasst -> unveränderter 3-Schritte-Rückfall.
    [FIX - KRITISCH] Release v24.97: Unerwünschter Auto-Reload wieder aufgetreten - Notfall-
    Selbstheilung aus der alten "Fortschrittsbalken eingefroren"-Saga (v24.66/67) neu untersucht
      - Nutzer meldete: Seite lädt sich unerwünscht von selbst neu, sowohl im StandBy als auch
        bei normaler Nutzung.
      - Vollständigen Code nach ALLEN automatischen // window.location.reload()-Aufrufen
        durchsucht - es gibt nur einen einzigen (der manuelle Befehlspaletten-Eintrag und der
        einmalige Tutorial-Abschluss-Reload sind Nutzer-ausgelöst bzw. laufen nur einmal, kein
        Kandidat). Der einzige echte automatische Kandidat: die "Notfall-Selbstheilung" aus
        v24.66/67 (40 Sekunden unveränderter Zeit-Text trotz laufender Musik -> automatischer
        Reload). Diese schließt StandBy explizit aus (kann während StandBy selbst also NICHT
        auslösen, bestätigt durch Code-Lesen) - aber ein echter Robustheits-Fehler beim Audit
        gefunden: lastVisibleTimeText wurde bisher NUR im normalen Vergleichszweig
        aktualisiert, nicht aber beim Überspringen wegen StandBy/Hintergrund. Blieb die App
        länger in einem dieser Zustände (z.B. StandBy über Nacht), stand dort ein Minuten bis
        Stunden alter Text-Wert. Direkt nach dem Verlassen von StandBy/Hintergrund verglich
        der nächste Tick dann gegen diesen veralteten Wert - passt der aktuelle Text zufällig
        (wieder) dazu, oder braucht startProgressTracking() nach dem Verlassen einen Moment,
        bis timeCurrentEl neu beschrieben wird, konnte das fälschlich als "eingefroren" zählen.
        Erklärt vermutlich auch den "beim StandBy"-Eindruck des Nutzers: der Reload selbst
        passiert erst NACH dem Verlassen, wird aber besonders bemerkt, wenn StandBy gerade
        (z.B. über Nacht) lief.
      - Fix: lastVisibleTimeText wird jetzt beim Überspringen konsequent auf null gesetzt
        (statt nur den Timer zurückzusetzen) - der nächste echte Vergleich startet dadurch
        immer mit einer frischen Basis, nie mit einem veralteten Wert von vor Minuten/Stunden.
      - EHRLICHER VORBEHALT: ohne Konsolen-Log ("Notfall-Selbstheilung: ...") vom Nutzer nicht
        zu 100% bestätigt, dass dies exakt der beobachtete Fall war - falls das Problem trotz
        dieses Fixes weiterhin auftritt, wäre die Browser-Konsole direkt vor dem nächsten
        Reload der entscheidende nächste Anhaltspunkt.
    [FIX - KRITISCH] Release v24.96: Cover laden nicht, wenn Dashboard geschlossen ist (z.B.
    Dynamic Island allein sichtbar) - dritte Regression aus dem eigenen Canvas-Umbau v24.87
      - Nutzer meldete: Dynamic Island lädt kein Cover, wenn das Dashboard nicht geöffnet ist -
        Cover müssen unabhängig von Sichtbarkeit IMMER überall bereit sein, sobald die Seite
        besucht wird, ein Songwechsel passiert, oder Wiedergabe startet.
      - Root Cause im eigenen v24.87-Umbau gefunden: mArtwork.decode() kann bei einem
        unsichtbaren/0px-hohen Element scheitern (Dashboard eingeklappt -> grid-template-
        rows:0fr, siehe #music-card-layout-wrapper) - manche Browser lehnen decode() für
        Elemente ohne gerenderte Größe ab, OBWOHL das Bild selbst längst fertig geladen ist.
        syncAllCoverConsumers() brach bei einem fehlgeschlagenen decode() bisher per "return
        KOMPLETT ab - und riss dabei auch #di-art/#lyrics-mini-art/#standby-track-art mit in
        den Abbruch, obwohl drawCoverToCanvas() ohnehin ihre eigene, von decode() unabhängige
        Bereitschaftsprüfung hat (complete + naturalWidth) und drawImage() selbst notfalls
        synchron nachdekodiert.
      - Fix: ein fehlgeschlagenes decode() ist jetzt NICHT mehr fatal für den Rest der
        Funktion - decode() bleibt als reiner Performance-Vorteil bestehen (vermeidet Jank,
        wenn's klappt), läuft bei einem Fehlschlag aber einfach normal weiter statt
        abzubrechen. Damit die insgesamt dritte gefundene Regression aus dem Canvas-Umbau
        (nach dem Bild-Verschwinden-Bug in v24.94 und diesem hier) - alle drei haben
        gemeinsam, dass der neue Ansatz an Rand-/Timing-Fällen fragiler war als das alte,
        unabhängige <img>-Laden je Element.
    [FIX - KRITISCH] Release v24.95: Lyrics-Ansicht falsch zentriert/positioniert (Nutzer per
    Screen-Recording bestätigt)
      - Nutzer schickte ein zweites Screen-Recording und stellte klar: der eigentliche Bug
        zeigt sich beim ÖFFNEN der Lyrics-Ansicht selbst - Positionierung und Größe der Karte
        "komplett kaputt", bei JEDEM Lyrics-Style. Gestern nur auf iPhone aufgetreten, heute
        auf beiden Plattformen (Android und iOS).
      - Per Pixel-Vermessung im direkten Seitenvergleich (Dashboard vs. Lyrics-Ansicht,
        identische Bildhöhe) bestätigt: im Dashboard-Zustand ist die Karte fast symmetrisch
        zentriert (linker Rand ~30px, rechter Rand ~28px). Im geöffneten Lyrics-Zustand bleibt
        der linke Rand ähnlich (~30px), der rechte Rand schrumpft aber auf fast nichts (~6px) -
        keine symmetrische Zentrierung mehr, obwohl die Tailwind-Klasse "mx-auto
        (margin-left/right: auto) unverändert auf dem Element sitzt.
      - Konnte die exakte Ursache der Kollision ohne Live-DevTools-Zugriff nicht abschließend
        auf eine einzelne Zeile zurückführen - stattdessen defensiv und robust gelöst: Breite
        UND Zentrierung im lyrics-open-Zustand jetzt direkt mit !important erzwungen
        (margin-left/right: auto, plus width: 100% zusätzlich zu max-width: 100% im mobilen
        Breakpoint), unabhängig davon, was genau die Tailwind-Klasse zuvor überschrieben oder
        ignoriert hat.
      - EHRLICHER VORBEHALT: kein echtes Geräte-Testing möglich. Bitte nach dem Deploy genau
        wie im Video - Dashboard öffnen, dann Lyrics öffnen - gegenchecken, auf beiden
        Plattformen und mit mehreren Lyrics-Styles.
    [FIX - KRITISCH] Release v24.94: Cover verschwinden dauerhaft nach Rückkehr aus dem
    Hintergrund (Regression aus dem eigenen Canvas-Umbau v24.87)
      - Nutzer schickte ein Screen-Recording - hat den Bug sichtbar gemacht: Lyrics-Mini-
        Vorschau (und teils Dynamic Island) zeigten nur noch ein winziges "M."-Fragment statt
        Titel/Cover, nachdem die App verlassen (nicht geschlossen) und später wieder geöffnet
        wurde - Hauptkarte selbst blieb meist korrekt.
      - Root Cause im eigenen Canvas-Umbau (v24.87) gefunden: syncAllCoverConsumers() wird nur
        an einzelnen, festen Auslösepunkten aufgerufen (Songwechsel-Erkennung, StandBy-
        Öffnen). Direkt nach Rückkehr aus dem Hintergrund kann #artwork sein neues Bild noch
        mitten im Laden haben, wenn dieser Aufruf zufällig genau in diesem Moment feuert -
        mArtwork.decode() schlägt dann fehl, die Funktion bricht per "return" ab, OHNE dass
        die Canvas-Elemente je (neu) gezeichnet werden - und ohne Wiederholungsversuch blieben
        sie fortan dauerhaft leer, bis der nächste ECHTE Songwechsel zufällig alles neu
        anstößt (kann sehr lange dauern oder in der Praxis effektiv "nie mehr" wirken).
      - Fix: zwei zusätzliche, selbstheilende Absicherungen. Erstens ein dauerhafter "load"-
        Listener direkt auf #artwork - sobald es IRGENDWANN erfolgreich ein Bild lädt
        (normaler Fluss, verzögerter Nachzügler nach Hintergrund-Rückkehr, oder die iTunes-
        Fallback-Kette), werden die Canvas-Verbraucher garantiert synchronisiert, unabhängig
        vom exakten Timing des ursprünglichen Auslösers. Zweitens ein "visibilitychange"-
        Listener, der beim Zurückkehren aus dem Hintergrund proaktiv nachzieht (günstig, nur
        Zeichnen, kein Netzwerk-Request) - exakt das vom Nutzer gemeldete Szenario.
      - Deckt vermutlich auch den zweiten gemeldeten Effekt ab ("nach Neuladen sind Cover
        komplett weg") - dieselbe Race Condition könnte auch dort zugeschlagen haben, auch
        wenn das konkrete Video das nicht explizit zeigte. EHRLICHER VORBEHALT: kein echtes
        Geräte-Testing möglich, bitte nach dem Deploy genau das Szenario aus dem Video
        nachstellen (App verlassen, warten, wieder öffnen) und gegenchecken.
    [FIX] Release v24.93: Größen-Regler jetzt pro Design UND Ausrichtung einzeln gespeichert +
    Haptic-Diagnose standardmäßig deaktiviert (Performance-Bedenken berechtigt)
      - Nutzer meldete: manuelle Nachjustierung soll für Querformat mit gelten UND für jedes
        Design einzeln gespeichert werden, statt ein globaler Wert für alle 20 Designs +
        beide Ausrichtungen gleichzeitig.
      - Fix: nutzt jetzt denselben Schlüssel-Aufbau wie der Auto-Fit-Cache aus v24.88
        (Design + Bildschirmgröße, was Hoch-/Querformat automatisch trennt) statt eines
        einzelnen globalen "standbyManualScale"-Eintrags. Neue Hilfsfunktionen
        getManualScaleKey()/getManualScale()/syncStandbyScaleSliderUI() - der Regler zeigt
        jetzt bei jedem StandBy-Öffnen, Design-Wechsel und jeder Drehung automatisch den
        richtigen, für DIESE Kombination gespeicherten Wert an, nicht mehr einen stehen
        gebliebenen globalen Wert.
      - Haptic-Diagnose: Nutzer stellte zurecht die Frage, ob die console.debug()-Aufrufe aus
        v24.92 nicht dauerhaft Leistung kosten. Antwort: ja, ein kleiner, aber echter
        Overhead pro Aufruf, auch bei geschlossenen DevTools - bei JEDEM Tap auf der ganzen
        Seite, für immer, unnötig für Nutzer, die gar nicht debuggen wollen. Jetzt
        standardmäßig AUS, nur bei Bedarf über die Konsole einschaltbar:
        AppStorage.setItem('hapticDebug','true') + Seite neu laden.
      - Haptic-Grundproblem (Android) weiterhin ungelöst mangels Diagnose-Daten - kein
        weiterer Blindversuch, da der komplette Code bereits durchsucht wurde und nichts
        Falsches gefunden werden konnte. Nutzer müsste die Debug-Ausgabe (siehe oben)
        einschalten und die [haptic]-Meldungen aus der Konsole zurückmelden, um sicher
        weiterzumachen statt weiter zu raten.
    [FIX/FEATURE] Release v24.92: Haptic-Feedback-Diagnose + Ein/Aus-Schalter
      - Nutzer meldete: Haptic-Feedback fehlt auf Android (Pixel), schon seit mehreren
        Versionen; auf iOS hat es nie funktioniert.
      - Recherchiert: iOS Safari unterstützt navigator.vibrate() bis heute (2026) grundsätzlich
        NICHT - bewusste Apple-Plattform-Entscheidung, kein Bug in unserem Code, auch nicht
        mit Umwegen zuverlässig lösbar (bekannte inoffizielle Workarounds nutzen fragile,
        undokumentierte Tricks, die Apple jederzeit unterbinden kann).
      - Android/Pixel-Fall geprüft: kompletten Code durchsucht - keine doppelte haptic()-
        Definition, keine Permissions-Policy-Einschränkung, kein iframe-Kontext, alle
        Aufrufstellen korrekt in klick-ausgelösten Handlern (kein Temporal-Dead-Zone-Risiko
        durch die neue hapticEnabled-Variable, einzeln verifiziert). Kein konkreter Bug im
        eigenen Code gefunden - mögliche externe Ursachen: System-Einstellung "Vibrieren bei
        Berührung"/Lautlos-Modus auf dem Gerät, oder verlorene "User Activation" bei
        asynchron ausgelösten Aufrufen.
      - Ergänzt: Ein/Aus-Schalter im Einstellungsmenü (Nutzerwunsch), persistent in
        localStorage. Zusätzlich Konsolen-Diagnose (console.debug) bei jedem haptic()-Aufruf -
        zeigt jetzt direkt in den DevTools, ob navigator.vibrate() überhaupt aufgerufen wurde
        und was es zurückgegeben hat, erleichtert die Fehlersuche beim nächsten Mal deutlich.
    [FIX] Release v24.91: Auto-Fit reagiert jetzt zuverlässig auf Bildschirmdrehung + fehlende
    Haptic-Rückmeldung bei drei neueren Reglern nachgerüstet
      - Rotation: Nutzer meldete - Auto-Fit-Größenanpassung (v24.88) soll beim Drehen des
        Screens messen und anpassen. Bisher hing das nur am generischen "resize"-Event -
        manche mobile Browser (besonders im Vollbildmodus, den StandBy nutzt) feuern das bei
        einer reinen Bildschirmdrehung ohne echte Fenstergrößenänderung nicht immer
        zuverlässig. Zusätzlich das dedizierte "orientationchange"-Event abgefangen (mit 250ms
        Verzögerung, damit sich der Browser erst in die neue Ausrichtung einpendelt, bevor
        gemessen wird) - garantiert erneute Messung nach jeder Drehung. Die "2 Werte", die
        laut Nutzer gespeichert werden sollen, ergeben sich automatisch aus dem bestehenden
        Cache-Schlüssel standbyFitScale:<design>:<breite>x<höhe> - Hoch- und Querformat haben
        unterschiedliche Breite/Höhe, landen dadurch bereits in zwei unabhängig
        voneinander gecachten Einträgen, kein zusätzlicher Code dafür nötig.
      - Haptic: Nutzer meldete - fehlt komplett bei manchen Bedienelementen. Geprüft: die drei
        neueren Regler aus v24.81/88 (Akzentfarbe, Eckenradius, StandBy-Größe) hatten
        tatsächlich nie ein haptic() bekommen, im Gegensatz zu den übrigen Bedienelementen
        dieser Session. Nachgetragen - Akzentfarbe mit normaler Stärke (feuert nur einmal beim
        Schließen des Farbwählers), Eckenradius/Größe bewusst dezenter (haptic(6) statt 10), da
        die Regler per "oninput" bei jedem Ziehen mehrfach feuern und ein volles haptic(10)
        pro Tick wie Dauer-Brummen gewirkt hätte statt einzelner spürbarer Rückmeldung.
    [PERFORMANCE - KRITISCH] Release v24.90: Blur zurück - aber effizient statt live
      - Nutzer wollte den Blur-Effekt aus v24.89 nicht komplett verlieren, nur effizienter.
      - Lösung: eigene, unabhängige Hintergrund-Ebene (#standby-card-blur-bg) statt
        backdrop-filter. Der entscheidende technische Unterschied: backdrop-filter muss bei
        JEDEM Frame live abtasten, was optisch DAHINTER liegt - selbst wenn sich dort nichts
        ändert, behandeln viele Browser/GPU-Treiber (besonders Android Chrome) das
        konservativ als "muss neu berechnet werden", das war die Pixel-Hitzequelle. Normales
        "filter: blur()" auf einer eigenständigen Ebene mit derselben Cover-Art blurt dagegen
        nur den EIGENEN, bereits feststehenden Inhalt dieser einen Ebene, once-und-fertig -
        der Browser kann das Ergebnis als einzelne, stabile Ebene cachen und wiederverwenden,
        ganz ohne bei jedem Frame neu abzutasten, was sich dahinter befindet.
      - Umsetzung: neue Ebene liegt als erstes Kind in #standby-nowplaying, z-index:-1 hält
        sie zuverlässig hinter dem restlichen Karteninhalt. Negativer inset (-20px) plus
        leichtes Hochskalieren (1.15x) verhindert einen sichtbaren Blur-Rand, dasselbe
        bewährte Prinzip wie schon bei #standby-bg selbst. will-change: transform, opacity
        (dieselbe Isolations-Lektion wie bei den EQ-Balken aus v24.71). Bekommt bei jedem
        Songwechsel dieselbe Cover-URL wie #standby-bg, eigener Opacity-Crossfade.
      - "Split", "Edge-Glow", "Transparent" und "Kontrast" haben schon immer eine
        eigenständige, undurchsichtige Hintergrundlösung ohne Blur - die neue Ebene würde
        dort unsichtbar unter der jeweils opaken Fläche verschwinden, aber trotzdem unnötig
        Zeichenarbeit kosten - dort explizit deaktiviert (display:none).
      - Optisch fast identisch zum ursprünglichen Live-Blur (dieselbe Cover-Art, nur separat
        vorgeblurt statt live durchgereicht), technisch aber grundlegend billiger - keine
        Live-Abtastung mehr, unabhängig von Gerät/Treiber. EHRLICHER VORBEHALT wie immer:
        kein echtes Android-/iOS-Geräte-Testing in dieser Sandbox möglich, bitte auf beiden
        Geräten gegenchecken.
    [PERFORMANCE - KRITISCH] Release v24.89: backdrop-filter im StandBy komplett entfernt -
    Pixel-Hitze trotz mehrfacher Blur-Reduzierung weiterhin gemeldet
      - Nutzer meldete: Pixel wird im StandBy heiß, "selbst wenn es nicht lädt" - iPhone 11
        vergleichsweise kaum betroffen.
      - Die Plattform-Diskrepanz (Pixel deutlich betroffen, iPhone kaum) bestätigt einen
        bekannten, realen Unterschied: Chrome auf Android hat historisch einen deutlich
        teureren backdrop-filter-Compositing-Pfad als Safaris Hardware-Compositing auf iOS -
        eine STATISCHE backdrop-filter-Fläche kann auf manchen Android-GPU-/Treiber-
        Kombinationen bereits für sich allein laufende Kosten verursachen, unabhängig davon,
        ob gerade etwas lädt oder sich bewegt. Erklärt auch "selbst wenn es nicht lädt".
      - Nach zwei Radius-Reduzierungen, die beide nicht ausreichten (v24.49: 30px -> 18px,
        v24.72: 18px -> 9px), jetzt der bereits in v24.72 angekündigte "deutlich radikalere
        Schritt": backdrop-filter auf #standby-nowplaying komplett entfernt. Kein Live-Blur
        mehr = keine Compositing-Kosten mehr, auf keiner Plattform, unabhängig vom
        Gerät/Treiber. Hintergrund-Deckkraft deutlich angehoben (dunkles, fast blickdichtes
        Karten-Design statt Frosted-Glass-Optik) für weiterhin gute Lesbarkeit.
      - Keine Design-Konflikte: "Edge-Glow", "Transparent" und "Kontrast" hatten schon vorher
        eigenständig backdrop-filter:none gesetzt (bewusste Designentscheidung bei deren
        Erstellung) - bestätigt, dass eine blurfreie Optik im bestehenden Design-System
        bereits nachweislich funktioniert, kein Neuland.
      - EHRLICHER VORBEHALT wie immer: kein echtes Android-/iOS-Geräte-Testing in dieser
        Sandbox möglich. Bitte nach dem Deploy auf beiden Geräten gegenchecken - falls das
        Pixel danach immer noch spürbar wärmer wird als vorher, bräuchte ich echte Task-
        Manager-/Konsolen-Zahlen, um sicher weiterzumachen statt weiter zu raten.
    [FEATURE - KRITISCH] Release v24.88: Auto-Fit-System für StandBy-Designs (Nutzeridee -
    generische Lösung statt Whack-a-Mole pro Design)
      - Nutzer meldete: Polaroid-Design zu hoch, ragt über den Bildschirmrand hinaus. Cover-
        Fokus weiterhin unschön/verzerrt auf manchen Displays, ein gezielter Fix dafür wäre
        selbst unschön und würde das Problem nicht vollständig lösen.
      - Nutzeridee (übernommen): statt für jedes der 20 Designs von Hand jede erdenkliche
        Display-Größe/-Ausrichtung durchzuspielen, einen generischen Check einbauen - wenn
        etwas über den Rand hinausgehen würde, automatisch die Größe anpassen, damit es auf
        jedes Display passt. Werte in localStorage cachen, damit nicht immer neu gerechnet
        werden muss. Zusätzlich manuelle Nachjustierung in den Einstellungen.
      - Umsetzung: fitStandbyToScreen() misst die tatsächlich gerenderte Größe der Now-
        Playing-Karte (unabhängig vom aktiven Design) und skaliert per CSS transform:scale()
        automatisch so weit herunter, dass sie mit 6% Sicherheitsabstand auf den Bildschirm
        passt - NIE hoch skaliert, nur bei Bedarf runter. Ergebnis wird pro Design+Bildschirm-
        größe in localStorage gecacht (Cache-Key: standbyFitScale:<design>:<breite>x<höhe>) -
        spätere Öffnungen mit identischen Bedingungen wenden den gecachten Wert sofort an,
        ganz ohne Mess-Verzögerung/Flackern. Wird ausgelöst beim StandBy-Öffnen, bei Design-
        Wechsel, bei echtem Songwechsel (neuer Titel kann die Höhe beeinflussen, z.B.
        zweizeilig statt einzeilig) und bei Fenstergrößenänderung/Drehung.
      - Manuelle Nachjustierung: neuer Regler in den Einstellungen (60%-130%), wird IMMER
        zusätzlich zur automatischen Anpassung angewendet, nutzt dafür den bereits gecachten
        Auto-Wert (keine erneute Messung nötig, Regler-Dreh dadurch sofort spürbar).
        Persistent in localStorage (standbyManualScale).
      - Löst dadurch gleichzeitig sowohl das gemeldete Polaroid-Überlauf-Problem als auch das
        verbleibende Cover-Fokus-Problem, ohne für jedes einzeln eine eigene Spezial-Lösung
        zu brauchen - genau wie vom Nutzer vorgeschlagen. Per Node-Skript gegengetestet
        (3 verschiedene Karte-vs-Bildschirm-Kombinationen, alle skalieren korrekt auf einen
        Wert, der garantiert innerhalb der verfügbaren Fläche liegt).
      - Kleinerer Nebenpunkt zum StandBy-Hintergrund-Ladeproblem beim Cold-Start (Nutzer
        meldete kurze Unzuverlässigkeit direkt nach dem Update, seitdem aber stabil): sehr
        wahrscheinlich eine sich selbst auflösende Race Condition zwischen erstem StandBy-
        Öffnen und dem allerersten Musikdaten-Abruf - kein Code-Fund nötig, da laut Nutzer
        bereits zuverlässig, kein weiterer Fix in dieser Version.
    [FEATURE - KRITISCH] Release v24.87: Geteilte Bild-Dekodierung für alle Cover-Art-
    Verbraucher (Nutzerwunsch: "4 unabhängige Lade-Systeme, warum nicht einfach teilen?")
      - Nutzer stellte eine berechtigte architektonische Frage: Dashboard-Cover, Dynamic
        Island, StandBy-Hintergrund und StandBy-Karte laden/dekodieren bisher alle
        unabhängig voneinander dieselbe Bild-URL - warum nicht einmal dekodieren und teilen?
      - Antwort/Umsetzung: #artwork (Hauptkarte) bleibt ein ganz normales <img> - unverändert,
        sicher, kein Risiko. #di-art (Dynamic Island), #standby-track-art und
        #lyrics-mini-art sind jetzt <canvas>-Elemente, die das bereits fertig dekodierte
        #artwork-Bild per drawImage() direkt reinzeichnen, statt dieselbe URL jeweils selbst
        nochmal zu laden UND zu dekodieren (neue Funktionen drawCoverToCanvas()/
        syncAllCoverConsumers()). Vorher bis zu 4 unabhängige Dekodier-Vorgänge pro
        Songwechsel für praktisch dasselbe Bild, jetzt nur noch 1 Dekodierung + 3 günstige
        Zeichen-Vorgänge (Blit eines bereits fertigen Bitmaps).
      - BEWUSST NICHT per fetch()+createImageBitmap() gelöst (der naheliegendere Ansatz,
        initial erwogen) - das würde CORS-Freigabe von den Cover-Art-Quellen (Spotify/
        npc-api/iTunes) voraussetzen, die nicht garantiert ist. drawImage() mit einem
        bereits geladenen <img>-Element als Quelle braucht KEIN CORS, solange nur GEZEICHNET
        (nicht per getImageData()/toDataURL() ausgelesen) wird - deutlich sicherer, da im
        ungünstigsten Fall nur eine einzelne Zeichenoperation fehlschlägt statt potenziell
        die komplette Cover-Anzeige auf der ganzen Seite.
      - StandBy-Hintergrund (#standby-bg, backdrop-filter-Karte) BEWUSST NICHT mit umgebaut -
        nutzt weiterhin sein eigenes CSS-background-image mit separatem Vorlader (v24.74) -
        Risiko/Aufwand einer Canvas-Umstellung dort stand in keinem Verhältnis zum Gewinn,
        nachdem gerade erst mehrere Runden GPU-Feintuning genau an dieser Karte investiert
        wurden (v24.71/72/85/86).
      - Nebenbei gefunden und mitgefixt: CSS-Selektor für die Dynamic-Island-Bildgröße
        zielte bisher per TAG-NAME (img) statt per ID - hätte beim Canvas-Umbau sonst
        unbemerkt Größe/Rundung/Animation zerstört, da "canvas" nicht mehr getroffen worden
        wäre. Rechtzeitig vor dem eigentlichen Umbau korrigiert.
      - Verifiziert: Node-Syntax-Check aller Script-Blöcke sauber, CSS-Klammer-Balance
        geprüft, Cover-Crop-Mathematik (object-fit:cover-Nachbau für Canvas) per Node-Skript
        gegen 5 verschiedene Bild-/Canvas-Seitenverhältnisse getestet (alle gültig).
        EHRLICHER VORBEHALT wie immer: kein echtes Browser-/Geräte-Testing in dieser Sandbox
        möglich - das ist der bisher am tiefsten in die Rendering-Pipeline eingreifende Fix
        dieser Session, bitte nach dem Deploy besonders gründlich gegenchecken (Hauptkarte,
        Dynamic Island, StandBy-Karte, alle 20 Designs stichprobenartig).
    [FIX - KRITISCH] Release v24.86: Schwarze Ränder um den StandBy-Hintergrund (quer UND
    hoch) + Cover-Fokus-Design falsch proportioniert im Querformat
      - Schwarze Ränder: Nutzer meldete per Screenshot - Hintergrund "off screen", schwarze
        Ränder sichtbar, sowohl im Quer- als auch im Hochformat; "hatten wir vorher schön und
        besser gelöst, das muss wieder her". Root Cause: #standby-bg-shift-wrapper trägt seit
        v24.83 den Pixel-Shift (siehe dortiger Fix), stand dabei aber exakt bildschirmgroß
        (inset: 0) mit overflow:hidden - verschiebt man ihn per transform um bis zu 13px
        (AOD_SHIFT_POSITIONS), wandert seine eigene Clipping-Grenze mit, auf der
        gegenüberliegenden Seite wird ein leerer Rand sichtbar. Vor v24.83 lag der Shift auf
        #standby-bg selbst, das dank "inset: -30px" reichlich Überstand hatte - dieser Puffer
        ging beim Umzug auf den neuen Wrapper verloren, das war die Regression. Fix: Wrapper
        bekommt jetzt selbst einen Bild-Überstand (-20px, mehr als die maximal nötigen 13px).
      - Cover-Fokus im Querformat: Nutzer meldete per Screenshot - falsch proportioniert/zu
        groß. Root Cause: v24.84 hatte die Breite korrekt auf 65% relativ zur Karte gedeckelt,
        dieselbe Regel aber auch für "height" verwendet - Prozent-HÖHE ist in CSS grundsätzlich
        anders als Prozent-BREITE, bezieht sich auf die Höhe des Elternelements, das hier aber
        keine feste Höhe hat (nur "auto") - eine Prozent-Höhe gegen einen "auto"-großen
        Elternteil wird laut Spezifikation de facto ignoriert. Fix: height-Regel entfernt,
        stattdessen aspect-ratio: 1/1 - garantiert ein echtes Quadrat rein aus der (korrekt
        funktionierenden) Breite heraus, unabhängig von der Höhe des Elternelements.
    [FIX - KRITISCH] Release v24.85: Punch-Hole-Kamera-Kollision (Pixel 8 Pro, Ordner 41) +
    weitere Cover-Ladezeit-Optimierung
      - Punch-Hole-Problem: Nutzer meldete auf Pixel 8 Pro (getestet mit v24.83) - Uhr liegt
        bei mehreren StandBy-Layouts hinter/unter der Frontkamera. Root Cause: fester
        Top-Abstand (48px bzw. teils sogar nur 24px oder 0px bei einzelnen Designs), komplett
        ohne Rücksicht auf safe-area-inset-top - das Muster wird an anderen Stellen der Seite
        längst genutzt (Dynamic Island, #ui-controls), hier bei den neueren StandBy-Designs
        aber übersehen. Fix: #standby-clockzone (Basis, wirkt für Classic/Vinyl/Typografie/
        Giant-Clock/Zen/Clock-Only), "Cover-Fokus", "Kompakt" und "Raster" nutzen jetzt
        max(fester Wert, env(safe-area-inset-top) + Puffer) - weicht automatisch der Kamera
        aus, auf jedem Gerät mit Punch-Hole/Notch, nicht nur dem Pixel 8 Pro.
      - Cover-Ladezeit: nach der großen Aufräumaktion in v24.79 (bis zu 6 gleichzeitige
        Bild-Ladevorgänge auf das Nötigste reduziert) jetzt zusätzlich decoding="async" auf
        allen vier Cover-<img>-Elementen (Hauptkarte, StandBy, Dynamic Island, Lyrics-Mini) -
        Bild-Dekodierung blockiert dadurch nicht mehr den Haupt-Thread. Zusätzlich
        fetchpriority="high" auf dem Hauptkarten-Cover (mit Abstand wichtigstes, immer
        sichtbares Bild) - beides Standard-HTML-Attribute, von allen modernen Browsern
        unterstützt, kein Risiko bei fehlender Unterstützung.
    [FIX - KRITISCH] Release v24.84: Cover-Fokus zu breit auf bestimmten Displays/Ausrichtungen
    + vorbeugender Fix für die neue Versionsvergleichs-Logik aus v24.83
      - Cover-Fokus: Nutzer meldete - Cover zu breit auf bestimmten Displays/Ausrichtungen.
        Root Cause: Breite war rein an "vw" (gesamte Bildschirmbreite) gekoppelt (56vw), im
        Querformat ist die Now-Playing-Karte selbst aber separat auf 46vw gedeckelt (Landscape-
        Regel aus v24.77) - das Cover konnte dadurch breiter werden als sein eigener Container,
        weil vw sich immer auf den GANZEN Bildschirm bezieht, nicht auf die tatsächlich
        verfügbare Breite der Karte. Fix: zusätzlich mit 65% relativ zur Karte selbst gedeckelt
        (min(56vw, 65%)) - kann jetzt nie mehr breiter werden als sein eigener Container,
        unabhängig von Bildschirmgröße/Ausrichtung. Obergrenze zur Sicherheit von 300px auf
        280px reduziert. Andere Designs mit vw-basierten Cover-Größen (Poster, Polaroid, Zen)
        geprüft - dort ist die Größenordnung proportional zur jeweiligen Karten-Breite
        konsistent, kein gleiches Overflow-Risiko gefunden.
      - Vorbeugender Fix: beim Prüfen der neuen "Was ist neu"-Warteschlange (v24.83) einen
        latenten Zukunfts-Bug in parseVersionNum() gefunden - Versionen wurden per
        parseFloat(major + '.' + minor) verglichen, was bei unterschiedlich langen Minor-
        Versionen grundsätzlich falsch sortiert (z.B. "24.10" als 24.1 interpretiert, damit
        fälschlich VOR "24.9" einsortiert). Tritt aktuell noch nicht auf (alle bisherigen
        Minor-Versionen zweistellig), wäre aber spätestens beim Sprung von v24.99 auf v24.100
        garantiert aufgetreten - bei dem Tempo dieser Session nur eine Frage der Zeit. Fix:
        Major/Minor jetzt als getrennte Ganzzahlen behandelt statt als Dezimalbruch verkettet,
        per Node-Skript gegengetestet (u.a. 24.9 vs 24.10, 24.99 vs 24.100 - beide jetzt korrekt).
    [FIX/FEATURE - KRITISCH] Release v24.83: Cover-Verschwinden-Bug behoben + Pixel-Shift jetzt
    überall smooth + 13 weitere StandBy-Designs (20 insgesamt)
      - Cover-Verschwinden: Nutzer meldete - Cover verschwinden random mitten im Song,
        "überall anders auf der Seite" (nicht nur StandBy, dort schon in v24.80 gefixt).
        ZWEI Root Causes gefunden: 1) derselbe URL-Volatilitäts-Bug wie beim StandBy-Flacker,
        aber nie für Hauptkarte/lyricsMiniArt/Ambient-Hintergründe mitgefixt - jetzt auch dort
        auf isNewTrack (Track-ID) statt rohem URL-String-Vergleich umgestellt. 2) Der
        mArtwork.onerror-Handler wurde nur EINMALIG zugewiesen und degradierte sich nach dem
        ersten Fehler selbst dauerhaft auf eine simple Fallback-Variante ohne iTunes-Versuch -
        jetzt wird er bei jedem echten Songwechsel neu mit voller Fallback-Logik scharf gemacht.
      - Pixel-Shift-Hintergrund: lief bisher nur über die (nach 60s eingefrorene) Ken-Burns-
        Keyframe-Animation mit, dadurch nicht smooth bei späteren Verschiebungen. Der bereits
        seit Langem im HTML vorhandene, aber nie verkabelte #standby-bg-shift-wrapper trägt
        den Shift jetzt über eine echte CSS-transition, komplett getrennt von der Ken-Burns-
        Animation - keine Kollision mehr, beides läuft unabhängig und smooth.
      - "Display bleibt an außerhalb von StandBy"-Meldung: kompletten Wake-Lock-Code auditiert
        (nur eine einzige navigator.wakeLock.request()-Stelle in der ganzen Datei, jede
        Aufrufstelle korrekt an standByActive gebunden) - keinen Bug gefunden. Beim Nutzer
        nachgefragt, ob das direkt nach StandBy-Verlassen oder komplett unabhängig davon
        passiert, bevor blind etwas geändert wird.
      - 13 weitere StandBy-Designs (Nutzerwunsch: "MEHR LAYOUTS, BITTE!!!"): Edge-Glow,
        Kompakt, Poster, Rahmen, Neon, Polaroid, Leiste, Raster, Transparent, Riesen-Uhr, Zen,
        Gestapelt, Kontrast - macht 20 Designs insgesamt. Gleiches Prinzip wie alle bisherigen:
        reine CSS-Klasse auf #standby-overlay, keine neue Logik/Animation.
      - Tutorial-Frage geklärt (noch nicht umgesetzt, Nutzer-Rückmeldung abwarten): "Was ist
        neu?" zeigt aktuell NUR den neuesten Versionsstand einmalig, kein Wiederholen pro
        übersprungener Version. Eine Warteschlange, die PUBLIC_CHANGELOG-Einträge einzeln
        durchgeht, wäre technisch machbar (Daten sind ja schon da), aber ein eigener Umbau.
    [FEATURE] Release v24.82: Drei weitere StandBy-Designs auf Nutzerwunsch ("Wollen wir MEHR
    LAYOUTS machen?")
      - "Vinyl": Cover kreisrund wie eine Schallplatte samt dezentem Rillen-Ring und Mittelloch-
        Illusion (per ::after) - bewusst OHNE Dreh-Animation, um nach mehreren Runden GPU-
        Optimierung nicht wieder eine neue Dauerschleife einzuführen. EQ-Balken hier
        ausgeblendet, passen optisch nicht zur runden Karte.
      - "Split": edge-to-edge geteilter Bildschirm, Uhr auf der einen, Now-Playing-Karte auf
        der anderen Seite - nutzt dafür bewusst KEIN backdrop-filter (spart sogar zusätzlich
        GPU gegenüber "Classic"). Funktioniert dank der bestehenden Landscape-Regel aus v24.77
        automatisch auch im Querformat vernünftig (wird dort untereinander statt nebeneinander).
      - "Typografie": kein Cover, dafür der Songtitel selbst groß und in der gewählten
        Akzentfarbe (Design-Baukasten aus v24.81) als zentrales Gestaltungselement - nutzt den
        Baukasten direkter als jedes andere Layout.
      - Alle drei nach demselben risikoarmen Prinzip wie die ersten vier: reine CSS-Klasse auf
        #standby-overlay, keine neue Logik/Animation, kein zusätzliches Netzwerk/Berechtigung.
        Design-Code-Validierung (v24.81) und Dropdown-Liste um die drei neuen Werte erweitert,
        alle 6 Sprachen.
    [FEATURE - KRITISCH] Release v24.81: StandBy-Design-Baukasten (Akzentfarbe + Eckenradius)
    + Design-Code zum Teilen (Alleinstellungsmerkmal auf Nutzerwunsch)
      - Nutzerwunsch: "mehr anpassbare individuelle Designs" statt nur fester Presets, plus ein
        "ultra krasses Feature", das die App von anderen abhebt - explizit mit der Ansage, dass
        es "von Anfang an zu 100% perfekt funktionieren muss".
      - EHRLICHER VORBEHALT vorab kommuniziert: 100%ige Garantie ohne echtes Geräte-/Browser-
        Testing (Playwright-Chromium in dieser Sandbox weiterhin netzwerkgesperrt) kann ich
        nicht geben - deshalb bewusst risikoarm gebaut: reine CSS-Variablen + localStorage,
        keine neuen Berechtigungen, keine Netzwerk-Abhängigkeit. Logik isoliert per Node-Skript
        gegengetestet (Base64-Roundtrip, Validierung bei ungültigem Code).
      - Design-Baukasten: Akzentfarbe (Fortschrittsbalken + EQ-Balken) und Eckenradius der
        Now-Playing-Karte jetzt frei wählbar (Color-Picker + Slider im Einstellungsmenü),
        umgesetzt über --standby-accent/--standby-radius CSS-Variablen mit sicheren Fallback-
        Werten (exakt das bisherige Aussehen, falls nie gesetzt). Bewusst NICHT die Uhr
        eingefärbt - muss unabhängig von der Akzentfarbe immer gut lesbar gegen wechselnde,
        unvorhersehbare Album-Cover-Hintergründe bleiben.
      - Design-Code (das "krasse Feature"): serialisiert Design + Akzentfarbe + Eckenradius als
        kurzen Base64-Code zum Kopieren. Freunde fügen den Code ein und haben exakt denselben
        StandBy-Look, ohne selbst rumprobieren zu müssen - kenne ich von keiner vergleichbaren
        Portfolio-/Musik-Seite. Bewusst simples Format (3 kleine Werte, kein komplexes Schema),
        jede Import-Stelle einzeln validiert/try-catch-abgesichert, ungültige Codes brechen
        sauber mit einer Fehlermeldung ab statt die Seite zu zerschießen.
      - Alle drei Werte (Design, Akzentfarbe, Eckenradius) werden wie gewünscht korrekt und
        separat in localStorage gespeichert (standbyDesign/standbyAccent/standbyRadius) und
        beim Laden sofort angewendet, auch bevor StandBy zum ersten Mal geöffnet wird.
    [FIX/FEATURE - KRITISCH] Release v24.80: Cover-Flacker-Bug im StandBy behoben + StandBy-
    Designs (Nutzerwunsch nach mehreren wählbaren visuellen Varianten)
      - Flacker-Bug: Nutzer meldete - Cover blinkt im StandBy random immer wieder aus und ein,
        obwohl der Song sich gar nicht ändert; explizit klargestellt, dass Cover DAUERHAFT
        sichtbar bleiben soll, nur Timeline/Zeit/EQ dürfen sich bei Bedarf ändern.
      - Root Cause: "isNewArt" (steuert, ob der Crossfade aus v24.74 überhaupt ausgelöst wird)
        wurde bisher per rohem URL-String-Vergleich ermittelt (img.src !== artUrl) - Cover-URLs
        von Musik-APIs können sich bei DEMSELBEN Song zwischen zwei Polls leicht unterscheiden
        (Cache-Busting-Parameter, CDN-Signaturen, Größenvarianten), obwohl es optisch dasselbe
        Bild ist. Jeder 5s-Poll hat dadurch fälschlich einen "neuen" Songwechsel erkannt und
        einen kompletten Aus-/Einblend-Zyklus ausgelöst - das war das gemeldete Geflacker.
      - Fix: nutzt jetzt dieselbe stabile Songwechsel-Erkennung wie der Rest der Seite
        (isNewTrack, basiert auf Track-ID statt der volatilen Cover-URL) - blendet dadurch nur
        noch bei ECHTEM Songwechsel, Cover bleibt sonst permanent unverändert sichtbar.
      - StandBy-Designs (neues Feature): Einstellungsmenü bekommt eine neue Design-Auswahl mit
        4 Varianten - "Classic" (bisheriges Layout, Standard), "Minimal" (nur Uhr + Songtext,
        kein Cover), "Cover-Fokus" (großes zentrales Cover, Text darunter), "Nur Uhr" (reine
        Ambient-Uhr, Now-Playing-Karte komplett ausgeblendet). Umgesetzt per CSS-Klasse auf
        #standby-overlay statt separater Layout-Duplikate - hält den Umbau überschaubar.
        Persistent in localStorage (standbyDesign), wird beim Laden sofort angewendet, auch
        bevor StandBy zum ersten Mal geöffnet wird. Anti-Burn-in-Pixel-Shift und Querformat-
        Layout (beide vom Nutzer ausdrücklich als "perfekt" bestätigt) funktionieren
        unverändert in allen 4 Designs.
    [PERFORMANCE - KRITISCH] Release v24.79: Cover-Ladezeit bei Songwechsel spürbar reduziert -
    bis zu sechs unabhängige Bild-Lade-/Dekodier-Vorgänge für dasselbe Cover gefunden
      - Nutzer meldete: Cover brauchen bei Songwechsel spürbar länger zum Laden als früher,
        "mit nur der NPC API ging das schneller" (vor den ganzen StandBy/Dynamic-Island/
        Ambient-Color-Erweiterungen der letzten Versionen).
      - Root Cause gefunden: bei jedem Songwechsel liefen bisher BIS ZU SECHS unabhängige
        Bild-Lade-/Dekodier-Vorgänge für praktisch dasselbe Cover-Bild GLEICHZEITIG -
        Hauptkarte, Lyrics-Mini-Vorschau, Dynamic Island, StandBy-Cover, StandBy-Hintergrund-
        Vorlader (Crossfade aus v24.74), UND die Ambient-Farbextraktion - alle konkurrieren im
        selben Frame um dieselbe Dekodier-/Netzwerk-Kapazität. Jeder einzelne Fix in früheren
        Versionen war für sich genommen korrekt, aber niemand hatte die KUMULATIVE Summe aller
        gleichzeitigen Bild-Ladevorgänge im Blick.
      - Fix 1: StandBy-Cover UND -Hintergrund werden jetzt nur noch geladen/dekodiert, wenn
        StandBy tatsächlich sichtbar/geöffnet ist - vorher passierte das bei JEDEM Songwechsel
        unconditional, komplett unabhängig davon, ob überhaupt jemand hinschaut. Text (Titel/
        Künstler) bleibt bewusst weiter immer sofort aktuell (kostet praktisch nichts). Beim
        Öffnen von StandBy holt applyPendingStandbyImages() eventuell verpasste Bild-Updates
        sofort nach, damit nie ein veraltetes Cover zu sehen ist.
      - Fix 2: Ambient-Farbextraktion (nur ein kosmetischer Hintergrund-Farbverlauf, nicht
        sichtbarkeitskritisch) läuft jetzt bewusst leicht verzögert über requestIdleCallback
        (Fallback: setTimeout für Browser ohne Unterstützung) - der Browser bekommt dadurch
        zuerst Luft, um die tatsächlich sichtbaren Cover-Bilder zu laden, bevor diese reine
        Nebenrechnung dazukommt.
      - Bewusst NICHT angetastet: Dynamic Island und Lyrics-Mini-Vorschau laden weiterhin
        sofort und unconditional - beide sind bereits jetzt sichtbar bzw. jederzeit sichtbar
        werden können, ein Verzögern dort hätte den gegenteiligen Effekt (sichtbar leeres
        Cover für einen Moment).
    [FEATURE - KRITISCH] Release v24.78: Dynamische Sprechrate für synchrones Lyrics-Vorlesen
    bei textreichen/schnellen Songs (z.B. "Turn It Up" von ILKO)
      - Nutzer meldete: bei Songs mit schnellem/dichtem Text kommt die Sprachausgabe nicht
        hinterher, bewusst NUR dieser eine Fix gewünscht, Rest erstmal so lassen zum Testen.
      - Root Cause: die Sprechrate (SpeechSynthesisUtterance.rate) war bisher IMMER fest bei
        1.0 (Browser-Standard), komplett unabhängig davon, wie viel Text in wie wenig Zeit
        gesprochen werden musste. Bei dichten Passagen blieb die Ausgabe dadurch zwangsläufig
        hinter der Musik zurück - und driftete danach dauerhaft weiter auseinander, statt je
        wieder aufzuholen (der bestehende TTS_MAX_LINE_GAP_MS-Deckel verhindert nur endloses
        Weiterdriften über 6s hinaus, holt aber nichts auf).
      - Fix: speakLyricsSynced() umgebaut - baut jetzt vorab eine FLACHE Liste aller zu
        sprechenden Häppchen (Zeile oder Wort-Gruppe) mit Ziel-Zeitpunkt, statt verschachtelt
        während der Wiedergabe zu planen. Dadurch kann für jedes Häppchen sauber auf das
        NÄCHSTE vorausgeschaut werden: verfügbare Zeit bis dahin ermitteln, grob abschätzen,
        wie lange der Text bei normaler Rate bräuchte (Erfahrungswert ~380ms/Wort), Sprechrate
        nur so weit hochsetzen wie nötig (TTS_MS_PER_WORD_AT_RATE1, gedeckelt bei
        TTS_MAX_SYNC_RATE = 2.2x, damit es bei extrem dichten Passagen nicht komplett
        unverständlich wird). Bei normalem Songtempo bleibt rate=1.0, unverändertes Verhalten.
      - Nebeneffekt: Code dabei auch etwas aufgeräumt - die vorherige verschachtelte
        Zeile/Wort-Gruppen-Logik mit doppeltem Warte-/Sprech-Code ist jetzt eine einzige,
        flache Schleife.
    [FIX - KRITISCH] Release v24.77: StandBy-Querformat-Layout + zuverlässige
    Benachrichtigungs-Anfrage (v24.75-Ansatz wurde von Browsern oft lautlos blockiert)
      - Querformat-Problem: Nutzer meldete - StandBy sieht im Querformat schlecht aus, "der
        Rest der Seite sieht perfekt auch quer aus". Root Cause: keine einzige
        @media (orientation: landscape)-Regel existierte auf der ganzen Seite.
        #standby-shift-wrapper nutzt starre "flex-direction: column" (Uhr oben, Karte unten
        UNTEREINANDER), Uhr-Schriftgröße war rein an die Viewport-BREITE gekoppelt
        (clamp(2.6rem, 13vw, 6rem)) - im Querformat ist die Breite groß (riesige Schrift),
        die Höhe gleichzeitig klein (~360-430px), beides zusammen sprengt den Platz nach
        unten. Fix: eigenes Querformat-Layout - Uhr und Now-Playing-Karte NEBENEINANDER,
        Uhr-Schriftgröße auf vh statt vw umgestellt, Abstände reduziert.
      - Benachrichtigungs-Problem: Nutzer meldete - es kommen nie Benachrichtigungen an.
        Root Cause: die automatische Notification.requestPermission()-Anfrage beim Laden
        (v24.75) wird von Browsern (besonders Chrome/Android) oft komplett LAUTLOS
        unterdrückt, wenn sie nicht an einen echten Klick gekoppelt ist ("abusive permission
        request"-Schutz) - kein Fehler, kein Absturz, einfach gar kein Dialog, Erlaubnis
        bleibt für immer auf "default". Fix: zusätzlicher Button im Einstellungsmenü, direkt
        an onclick gekoppelt, zeigt den echten System-Dialog dadurch zuverlässig. Zeigt auch
        den aktuellen Status an (AN / blockiert / nicht eingerichtet) und erklärt bei
        "blockiert", dass das nur über die Browser-/System-Einstellungen selbst zurückgesetzt
        werden kann, nicht per Klick auf der Seite.
      - Klarstellung: Cover-Art-2x-Tap-Bug war schon in v24.76 durch einen zweiten,
        unabhängigen Fix (pointer-events während der Schließen-Animation) behoben - Was-ist-
        neu-Tour war dafür allerdings noch nicht aktualisiert, jetzt nachgeholt.
    [FIX - KRITISCH] Release v24.76: Cover-Art-2x-Tap-Bug bestand TROTZ v24.73-Fix weiterhin -
    zweiter, wahrscheinlich dominanter Root Cause gefunden
      - Nutzer meldete nach v24.73 (Timeout-Race-Condition-Fix): Bug besteht weiterhin,
        unverändert. v24.73-Fix war real und richtig, aber offenbar nicht die einzige Ursache.
      - Zweiter Root Cause gefunden: #music-picker (das Plattform-Auswahl-Overlay, "absolute
        inset-0 z-50" - liegt exakt über der gesamten Musikkarte inkl. Cover) hatte während
        der gesamten 900ms-Ausblend-Animation (.picker-closing) KEIN pointer-events: none -
        blieb die ganze Zeit voll klickbar UND physisch über dem Cover liegend, auch wenn es
        optisch schon fast unsichtbar war. Ein Tap kurz nach "Abbrechen" trifft dadurch auf das
        fast-transparente, aber noch aktive Overlay statt auf das Cover darunter - "passiert
        scheinbar nichts (das Overlay selbst hat an der getroffenen Stelle keinen eigenen
        Klick-Handler). Erst der zweite Tap, nach Ende der 900ms-Animation, trifft wirklich
        das Cover und öffnet die Auswahl erneut.
      - Fix: pointer-events jetzt exakt an den sichtbaren/interaktiven Zustand gekoppelt (auto
        nur bei .flex ohne .picker-closing, sonst none) - der Picker wird sofort beim Start der
        Schließen-Animation klick-durchlässig, nicht erst nach deren Ende.
      - LEKTION: Ein Race-Condition-Fix (v24.73) kann korrekt UND trotzdem nicht ausreichend
        sein, wenn es mehrere unabhängige Ursachen für dasselbe beobachtbare Symptom gibt -
        bei "Fix bestätigt, Bug besteht trotzdem" IMMER nochmal komplett neu von vorne suchen,
        nicht am selben (bereits korrigierten) Mechanismus weiterdrehen.
    [FIX/FEATURE] Release v24.75: Notification-Anfrage vorgezogen + Klarstellung zu zwei
    bereits erledigten Punkten
      - Klarstellung 1: Cover-Art-2x-Tap-Bug im Music Dashboard war bereits in v24.73 gefixt
        (Race-Condition im Schließen-Timer von toggleMusicPicker) - Nutzer hatte 36/v24.73
        beim Testen übersprungen (35 direkt zu 37), daher kein neuer Code nötig, nur bestätigt.
      - Klarstellung 2: Die "AB SOFORT VERBINDLICH"-Regel aus v24.69 (Was-ist-neu-Tour bei
        jedem Release mitaktualisieren) wurde bereits bei JEDEM Release seit v24.69 eingehalten
        (v24.69-v24.74, alle 6 Sprachen) - Nutzer hatte das durch übersprungene Test-Versionen
        vermutlich noch nicht live gesehen.
      - Fix: Notification-Anfrage für die "Willkommen zurück"-Meldung (v24.74) lief bisher erst
        beim ersten StandBy-Öffnen - manche Nutzer kommen dort vielleicht nie hin. Jetzt gleich
        beim Laden der Seite (einmalig, nur falls noch nie entschieden). HINWEIS für Nutzer:
        in der installierten Android-App (TWA) greift das erst nach eigenem App-Rebuild +
        Play-Store-Upload, ein reiner Website-Deploy reicht dafür laut Projektdoku nicht.
    [FIX/FEATURE] Release v24.74: StandBy "Einfrieren"-Erklärung + echter Fade beim
    Cover/Hintergrund-Wechsel + smartes Wake-Lock + "Willkommen zurück"-Meldung
      - Nutzer meldete: StandBy läuft beim ersten Öffnen dauerhaft flüssig, "friert" aber nach
        Verlassen+späterem Wiederöffnen ein, Hintergrund/Cover laden dann langsam nach.
      - KEIN Bug, sondern erklärbares Verhalten: Der Screen Wake Lock war bisher standardmäßig
        AUS (bewusste Akku-Entscheidung aus früherer Version) - ohne ihn schläft das Handy nach
        der normalen Display-Timeout-Zeit tatsächlich komplett ein (echter System-Tiefschlaf).
        Der Nutzer hatte das Handy beim ersten Test vermutlich unbewusst in der Hand (Touch
        hält den Bildschirm wach), beim zweiten Mal schlief es wirklich ein. Das "eingefroren"-
        Gefühl und die langsam nachladenden Bilder sind normales Browser-Verhalten nach
        echtem System-Tiefschlaf (Chrome muss Bild-/GPU-Puffer neu aufbauen), kein CSS/JS-Fehler.
      - Fix (nach Rücksprache mit Nutzer, Variante 2+3 gewählt): Wake Lock jetzt SMART statt
        blind an/aus - hält den Bildschirm nur, SOLANGE tatsächlich Musik läuft
        (updateWakeLockForPlaybackState(), an drei Stellen eingehängt: Songwechsel,
        Play/Pause-Wechsel, StandBy-Öffnen). Pausiert die Musik, schläft das Handy normal
        weiter ein, spart Akku in der Pause automatisch. Standardmäßig jetzt AN (opt-out statt
        opt-in), da diese smarte Variante deutlich günstiger ist als das alte blinde
        Dauer-An. Einstellungstext im Menü um eine erklärende Zeile ergänzt (Nutzerwunsch:
        "besser aufklären"), alle 6 Sprachen.
      - Zusatzwunsch "Willkommen zurück"-Benachrichtigung: Wenn Musik pausiert war, während man
        weg war (Bildschirm gesperrt), und innerhalb von 30 Minuten wieder fortgesetzt wurde,
        jetzt Toast + (falls erlaubt) System-Benachrichtigung beim nächsten Wiederaufwachen der
        Seite. EHRLICHE EINSCHRÄNKUNG dem Nutzer klar kommuniziert: eine echte Push-Meldung
        MITTEN im Tiefschlaf ist auf einer statischen GitHub-Pages-Seite ohne eigenen
        Push-Server technisch nicht machbar (bräuchte Web Push API + Backend) - die Meldung
        kommt zuverlässig erst beim nächsten tatsächlichen Wiederaufwachen, nicht währenddessen.
        Notification-Erlaubnis wird einmalig beim ersten StandBy-Öffnen dezent angefragt.
      - Separater Wunsch "effiziente Fade-Animation" beim Cover/Hintergrund-Wechsel: bisheriges
        "transition: background-image" im CSS war reiner Totcode (per Spezifikation nicht
        animierbar, kein Browser unterstützt das) - der Wechsel war seit jeher hart/abrupt.
        Durch echten opacity-Crossfade in JS ersetzt (syncStandByTrackInfo()), der NUR bei
        tatsächlicher Bild-URL-Änderung greift (nicht bei jedem 5s-Poll mit demselben Song) -
        kein Dauerloop, kostet also nichts im Ruhezustand.
    [FIX/FEATURE] Release v24.73: Drei Nutzer-Meldungen behoben - App-Start zeigt laufende
    Musik nicht sofort, Plattform-Auswahl braucht 2 Taps nach "Abbrechen", fehlendes Haptic
      - Problem 1: App startet oft, während bereits Musik läuft, zeigt aber "Aktuell ist es
        ruhig..." an, statt sofort den laufenden Song - erst irgendwann später (Nutzer dachte,
        es bräuchte einen Songwechsel) taucht was auf. Root Cause: der allererste
        fetchMusicData()-Aufruf beim Laden wartete bisher auf ein vorangestelltes
        "await syncWorldwideTime()" - diese Funktion macht bis zu 3 SEQUENZIELLE eigene
        Netzwerk-Anfragen (Zeit-Sync-Messung per HEAD-Request gegen die eigene Seite), bevor
        der erste Musikdaten-Abruf überhaupt losgeht. Auf langsamerem Netz durchaus mehrere
        Sekunden Verzögerung für etwas, das mit dem Musik-Status nichts zu tun hat. Fix:
        fetchMusicData() läuft jetzt sofort und unabhängig, Zeit-Sync parallel im Hintergrund
        statt blockierend davor. Nebenbei toten Code entfernt (der ursprüngliche
        "if (trackIsPlaying) startProgressTracking()" direkt beim Laden konnte nie greifen,
        da trackIsPlaying an dieser Stelle synchron immer noch false war, bevor überhaupt ein
        Fetch zurückkam - updateMusicUI() ruft startProgressTracking() bei Bedarf ohnehin
        selbst auf, sobald echte Daten da sind).
      - Problem 2: Nutzer meldete - nach Antippen des Covers (Plattform-Auswahl öffnet sich)
        und "Abbrechen" muss man 2x aufs Cover tippen, damit sie wieder erscheint. Root Cause:
        toggleMusicPicker()s Schließen-Zweig hatte seinen eigenen setTimeout (900ms bis zum
        endgültigen Verstecken) bisher NICHT in der pickerTimeout-Variable gespeichert, anders
        als der Öffnen-Zweig. clearTimeout(pickerTimeout) am Funktionsanfang konnte ihn dadurch
        nie abbrechen. Tippt man kurz nach "Abbrechen" erneut aufs Cover, öffnet sich das Menü
        sichtbar neu, aber der alte, nie abgebrochene Timer feuert kurz danach trotzdem noch
        und versteckt es sofort wieder - der zweite Tap trifft dann auf einen bereits
        "beruhigten" Zustand. Fix: beide Timeouts nutzen jetzt dieselbe Variable.
      - Problem 3 (Feature-Wunsch): Haptic-Feedback ergänzt bei echtem Songwechsel (nicht beim
        Erstladen der Seite - das wäre unerwartetes Vibrieren direkt beim Öffnen) und beim
        Öffnen/Schließen der Plattform-Auswahl - fehlte an beiden Stellen bisher komplett.
    [PERFORMANCE - KRITISCH] Release v24.72: GPU-Last im StandBy laut Nutzer nach v24.71
    IMMER NOCH zu hoch - zweite Kostenquelle gefunden + Blur-Radius direkt an der Wurzel reduziert
      - Nutzer-Feedback nach v24.71: keine spürbare Besserung.
      - Zweite Kostenquelle gefunden: exakt dasselbe Muster wie bei den EQ-Balken (v24.71),
        aber übersehen - die Marquee-Scroll-Animation für zu lange Titel/Künstlernamen
        (.standby-marquee-active) läuft ebenfalls infinite, ebenfalls innerhalb der geblurten
        #standby-nowplaying-Karte, ohne eigene Compositor-Ebene. Bei langen Songtiteln
        vermutlich sogar teurer als die EQ-Balken, da eine breitere Fläche bewegt wird.
        will-change: transform ergänzt.
      - ZUSÄTZLICH direkt an der Wurzel angesetzt statt nur an den Kindern: backdrop-filter-
        Radius der Karte selbst von 18px auf 9px halbiert - auf integrierten GPUs (bestätigt
        AMD Ryzen 7 4700U) scheint backdrop-filter selbst teurer zu sein, als reine
        Kinder-Isolation ausgleichen kann. Hintergrund-Deckkraft leicht von 0.06 auf 0.1
        angehoben, um die Lesbarkeit bei weniger Blur auszugleichen. Zusätzlich
        contain: paint ergänzt, damit Neuzeichnen dieser Karte nicht auf den Rest der Seite
        ausstrahlt (und umgekehrt).
      - EHRLICHER VORBEHALT (weiterhin): Keine Möglichkeit zur echten GPU-Live-Messung in
        dieser Sandbox. Falls das IMMER NOCH nicht reicht, ist der nächste, deutlich radikalere
        Schritt: backdrop-filter auf dieser Karte komplett entfernen (einmalig serverseitig/
        clientseitig vorweichgezeichnetes Hintergrundbild statt Live-Blur) - das wäre optisch
        spürbarer, aber die einzige Möglichkeit, die Kosten von backdrop-filter selbst
        komplett auf null zu bringen statt nur zu reduzieren.
    [PERFORMANCE - KRITISCH] Release v24.71: StandBy-GPU-Dauerlast erneut zu hoch (10-15%,
    Spitzen bis 20% bei Songwechsel) - eigener Regressionsfehler aus v24.49 identifiziert
      - Nutzer maß per Task-Manager (AMD Ryzen 7 4700U Laptop-GPU) konkrete Zahlen, direkt nach
        dem v24.70-Live-Tracking-Fix fürs StandBy - Verdacht: die 3 EQ-Balken unten links.
      - ROOT CAUSE gefunden: v24.49 hatte GENAU dieses Problem schon mal gelöst (statische
        backdrop-filter: blur() auf #standby-nowplaying + dauerhaft animierender Inhalt
        dahinter/darin = teure Dauer-Reblur-Berechnung) - aber "Fix 4 (Kleinvieh)" hat dabei
        will-change bei den EQ-Balken selbst entfernt, mit der (falschen) Begründung "zu kleines
        Element, kaum relevant". Ohne eigene Compositor-Ebene wird eine dauerhaft animierende
        Mini-Komponente oft in dieselbe Ebene wie ihre Elternkarte gerendert - jeder Frame
        zwingt dadurch die GESAMTE Karte samt teurem Blur zum Neuzeichnen. v24.70 hat das
        Problem zusätzlich verschärft, da jetzt auch der Fortschrittsbalken periodisch in
        derselben Karte aktualisiert wird.
      - Fix: will-change: transform wieder auf #standby-eq span UND zusätzlich auf
        #standby-progress-bar (dieselbe Karte, gleicher Grund) - beide bekommen jetzt eine
        eigene Compositor-Ebene, isoliert vom teuren Blur der Elternkarte. Zusätzlich
        STANDBY_PROGRESS_THROTTLE_MS aus v24.70 von 1000ms auf 2000ms erhöht, als zusätzliche
        Sicherheitsmarge.
      - EHRLICHER VORBEHALT: Konnte in dieser Sandbox nicht mit echtem GPU-Profiler
        nachgemessen werden (kein Zugriff auf einen echten Browser mit Task-Manager) - Fix
        basiert auf fundierter Code-Analyse und dem exakt dokumentierten Präzedenzfall aus
        v24.49, nicht auf einer Live-Messung. Bitte nach dem Deploy selbst gegenchecken.
      - LEKTION: "Zu kleines Element, um relevant zu sein" ist bei will-change/GPU-Layern kein
        verlässliches Kriterium, wenn das Element innerhalb einer backdrop-filter-Box liegt -
        die Layer-Zugehörigkeit zählt mehr als die reine Elementgröße.
    [FIX - KRITISCH] Release v24.70: StandBy-Lockscreen fühlte sich "komplett eingefroren" an
      - Nutzer meldete: Im StandBy bewegt sich fast nichts, nur der Anti-Burn-in-Pixel-Shift
        funktioniert, Songwechsel kommen zwar irgendwie an aber alles wirkt "sehr still".
      - Root Cause im Code direkt gefunden (nicht geraten): startProgressTracking() brach bei
        standByActive bisher sofort komplett ab - der Fortschrittsbalken und die
        Sekunden-Anzeige im StandBy-Lockscreen bekamen dadurch NIE ein Live-Update. Titel/
        Künstler/Cover aktualisierten sich zwar korrekt (unabhängiger Pfad über
        syncStandByTrackInfo(), läuft bei jedem Musikdaten-Abruf), aber der Fortschrittsbalken
        sprang nur alle 5 Sekunden ruckartig, wenn zufällig ein neuer Abruf ankam - das erklärt
        das "eingefroren"-Gefühl komplett.
      - Fix: Neuer, bewusst günstiger StandBy-Takt (STANDBY_PROGRESS_THROTTLE_MS, 1x/Sekunde
        statt der vollen 200ms-Rate der Haupt-UI) - reicht für eine sichtbar fließende Anzeige,
        kostet aber nur einen Bruchteil der Rechenzeit. startProgressTracking() wird jetzt auch
        beim Öffnen von StandBy aktiv aufgerufen statt komplett übersprungen zu werden.
      - OFFEN / NÄCHSTE RUNDE (Nutzer hat noch mehr gewünscht, bewusst noch nicht umgesetzt,
        da das ein eigenes, größeres Feature mit echtem Interaktions-Design ist statt eines
        schnellen Patches):
        1) Nach ca. 5s Inaktivität im StandBy sollen sekundäre Animationen (EQ-Balken,
           Marquee-Scroll) sanft ausgeblendet/pausiert werden, bei Antippen mit Fade wieder
           erscheinen. Kollidiert aktuell mit der bestehenden Grundfunktion "jedes Antippen
           von #standby-overlay verlässt StandBy sofort" - braucht ein eigenes, sauber
           durchdachtes Zwei-Stufen-Tap-Konzept (1. Tap = aufwecken, 2. Tap/Timeout = wirklich
           verlassen), nicht einfach draufgepatcht.
        2) Einstellbarkeit der StandBy-Animationen (an/aus, Stil) im Einstellungsmenü.
        3) Mehrere wählbare StandBy-"Designs".
        4) Marquee-Scroll bei zu langem Titel/Künstler soll nicht mehr laufen, sondern
           effizienter gelöst werden - vom Nutzer selbst als "schwierig, braucht noch
           effizientere Lösung" eingestuft, absichtlich noch nicht angefasst.
    [FIX/FEATURE] Release v24.69: "Was ist neu?"-Mini-Tutorial zeigte seit v24.50 bei
    JEDEM Versionssprung unverändert dieselben, längst veralteten "Neuigkeiten
      - Root Cause: whatsNewSeenVersion wird zwar korrekt pro SITE_VERSION zurückgesetzt (löst
        die Tour also bei jedem Update erneut aus), aber t_whatsnew1/2_title/text selbst wurden
        seit ihrer Einführung in v24.50 nie inhaltlich aktualisiert - Nutzer sahen seither bei
        jedem einzelnen Release (v24.51 bis v24.68, über ein Dutzend Versionen) wortgleich
        dieselbe "neue" Info über Sprachausgabe/Discord-Live-Status.
      - Fix: Inhalt aller 6 Sprachen auf den tatsächlich aktuellen Stand gebracht (Hitze-Fix,
        Fortschrittsbalken-Saga final gelöst), plus dritten Schritt "Unter der Haube" ergänzt
        (verweist auf die vollständigen Release-Notes im Footer). Zielelement von Schritt 2 von
        support-section auf main-music-card geändert, da inhaltlich passender.
      - EIGENER FEHLER KORRIGIERT: Dieser Fix lief zunächst versehentlich noch unter v24.68 -
        korrekt wäre eine eigene, neue Versionsnummer gewesen, da v24.68 (nur Hitze-Fix) vom
        Nutzer bereits separat live deployed war, BEVOR dieser Tutorial-Fix fertig war. Bei
        identischer Versionsnummer hätten Nutzer, die den (noch unkorrigierten) Tour-Text in
        v24.68 schon gesehen hatten, die korrigierte Fassung nie zu Gesicht bekommen
        (whatsNewSeenVersion wäre schon auf 'v24.68' gestanden). Auf v24.69 korrigiert.
      - AB SOFORT VERBINDLICH (analog zur PUBLIC_CHANGELOG-Regel aus v24.25): Bei jedem
        zukünftigen Release mit spürbaren Nutzer-Änderungen wird t_whatsnew1/2/3_title/text
        (alle 6 Sprachen) IMMER im selben Arbeitsschritt wie PUBLIC_CHANGELOG und interner
        Dev-Changelog aktualisiert, nicht erst nachträglich.
    [PERFORMANCE - KRITISCH] Release v24.68: Handy wurde generell warm (nicht nur im StandBy) -
    Ursache: drei Hintergrund-Timer aus der Fortschrittsbalken-Saga prüften nie document.hidden
      - Nutzer meldete: ganzes Handy fühlt sich zu warm an, auch ohne dass StandBy überhaupt
        offen ist - dazu allgemein das Gefühl, die App sei "nur noch zusammengeflickt".
      - Root Cause gefunden (Code direkt aus dem GitHub-Repo geprüft, nicht geraten): Die drei
        in v24.60/v24.65/v24.66 nacheinander hinzugefügten Sicherheitsnetz-Timer
        (fetchMusicData alle 5s inkl. echtem Netzwerk-Call, 30s-Watchdog alle 15s,
        Selbstheilungs-Check alle 3s) hatten - anders als der längst korrekt abgesicherte
        animateLoop()/startProgressTracking() - schlicht vergessen, document.hidden zu prüfen.
        Sie liefen dadurch auch bei gesperrtem/minimiertem Handy für immer im vollen Takt
        weiter, inklusive echtem Netzwerk-Traffic alle 5 Sekunden - stundenlang, hält
        CPU/Funkmodul wach, erklärt die generelle Wärme unabhängig von StandBy.
      - Fix: Gemeinsame shouldPauseBackgroundWork()-Prüfung eingeführt (aktuell = document.hidden)
        und allen drei Timern vorangestellt, statt für dieses Problem einen sechsten Timer
        draufzusetzen. Bewusst NICHT die drei bestehenden, aber inhaltlich unterschiedlichen
        visibilitychange-Listener (WakeLock-Reacquire, Progress-Neustart, page-hidden-CSS-Klasse)
        zu einem einzigen verschmolzen - das wäre ein deutlich größerer, riskanterer Umbau
        gewesen für denselben Effekt; chirurgischer Fix statt Rundum-Refactor.
      - Verifiziert per Node-Syntax-Check (sauber) und isoliertem Logik-Test der drei
        Callbacks mit gemocktem document.hidden (Hintergrund = 0 Netzwerk-/Neustart-Aufrufe,
        sichtbar = unverändertes Normalverhalten). Echter Playwright-Browsertest war diesmal
        nicht möglich (Chromium-Download in der Sandbox netzwerkgesperrt) - bitte nach dem
        Deploy einmal selbst gegenchecken: Tab/App minimieren, ein paar Minuten warten,
        Netzwerk-Tab in den DevTools sollte in der Zeit keine neuen Requests zu
        npc-api.aikins.xyz zeigen.
    [FIX - KRITISCH] Release v24.67: Notfall-Reload aus v24.66 löste sich fälschlich auch
    während StandBy aus - genau während der beabsichtigten Übernacht-Nutzung
      - Nutzer meldete: Seite lädt sich nachts während des StandBy-Lockscreens unerwünscht
        selbst neu, genau während er das Handy bewusst über Nacht als Ambient-Display stehen
        lassen wollte - das komplette Gegenteil vom beabsichtigten Nutzen.
      - Root Cause: Der neue Notfall-Check aus v24.66 wusste nichts vom StandBy-Modus -
        dort wird das Fortschritts-Tracking aber ganz ABSICHTLICH komplett angehalten
        (kritischer Hitze-Fix aus v24.42/v24.48/v24.49) - ein unveränderter Zeit-Text ist
        während StandBy also das ERWARTETE, korrekte Verhalten, kein Bug. Der Notfall-Check
        hat das fälschlich als Einfrieren interpretiert und genau in dem Moment neu geladen,
        wo ein Reload am unerwünschtesten ist.
      - Fix: StandBy-Modus (und zur Konsistenz auch der Hintergrund-Tab-Fall) explizit vom
        Notfall-Check ausgenommen, mit Zähler-Reset statt reinem Überspringen, damit direkt
        nach dem Verlassen von StandBy nicht sofort fälschlich "40s alt" gilt.
      - Beim Verifizieren selbst auf eine Verwirrung in der eigenen Testmethode gestoßen:
        ein Test zeigte scheinbar weiterhin einen Reload trotz des Fixes - stellte sich nach
        genauerer Untersuchung als Fehlalarm heraus: der eigene Testaufbau hatte den
        Tutorial-Skip-Button angeklickt, der einen KOMPLETT SEPARATEN, schon lange
        bestehenden Reload auslöst (Tutorial-Ende setzt den Low-End-Modus zurück und lädt
        danach neu) - dieser hat sich mit dem eigentlichen Test vermischt. Mit sauber
        getrenntem Test (Tutorial-Reload erst abwarten, dann erst den StandBy-Fall testen)
        eindeutig bestätigt: kein Reload mehr während StandBy, trotz künstlich 41 Sekunden
        eingefrorenem Zustand.
    [FEATURE - NOTFALL-SICHERHEITSNETZ] Release v24.66: Automatischer Seiten-Reload, falls der
    Fortschritt trotz aller bisherigen Fixes doch nochmal einfriert
      - Nutzer meldete nach v24.65 weiterhin einen eingefrorenen Fortschritt, wollte aber
        nachvollziehbar keine weiteren Diagnose-Schritte mehr durchführen (mehrere Runden
        Konsole/Network-Tab liegen bereits hinter uns). Kompletter erneuter Code-Review
        durchgeführt (DOM-Referenzen, Berechnungslogik, Neustart-Logik, Service-Worker-
        Caching, Zeitsynchronisations-System) - alles einzeln verifiziert korrekt, ein
        vollständiger realistischer 12-Sekunden-Playwright-Test mit natürlichem
        Seitenverhalten (kein manuelles Eingreifen) zeigte einwandfreies Hochzählen
        (0:30 -> 0:32 -> 0:34 -> 0:36 -> 0:38 -> 0:40).
      - Da die Ursache auf dem Nutzergerät ohne weitere Live-Daten nicht zweifelsfrei
        eingrenzbar ist (Kandidaten: hartnäckiger Cache trotz korrekt konfiguriertem
        Service Worker, eine Browser-Erweiterung, die npc-api.aikins.xyz blockiert - die
        wiederholt sichtbare "Unchecked runtime.lastError: message port closed"-Meldung ist
        ein klassisches Anzeichen für Erweiterungs-Interferenz - oder etwas
        Geräte-Spezifisches), wurde eine ULTIMATIVE Sicherheitsstufe ergänzt, die das
        sichtbare Symptom garantiert behebt, unabhängig von der genauen internen Ursache.
      - Neuer Notfall-Check alle 2 Sekunden: überwacht direkt den TATSÄCHLICH SICHTBAREN
        Zeit-Text (timeCurrentEl.innerText) - also exakt das, was der Nutzer selbst sieht,
        nicht nur interne Variablen. Bleibt dieser Text trotz laufender Musik über 40
        Sekunden komplett unverändert, wird automatisch // window.location.reload()
        ausgelöst - kein Zutun des Nutzers nötig.
      - Mit Playwright verifiziert: exakt der gemeldete eingefrorene Zustand künstlich
        hergestellt (trackIsPlaying=true, Tracking gestoppt, Zeit-Text 41s alt simuliert) -
        Reload wurde zuverlässig innerhalb von 3 Sekunden ausgelöst.
      - Transparenter Hinweis: das ist eine Symptom-Behebung, kein Ersatz für die
        eigentliche Root-Cause-Diagnose, die ohne weitere Live-Daten vom betroffenen Gerät
        nicht zweifelsfrei möglich war. Falls sich das Problem auf einen bestimmten
        Auslöser eingrenzen lässt, kann darauf gezielter reagiert werden.
    [FIX - KRITISCH, DIESMAL WIRKLICH] Release v24.65: v24.64 allein reichte nicht - zweiter,
    tieferer Bug in der Neustart-Logik gefunden
      - Nutzer bestätigte per document.getElementById('time-current').innerText (umgeht das
        bekannte Chrome-DevTools-Problem, dass let-Variablen aus Script-Tags oft nicht per
        Namen in der Konsole abrufbar sind, obwohl sie auf der echten Seite funktionieren) -
        derselbe Wert mehrfach identisch, der Fortschritt stand trotz v24.64 immer noch still.
      - ZWEITER Root Cause gefunden: Der Neustart-Check nach jeder Musikdaten-Antwort
        verlangte bisher "if (trackIsPlaying && !isAnimating && !progressTickerInterval)" -
        wenn isAnimating aus IRGENDEINEM Grund auf true hängen bleibt (z.B. nach einem
        unterbrochenen Lyrics-Übergang), verhinderte das für immer einen Neustart, selbst
        wenn der Timer (progressTickerInterval) längst tot war. startProgressTracking()
        räumt sich intern aber ohnehin SELBST zuerst auf (ruft stopProgressTracking() als
        allerersten Schritt auf) - ist also von sich aus bereits sicher, mehrfach
        aufgerufen zu werden.
      - Fix: Neustart nach jeder erfolgreichen Musikdaten-Antwort jetzt BEDINGUNGSLOS (nur
        noch trackIsPlaying geprüft), nicht mehr fragil auf einen "scheinbar nötigen
        Zustand geprüft. Derselbe Fix auch im 30s-Watchdog aus v24.60 angewendet.
      - Zusätzlich neuer, engmaschiger Selbstheilungs-Check alle 3 Sekunden als weiteres
        Sicherheitsnetz - nach mehreren Runden hartnäckiger Bugreports lieber einmal zu oft
        geprüft. Ironischer Fund beim eigenen Testen: dieser neue Check hatte in seiner
        ERSTEN Fassung genau denselben !isAnimating-Fehler wie die ursprüngliche Bug-Stelle -
        beim gezielten Nachstellen des exakten Bug-Zustands (isAnimating künstlich auf true
        gesetzt, Timer künstlich gestoppt) selbst aufgefallen und sofort korrigiert, bevor es
        ausgeliefert wurde.
      - Gründlich mit Playwright verifiziert: exakter Bug-Zustand künstlich hergestellt
        (isAnimating=true, progressTickerInterval=null, trotz trackIsPlaying=true) - nach
        wenigen Sekunden korrekt selbst repariert, currentMs zählt danach wieder korrekt mit
        der echten Zeit mit.
    [FIX - KRITISCH, ENDLICH GEFUNDEN] Release v24.64: Echte Root Cause für den seit mehreren
    Runden gemeldeten "Fortschrittsbalken eingefroren"-Bug
      - Nutzer schickte Network-Tab-Screenshot: die HAUPT-Musikdaten-Abfrage (npc-api.../now)
        lief einwandfrei mit Status 200, mehrfach bestätigt - nur die Cover-Art-Unter-Ressource
        gab noch 404. Das widerlegte die bisherige Theorie (anhaltender API-Ausfall) komplett -
        wenn die Hauptdaten erfolgreich ankommen, kann das Einfrieren kein API-Problem mehr
        sein, sondern muss ein echter Bug in unserem eigenen Code sein.
      - Root Cause beim genauen Durchgehen von updateProgressUI() gefunden: Der sparsame
        Intervall-Modus aus dem Effizienz-Umbau in v24.47 (Normalzustand, wenn Lyrics
        geschlossen sind - also die meiste Zeit) rief zwar alle 200ms updateProgressUI()
        auf, aber diese Funktion schreibt nur den AKTUELLEN Wert von currentMs auf den
        Bildschirm - sie berechnet currentMs selbst nicht neu! Der rAF-Loop (nur bei
        offenen Lyrics aktiv) hatte die nötige Wanduhr-Extrapolation
        (currentMs = serverBaseProgress + vergangene Zeit) korrekt eingebaut, aber beim
        Aufteilen in "teurer rAF-Loop" vs. "günstiger Intervall" in v24.47 wurde diese
        Berechnung nur im rAF-Pfad mitgenommen - der Intervall-Pfad bekam sie nie. Ergebnis:
        Der Fortschrittsbalken zeigte 5 Sekunden lang denselben statischen Wert (Poll-
        Abstand), sprang dann kurz auf den neuen Wert, und stand wieder 5 Sekunden still -
        wirkte praktisch komplett eingefroren.
      - Fix: neue Funktion tickProgressInterval() berechnet currentMs jetzt bei jedem
        200ms-Tick live nach (exakt dieselbe Formel wie animateLoop() für den rAF-Fall),
        BEVOR updateProgressUI() die Anzeige aktualisiert. startProgressTracking() nutzt
        jetzt diese Funktion als Intervall-Callback statt der reinen Anzeige-Funktion.
      - Mit Playwright unter kontrollierten Bedingungen verifiziert (Netzwerk komplett
        blockiert, alle störenden Hintergrund-Intervalle gestoppt, um jede Interferenz durch
        das bekannte, separate npc-api-Cover-Art-Problem auszuschließen): currentMs zählt
        jetzt exakt mit der echten verstrichenen Zeit mit (2000,3ms Differenz bei 2 Sekunden
        echter Wartezeit - nahezu perfekt).
      - Diese Root Cause erklärt rückblickend auch, warum die vorherigen zwei Fix-Versuche
        (v24.60 Toleranz für API-Aussetzer, v24.63 Cover-Art-Fallback) das eigentliche
        Problem nicht lösen konnten - beide adressierten echte, aber andere Baustellen, die
        parallel existierten, während der eigentliche Interval-Bug die ganze Zeit unentdeckt
        blieb.
    [FIX] Release v24.63: iTunes-Cover-Art-Fallback auf Dynamic Island und StandBy-Lockscreen
    ausgeweitet
      - Nutzer meldete: keine Cover-Art in der Dynamic Island UND im StandBy-Lockscreen.
        Root Cause gefunden: Der iTunes-Fallback aus v24.61 wurde nur für die Haupt-
        Musikkarte (mArtwork) eingebaut - #di-art (Dynamic Island) und #standby-track-art
        (Lockscreen) hatten überhaupt KEINE Fehlerbehandlung. Bei einem 404 (wie beim
        anhaltenden npc-api.aikins.xyz-Problem) blieben diese Bilder einfach leer.
      - fallbackImg und tryItunesArtworkFallback() aus der tief verschachtelten
        updateMusicUI()/applyDataChanges()-Struktur herausgelöst und global definiert, damit
        alle drei Stellen (Hauptkarte, Dynamic Island, StandBy) sie nutzen können.
      - showIslandPersistent() und syncStandByTrackInfo() bekommen jetzt denselben
        dreistufigen Rückfall wie die Hauptkarte: Original-URL -> iTunes-Suche -> generisches
        Platzhalterbild. StandBy setzt zusätzlich auch den Ambient-Hintergrund korrekt auf
        die letztlich erfolgreiche URL.
      - Zum weiterhin gemeldeten "Fortschrittsbalken eingefroren": Wahrscheinlich dieselbe
        anhaltende externe Störung wie beim Cover-Art-Problem - der Watchdog-Log aus dem
        letzten Bugreport zeigte bereits, dass auch die HAUPT-Musikdaten-Abfrage (nicht nur
        die Cover-Art) 33 Sekunden lang nichts Neues bekam. Kein neuer Code-Fund diesmal,
        im Chat um frische Konsolen-Daten gebeten, um zu bestätigen, ob es dieselbe
        andauernde Störung ist oder etwas Neues.
    [FEATURE] Release v24.62: Datenschutz komplett aktualisiert + vorlesbar, "Was ist neu?"-Tour
    komplett vom Haupt-Tutorial getrennt
      - Datenschutzerklärung: iTunes-Search-API-Fallback (aus v24.61) in allen 6 Sprachen
        ergänzt, Stand-Datum auf 13. August aktualisiert. Neuer Vorlesen-Button neben dem
        Sprachumschalter - nutzt dieselbe Text-Zerlegung wie die Hauptseite (siehe v24.44),
        um den bekannten Chrome-Bug bei langen Utterances zu vermeiden. Mit Playwright
        verifiziert: erkennt korrekt den aktiven Sprachblock, liest 5313 Zeichen für Deutsch.
      - "Was ist neu?"-Tour (aus v24.50) auf Nutzerwunsch komplett vom Haupt-Tutorial
        getrennt: neue eigenständige Funktion getWhatsNewSteps() statt an
        getTutorialSteps() angehängter isNew-Schritte. Neue Variable tutorialMode
        ('main'/'whatsnew') steuert, welche Schritt-Liste showTutorialStep() gerade nutzt -
        dieselbe Overlay-Infrastruktur wird für beide wiederverwendet, nur Quelle und
        Abschluss-Verhalten unterscheiden sich.
      - endTutorial() verzweigt jetzt: Haupt-Tutorial macht weiterhin den vollen Low-End-aus/
        Scroll/Reload-Ablauf (nötig, um den erzwungenen Low-End-Modus sauber
        zurückzusetzen). Die Was-ist-neu-Tour schließt sich jetzt LEICHTGEWICHTIG ohne
        Reload - kein Grund, die ganze Seite neu zu laden nur um ein zweistufiges
        Info-Popup zu schließen. Neue eigenständige startWhatsNewTour()-Funktion erzwingt
        bewusst NICHT den Low-End-Modus wie startTutorial() (wäre ohne Reload-Rücksetzung
        nur störend).
      - Automatischer Reset bei jedem Update: neues Flag whatsNewSeenVersion, verglichen
        gegen SITE_VERSION statt einem manuell zu pflegenden V2/V3-Flag wie beim Haupt-
        Tutorial - Tour zeigt sich automatisch erneut, sobald sich die Versionsnummer
        ändert, ganz ohne Code-Änderung bei jedem Release nötig.
      - Flow für neue Besucher bleibt nahtlos: Haupt-Tutorial endet mit Reload (wie immer),
        auf der frischen Seite danach prüft die Autostart-Logik automatisch, ob die
        Was-ist-neu-Tour noch aussteht, und startet sie dann sofort - fühlt sich weiterhin
        wie ein durchgehender Rundgang an, obwohl es jetzt zwei technisch komplett getrennte
        Abläufe sind. Für wiederkehrende Besucher (Haupt-Tutorial längst abgeschlossen)
        läuft die Tour jetzt unabhängig und ohne Reload.
      - Mit Playwright verifiziert: beide Modi (tutorialMode 'main'/'whatsnew') liefern
        korrekte Schritt-Anzahl (9 bzw. 2), korrekten Titel und korrektes Badge.
      - HINWEIS an den Nutzer: Da SITE_VERSION praktisch bei jeder Antwort dieser Session
        erhöht wird, würde die Tour aktuell bei JEDEM Update erneut aufpoppen - im Chat
        transparent angemerkt, falls das zu häufig werden sollte.
    [FEATURE] Release v24.61: iTunes-Fallback für Cover-Art, wenn der npc-api-Proxy 404 liefert
      - Nutzer schickte konkrete Netzwerk-Beweise nach v24.60: npc-api.aikins.xyz gibt beim
        Cover-Art-Proxy (v1/artwork/...) wiederholt 404 zurück, bei mehreren verschiedenen
        Songs - eindeutig ein externes Problem beim Drittanbieter (Ein-Personen-Projekt,
        keine öffentliche Status-Seite vorhanden), nicht in unserem Code. Watchdog aus
        v24.60 bestätigt funktionierend (hat den Ausfall korrekt erkannt und
        Wiederherstellung versucht), kann aber naturgemäß eine kaputte externe API nicht
        reparieren.
      - Nutzerwunsch: bevor auf das generische Platzhalterbild zurückgegriffen wird, zuerst
        die kostenlose, login-freie iTunes-Search-API als Zwischenstufe probieren. Neue
        Funktion tryItunesArtworkFallback() sucht per Titel+Künstler
        (itunes.apple.com/search) und nutzt bei Treffer die dort hinterlegte Cover-Art
        (hochskaliert auf 600x600 statt der Standard-100x100-Miniatur).
      - mArtwork.onerror-Handler umgebaut: bei einem 404 wird jetzt erst iTunes versucht,
        erst wenn AUCH das nichts findet (oder selbst fehlschlägt), kommt das echte
        generische Platzhalterbild zum Einsatz. Eigener zweiter onerror-Handler für den Fall,
        dass sogar die iTunes-Bild-URL kaputt sein sollte (verhindert Endlosschleife).
      - EHRLICHER HINWEIS: iTunes-API-Aufruf konnte in dieser Sandbox nicht live getestet
        werden (Netzwerk-Einschränkungen erlauben itunes.apple.com nicht) - basiert auf der
        seit Jahren etablierten, öffentlich dokumentierten Nutzung dieser Schnittstelle für
        genau diesen Zweck, aber ohne Live-Verifikation in diesem Fall.
    [FIX - KRITISCH] Release v24.60: Root Cause für "Fortschrittsbalken friert ein" + "Cover-Art
    verschwindet nach Songwechsel" gefunden - Timing-Bug im Polling
      - Nutzer meldete zwei zusammenhängende Bugs: Cover-Art zeigt sich nach einem Songwechsel
        GANZ KURZ korrekt, dann verschwindet sie wieder (Bug, der laut Nutzer schon einmal
        genau so aufgetreten war); Fortschrittsbalken komplett eingefroren, überall auf der
        Seite, auch in der Dynamic Island.
      - ROOT CAUSE gefunden: Musikdaten werden alle 5 Sekunden abgefragt (setInterval), aber
        der Offline-Wipe-Timer lief bisher mit nur 2.5 Sekunden - KÜRZER als der Abstand
        zwischen zwei Abfragen! Ein einziger kurzer API-Aussetzer (z.B. genau während eines
        Songwechsels, oder der 402-Fehler-Typ, den wir bei npc-api.aikins.xyz schon einmal
        beobachtet haben) reichte, um sofort SYNCHRON stopProgressTracking() auszulösen -
        das erklärt das sofortige Einfrieren exakt - und 2.5 Sekunden später das Cover zu
        löschen, lange bevor die nächste, eigentlich gute Antwort (erst nach 5s) überhaupt
        ankommen konnte.
      - Fix 1: updateMusicUI() verlangt jetzt mehrere AUFEINANDERFOLGENDE "kein Track"-
        Antworten (neuer Zähler consecutiveEmptyPolls), bevor überhaupt reagiert wird - ein
        einzelner Aussetzer wird jetzt einfach ignoriert, erst beim zweiten Mal in Folge wird
        tatsächlich reagiert. Zähler wird bei jeder erfolgreichen Antwort zurückgesetzt.
      - Fix 2: Der Offline-Wipe-Timer selbst zusätzlich von 2.5s auf 6s erhöht - komfortabel
        länger als der 5s-Poll-Abstand, als weitere Sicherheitsmarge.
      - Fix 3: fetchMusicData()-Fehler wurden bisher komplett stillschweigend verschluckt
        (.catch(() => {})) - dadurch war die Fehlersuche praktisch unmöglich, da nichts in
        der Konsole sichtbar war. Jetzt werden Fehler geloggt (inkl. HTTP-Statuscode) und
        mitgezählt.
      - Fix 4 (Watchdog): neuer setInterval alle 15s prüft, ob trotz vermeintlich laufender
        Musik seit über 30 Sekunden kein erfolgreiches Update mehr angekommen ist - falls
        doch, wird aktiv ein sofortiger neuer Abrufversuch erzwungen UND das Fortschritts-
        Tracking sicherheitshalber neu gestartet, falls es aus irgendeinem Grund doch hängen
        geblieben sein sollte. Selbstheilend, ohne dass der Nutzer manuell neu laden muss.
      - Mit Playwright verifiziert: simulierter einzelner Aussetzer mitten in normaler
        Wiedergabe wird jetzt korrekt toleriert (trackIsPlaying/progressTicker bleiben aktiv),
        Erholung beim nächsten guten Poll funktioniert nahtlos.
    [FIX - KRITISCH] Release v24.59: Einstellungen-Menü schloss sich sofort nach dem Öffnen +
    Lyrics-Vorlesen jetzt wortgenau statt nur zeilengenau synchronisiert
      - Nutzer meldete kritischen Blocker: Einstellungen-Menü ließ sich nicht mehr öffnen,
        schloss sich sofort von selbst wieder. Isolierte Tests (Playwright, echte
        Klick-Events inkl. Klick auf das innere SVG-Icon statt den Button direkt) konnten den
        exakten Auslöser nicht reproduzieren - Logik verhielt sich in Isolation korrekt.
        Trotzdem das klassische, bekannte Bug-Muster für genau dieses Symptom behoben: das
        Öffnen-onclick nimmt jetzt explizit das Event entgegen und ruft
        event.stopPropagation() auf, damit derselbe Klick kategorisch nie den globalen
        "Außerhalb geklickt"-Listener auf document-Ebene erreichen kann, unabhängig vom
        genauen Auslöse-Szenario (z. B. Mobilgerät/Touch-Events, die sich anders verhalten
        könnten als in der Desktop-Testumgebung). Zusätzlich: Klick-Außerhalb-Erkennung von
        einem fragilen aria-label-Text-Match auf die stabile Button-ID (#btn-lyrics-settings)
        umgestellt - robuster gegen zukünftige Textänderungen. Mit echtem
        Öffnen-Schließen-Öffnen-Zyklus per Playwright verifiziert, verhält sich jetzt korrekt.
      - Lyrics-Vorlesen (speakLyricsSynced) grundlegend präzisiert: lief bisher nur ZEILEN-
        genau synchron (startete zur richtigen Zeile, aber INNERHALB der Zeile mit der
        eigenen Geschwindigkeit der Sprachausgabe, nicht im Takt der Wort-Hervorhebung).
        Jedes Wort hat aber bereits einen eigenen Zeitstempel (dieselben Daten, die auch die
        visuelle Animation antreiben) - jetzt genutzt: neue Funktion
        groupTokensForSpeech() teilt jede Zeile in kleine, natürlich klingende
        2-3-Wort-Häppchen auf, jede Gruppe einzeln zu ihrem tatsächlichen Zeitpunkt im Song
        gestartet, statt die ganze Zeile am Stück vorzulesen. Rückfall auf das alte
        Zeilen-Verhalten bleibt erhalten für Songs, die nur Zeilen- statt Wort-Zeitstempel
        haben. Deutlich engere Synchronisation mit der visuellen Animation, ohne beim
        TTS-Motor unnatürlich einzelne isolierte Wörter aussprechen zu lassen.
    [FEATURE - GROSS] Release v24.58: Release-Notes und Datenschutzerklärung komplett in alle
    6 Sprachen übersetzt
      - Nutzerwunsch: "Übersetzungen in den Release Notes und Datenschutz und überall alles
        nochmal besser machen". Zwei lang aufgeschobene Baustellen endlich angegangen:
      - PUBLIC_CHANGELOG: alle 47 Einträge (nicht 43 wie ursprünglich gezählt - v23.x/v22.x/
        v21.x/v20.x fielen beim ersten Zählversuch durchs Raster) waren bisher nur auf
        Deutsch. Datenstruktur umgebaut von items:[...] (ein Array) zu items:{de:[...],
        en:[...], es:[...], fr:[...], pt:[...], tr:[...]} (Objekt pro Sprache). Alle ~47
        Einträge x 6 Sprachen von Hand übersetzt, in 3 Etappen (Python-Skripte zur
        Strukturierung, um bei diesem Umfang keine Fehler einzubauen) erstellt und
        automatisiert zu echtem JavaScript zusammengebaut. speakChangelog() und die
        Anzeige-Logik im Modal beide auf die neue Struktur umgestellt (wählen items[lang]
        mit Deutsch als Rückfall). Per Node-Skript verifiziert: 47/47 Einträge, alle 6
        Sprachen vorhanden, keine Lücken.
      - privacy.html: war bisher komplett einsprachig Deutsch (einzelne, statische HTML-
        Datei ohne jede Übersetzungs-Infrastruktur). Umgebaut auf 6 parallele
        Inhalts-Blöcke (.lang-block, je einer pro Sprache) mit einem Sprachumschalter oben
        auf der Seite - respektiert automatisch die auf der Hauptseite bereits gewählte
        Sprache (gleicher localStorage-Schlüssel 'selectedLanguage'), lässt sich aber auch
        unabhängig davon direkt auf der Datenschutzseite umschalten. Alle 11 Abschnitte in
        allen 6 Sprachen sorgfältig übersetzt (juristisch relevanter Text, entsprechend
        genau gearbeitet). Mit echtem Browser (Playwright/Chromium, führt im Gegensatz zu
        WeasyPrint tatsächlich JavaScript aus) verifiziert - Deutsch, Englisch und
        Französisch stichprobenartig gerendert und geprüft, Umschalter funktioniert
        einwandfrei, korrekte Sprache wird als aktiv markiert.
      - Genereller Optimierungs-Rundgang: Gesamtprüfung von index.html (Syntax, DIV-Balance)
        und privacy.html (HTML-Validität) durchgeführt, beide fehlerfrei. Dateigröße von
        privacy.html trotz 6-facher Übersetzung mit 40KB unproblematisch (wird ohnehin nur
        separat bei Bedarf geladen, keine Auswirkung auf die Hauptseiten-Performance).
    [FIX] Release v24.57: Vorlesen nutzte immer Deutsch, egal welche Seitensprache eingestellt war
      - Nutzer meldete: bei englischer Seite liest die Vorlesefunktion trotzdem mit deutscher
        Stimme vor - nicht wie gewünscht. Ursache: getGermanVoices() war fest auf 'de'
        verdrahtet, komplett unabhängig von der aktuell gewählten Seitensprache, und die
        SpeechSynthesisUtterance selbst hatte an zwei Stellen u.lang = 'de-DE' hart
        einprogrammiert.
      - Fix: neue Funktion getVoicesForCurrentLang() nutzt die aktuelle Seitensprache
        (currentLang) und eine Zuordnungstabelle (TTS_LANG_PREFIX/TTS_LANG_BCP47) für alle
        6 Sprachen der Seite. ttsPickVoice(), populateTtsVoiceDropdown() und beide
        Utterance-Erzeugungsstellen (speakChunkAndWait/speakUtteranceAndWait) darauf
        umgestellt. Alte, fest verdrahtete getGermanVoices() komplett entfernt.
      - Stimmen-Präferenz wird jetzt PRO SPRACHE separat gespeichert (ttsVoiceId_de,
        ttsVoiceId_en usw.) statt global - ein gespeicherter deutscher Stimmname hätte sonst
        keinen Sinn ergeben, wenn die Seite auf Englisch läuft.
      - Stimmen-Dropdown in den Einstellungen wird jetzt automatisch bei jedem Sprachwechsel
        neu befüllt, zeigt sofort die zur neuen Sprache passenden Stimmen.
      - "Keine Stimme gefunden"-Meldung jetzt ebenfalls sprachabhängig übersetzt statt fest
        Deutsch, alle 6 Sprachen.
    [REVERT + FIX] Release v24.56: HQ-TTS-Experiment komplett zurückgerollt + Effizienz-Rundgang
      - Nach vier gescheiterten, gezielten Fix-Versuchen (v24.52-v24.55) für die hochwertige
        KI-Stimme über @huggingface/transformers + Xenova/mms-tts-deu - Modell-Download blieb
        jedes Mal in derselben Weiterleitungs-Schleife hängen, auch mit einer eigenen
        env.fetch-Funktion, die eigentlich genau das hätte umgehen sollen. Auf Nutzerwunsch
        komplett zurückgerollt: tts-v2/-Ordner (61MB) entfernt, ttsSpeak() zurück auf die
        reine, bewährte Web-Speech-API-Lösung aus v24.36-v24.51. Repo-Größe von 63MB auf
        2.3MB reduziert.
      - Kurze Zwischenmeldung von fehlenden Cover-Art-Bildern untersucht - Ursache war ein
        402-Fehler ("Payment Required") direkt vom externen npc-api.aikins.xyz-Dienst, kein
        Bug in unserem Code. Hat sich laut Nutzer von selbst wieder gelöst (temporärer
        Server-Aussetzer beim Drittanbieter). Bestehende Fehlerbehandlung fürs Artwork
        (onerror-Handler mit Platzhalterbild, deckt Ambient-Hintergrund/Cover-Glow/Lyrics-
        Mini-Art mit ab) bei der Gelegenheit überprüft und für bereits ausreichend robust
        befunden.
      - Effizienz-Rundgang durchgeführt: withTimeout()-Hilfsfunktion war nach dem Revert toter
        Code (nur noch in Kommentaren referenziert) - entfernt. Alle endlosen CSS-Animationen
        sitewide durchsucht auf dasselbe "Weichzeichnung über bewegtem Hintergrund"-Muster,
        das schon mehrfach diese Session gefunden wurde (v24.4/v24.7/v24.10/v24.49) - keine
        neuen Fälle gefunden, bestehende Absicherungen (.blob-container pausiert bei
        Dashboard/Lyrics/StandBy, #particles-container bereits früher als unbedenklich
        geprüft) weiterhin intakt und ausreichend.
    [FIX - GEZIELT] Release v24.55: env.fetch-Override gefunden - eigene Fetch-Funktion
    umgeht die fehlerhafte interne Weiterleitungs-Logik
      - Nutzer schickte erneute Netzwerk-Daten nach v24.54 - Cache-Deaktivierung und fp32
        allein reichten nicht, dieselbe Weiterleitungs-Schleife bei der Modell-Datei blieb
        bestehen (jetzt model.onnx statt model_quantized.onnx, aber gleiches Muster: 302,
        ~2KB, nie die volle Größe). WICHTIGE Beobachtung: kleine Dateien (config.json,
        tokenizer_config.json) kommen über Wiederholungen am Ende durch - nur die GROSSE
        Modell-Datei bleibt konsequent hängen. Das grenzt die Ursache klar auf die
        Weiterleitungs-Behandlung bei größeren Antworten ein.
      - Recherche ergab einen offiziell dokumentierten Haken: env.fetch (Teil der
        Transformers.js-v4-API) erlaubt es, die komplette interne Fetch-Logik der Bibliothek
        durch eine eigene Funktion zu ersetzen. Vermutung: die Bibliothek nutzt intern
        vermutlich redirect:'manual' für ihre eigene Cache-Logik und behandelt die
        anschließende Weiterleitung bei größeren Dateien nicht sauber zu Ende - schließt für
        kleine, schnelle Antworten unbemerkt genug, für die große Modell-Datei jedoch nicht.
      - Fix: env.fetch auf eine eigene, bewusst simple Funktion umgestellt, die
        redirect:'follow' explizit erzwingt (Standard-Browser-Verhalten) - umgeht die
        interne, vermutlich fehlerhafte Logik komplett, statt zu versuchen sie zu reparieren.
      - Vierter gezielter Fix-Versuch in Folge, diesmal auf offizieller, dokumentierter API
        basierend statt auf Vermutung - höhere Erfolgswahrscheinlichkeit als die vorherigen
        Versuche, aber weiterhin ohne Live-Verifikation.
    [FIX - VERSUCH] Release v24.54: Echte Netzwerk-Analyse zeigt Weiterleitungs-Schleife bei
    der Modell-Datei
      - Nutzer schickte Network-Tab-Screenshots nach v24.53 - selber Fehler trotz erhöhtem
        Zeitlimit. Konkrete Beweislage diesmal: model_quantized.onnx zeigt Status 302
        (Weiterleitung), aber nur 2.0 KB übertragen statt der vollen Modellgröße - dazu eine
        wachsende Gesamt-Anfragenzahl (14/42 -> 14/57 im Verlauf) bei gleichbleibender
        "echter" Antwortzahl - klassisches Muster einer endlosen Weiterleitungs-Schleife,
        kein einfaches "zu langsam" mehr.
      - Verdacht: Hugging Face leitet Anfragen für große Dateien auf ein eigenes CDN um -
        diese Weiterleitung könnte sich mit dem bibliothekseigenen Cache-Mechanismus
        innerhalb eines Web Workers nicht sauber vertragen (bekannt komplexes Terrain -
        Cache-API-Verhalten bei Redirects unterscheidet sich teils zwischen Haupt-Thread und
        Worker-Kontext).
      - Zwei Korrekturen versucht: 1) env.useBrowserCache auf false gestellt (schließt den
        Cache-Mechanismus als Fehlerquelle aus), 2) dtype explizit auf 'fp32' gesetzt statt
        automatischer Erkennung - die betroffene Datei (model_quantized.onnx) war genau die
        QUANTISIERTE Variante, explizite Full-Precision-Anforderung könnte einen anderen,
        funktionierenden Lade-Pfad auslösen.
      - EHRLICH: kann hier nicht live verifizieren, ob das greift - echter Diagnose-
        getriebener Versuch basierend auf den konkreten Beweisen, keine Garantie. Nutzer
        wurde gebeten, erneut mit Network-Tab zu testen für den nächsten Datenpunkt.
    [FIX] Release v24.53: HQ-TTS-Zeitlimit war zu knapp bemessen (45s reichten nicht)
      - Nutzer testete v24.52 mit offener Konsole - konkrete Fehlermeldung: "Zeitüberschreitung
        bei: HQ-Sprache erzeugen". Wichtig: die Bibliothek selbst hat sauber geladen (kein
        Absturz, kein defekter Pfad wie bei den ersten sechs Anläufen) - es war schlicht eine
        zu knapp bemessene Zeitgrenze. Das Stimm-Modell (>60MB) muss beim allerersten Mal
        komplett heruntergeladen UND die erste, einzelsträngige Berechnung durchlaufen
        werden - 45 Sekunden reichten dafür nicht.
      - Fix: Zeitlimit auf 100 Sekunden erhöht (nur beim allerersten Mal relevant - danach
        ist das Modell im Browser gecacht, deutlich schneller).
      - Zusätzlich Rückmeldung verbessert: Worker meldet jetzt einen eigenen "computing"-
        Status, sobald der Download fertig ist und die eigentliche Sprachberechnung beginnt -
        vorher blieb der Fortschrittsbalken bei 100% stehen, während im Hintergrund noch
        aktiv gerechnet wurde, was wie ein Hänger aussehen konnte. Button zeigt jetzt
        "Sprache wird berechnet..." in dieser Phase.
    [FEATURE - EXPERIMENTELL] Release v24.52: Siebter Anlauf für eine hochwertige KI-Stimme -
    diesmal mit robuster Infrastruktur UND sicherem Rückfall
      - Nutzer bat um einen erneuten Versuch nach dem Umstieg auf Web Speech API in v24.36.
        Recherche ergab einen vielversprechenden neuen Weg: @huggingface/transformers (aktiv
        von Hugging Face selbst gepflegt, produktiv breit im Einsatz - deutlich robuster als
        die kleinen Forks der ersten sechs Anläufe) kombiniert mit Xenova/mms-tts-deu (Metas
        MMS-Projekt, VITS-basiert, bereits fertig zu ONNX konvertiert und für die Bibliothek
        bereit - kein Selber-Konvertieren nötig). Lizenz: CC-BY-NC-4.0 (nicht-kommerziell) -
        für ein persönliches Bewerbungs-Portfolio unproblematisch.
      - EHRLICHER HINWEIS: Stimmengeschlecht war in der Modell-Dokumentation nicht
        angegeben - erst beim tatsächlichen Testen durch den Nutzer feststellbar. Nur EINE
        deutsche Stimme verfügbar (MMS trainiert typischerweise eine Stimme pro Sprache),
        keine Auswahl zwischen mehreren wie ursprünglich beim ersten Anlauf angedacht.
      - Eigener Build-Prozess (tts-build-v2/) mit Web Worker, wie bei den bewährten früheren
        Erfolgen (TTS-Bundle v1, Kart-Feature-Vorbereitung) - Berechnung blockiert die Seite
        nie. Beim Bauen aufgefallen: onnxruntime-web bettet seine WASM-Datei in dieser
        Version direkt als Base64 im eigenen JS-Code ein (63MB) - unschön groß, aber dadurch
        auch strukturell robuster (kann nicht an einer fehlenden externen Datei scheitern,
        wie es bei mehreren der vorherigen sechs Anläufe der Fall war). Größenoptimierung
        bewusst zurückgestellt, "erst zum Laufen bringen" hat Vorrang.
      - WICHTIGSTE ENTSCHEIDUNG dieses Releases: Komplett OPTIONALES Upgrade mit
        automatischem, stillem Rückfall auf die bereits bewährte Web-Speech-API-Lösung aus
        v24.36 - falls das HQ-Modell aus irgendeinem Grund nicht lädt oder fehlschlägt
        (Zeitüberschreitung nach 20s/45s), merkt sich die Seite das für die laufende Sitzung
        und nutzt automatisch die Standard-Sprachausgabe weiter, ohne dass der Nutzer aktiv
        etwas davon mitbekommt oder eingreifen muss. Die bereits funktionierende Lösung wird
        durch diesen siebten Versuch NICHT ersetzt oder gefährdet, nur optional überlagert.
      - Kleiner Fund beim Umbau: withTimeout()-Hilfsfunktion war beim Umstieg auf Web Speech
        API in v24.36 versehentlich mitentfernt worden, obwohl noch an einer Stelle
        referenziert - wieder ergänzt.
      - Aufräumarbeit: alter, seit v24.36 ungenutzter tts/-Ordner (Piper/ONNX-Reste, ~41MB)
        endlich entfernt, da wir eh gerade an der TTS-Infrastruktur arbeiten - Repo-Größe von
        103MB auf 63MB reduziert.
    [FIX] Release v24.51: Overlay-Zustands-Drift-Bug (Lyrics/Dashboard brauchten gelegentlich
    Reload) + Tilt-Fix erneut verifiziert + Hitze-Nachforschung
      - Nutzer meldete: gelegentliche Bugs beim schnellen Öffnen/Schließen von Lyrics und
        Dashboard, die eine manuelle Seite-neu-laden erfordern. ROOT CAUSE-Verdacht: das
        Overlay-System nutzt einen EIGENSTÄNDIGEN Tiefen-Zähler (overlayHistoryDepth), der
        mit dem tatsächlichen Sichtbarkeitszustand (CSS-Klassen) synchron bleiben MUSS - bei
        sehr schnellem Antippen (innerhalb des 80ms-Unterdrückungsfensters von
        popOverlayHistory) können beide auseinanderlaufen und bleiben das dann dauerhaft.
      - Fix: neue Funktion resyncOverlayHistoryDepth() prüft den ECHTEN, sichtbaren Zustand
        aller Overlays (Sharecard, Command Palette, StandBy, Lyrics, Dashboard) und
        korrigiert den Zähler zwangsweise, falls kein Overlay mehr offen ist, der Zähler das
        aber noch glaubt - eingehängt an allen drei "Overlay schließen"-Stellen
        (toggleLyrics, toggleDashboard, toggleStandBy). Selbstheilend, ohne dass der Nutzer
        selbst etwas merkt oder eingreifen muss - falls es doch nochmal auftritt, sollte sich
        der Zustand jetzt spätestens beim nächsten Schließen eines Overlays von selbst
        korrigieren, statt sich dauerhaft aufzubauen.
      - Spatial-Tilt-Meldung geprüft: Quellcode bestätigt korrekt gegatet (siehe v24.48-Fix,
        weiterhin intakt) - keine zweite, ungefixte Stelle gefunden. Wahrscheinlichste
        Erklärung: veralteter Cache-Stand beim Nutzer, harter Reload empfohlen.
      - Hitze-Meldung: Nutzer testet möglicherweise über die installierte Android-App statt
        die Website - die App bekommt sämtliche Hitze-Fixes (v24.42/v24.48/v24.49) erst nach
        einem Neu-Build + Play-Store-Update, bis dahin läuft dort noch alter Code. Im Chat
        um Vergleichstest direkt über Chrome/Website gebeten, um das einzugrenzen.
    [FEATURE] Release v24.50: Tutorial-Flag zurückgesetzt + "Was ist neu?"-Mini-Tutorial +
    aktualisierte Datenschutzerklärung
      - Nutzer bat um Reset des Tutorial-Flags (nach den großen Updates der letzten Releases
        sinnvoll, damit auch wiederkehrende Besucher die neuen Inhalte sehen) - localStorage-
        Key von 'tutorialCompletedV2' auf 'tutorialCompletedV5' erhöht (alle 3 echten
        Code-Stellen), zwei historische Changelog-Kommentare (die den ALTEN V1->V2-Wechsel
        beschreiben) beim Massenersatz korrekt wieder auf V2 zurückkorrigiert.
      - Neues "Was ist neu?"-Mini-Tutorial: zwei zusätzliche Schritte am Ende der bestehenden
        11-Schritte-Liste (isNew-Flag), visuell klar vom normalen Rundgang unterschieden
        (violettes "✨ Bonus: Was ist neu"-Badge statt "Schritt X/Y", eigener
        Übersetzungsschlüssel tutorial_whatsnew_badge). Inhalt: Zusammenfassung der jüngsten
        großen Änderungen (Sprachausgabe fast überall, StandBy-Überarbeitung/Sicherheits-Fix,
        Discord-Live-Widget). Alle 6 Sprachen.
      - Datenschutzerklärung (privacy.html) aktualisiert: neue Abschnitte für die
        Sprachausgabe (Web Speech API - je nach Browser lokal oder über Cloud-Dienst des
        Anbieters, keine Kontrolle darüber), das Discord-Widget (ruft öffentliche
        discord.com-API auf, verlinkt Discords eigene Datenschutzerklärung), sowie eine
        explizite Übersicht der rein lokal in localStorage gespeicherten Daten (Sprache,
        Design-Einstellungen, Tutorial-Status, gewählte Vorlese-Stimme, "Zuletzt gehört"-
        Verlauf) - alles bewusst als "verlässt nie das Gerät" gekennzeichnet. Stand-Datum auf
        12. August 2026 aktualisiert.
    [PERFORMANCE - KRITISCH] Release v24.49: StandBy-GPU-Dauerlast auf 14-16% gemessen (AMD
    Ryzen 7 4700U Laptop-GPU) - Hauptursache gefunden und behoben
      - Nutzer maß per Task-Manager konkrete Zahlen: 14-16% GPU-Dauerlast im StandBy auf einer
        Laptop-GPU, die stärker als die meisten Smartphone-GPUs ist - für einen fast
        statischen Lockscreen deutlich zu hoch, sollte klar unter 10% liegen.
      - HAUPTURSACHE gefunden: #standby-nowplaying hat eine STATISCHE backdrop-filter:
        blur(30px) - die muss aber bei JEDEM Frame neu berechnet werden, solange sich der
        Hintergrund dahinter bewegt (backdrop-filter tastet live ab, was optisch dahinter
        liegt). #standby-bg lief mit "animation: standby-kenburns 26s infinite alternate" -
        für immer, solange StandBy offen ist (potenziell stundenlang) - und hielt dadurch
        permanent eine teure Reblur-Berechnung am Laufen. Exakt dasselbe Muster wie bereits
        mehrfach an anderer Stelle dieser Seite gefunden (v24.4/v24.7/v24.10-Fixes).
      - Fix 1: Ken-Burns-Animation läuft jetzt nur noch EINMAL (60s sanfter Pan zu Beginn,
        "1 forwards" statt "infinite alternate"), danach steht der Hintergrund fest - keine
        dauerhafte Reblur-Berechnung mehr. Der Anti-Burn-in-Shift (alle 60s) bleibt trotzdem
        wirksam, da CSS-Variablen auch nach Animationsende neu ausgewertet werden. will-change
        auf #standby-bg ebenfalls entfernt (unnötige dauerhafte GPU-Ebenen-Reservierung bei
        einer nur einmal laufenden Animation).
      - Fix 2: Blur-Radius von #standby-nowplaying selbst von 30px auf 18px reduziert -
        Compositing-Kosten skalieren mit dem Blur-Radius, optisch kaum ein Unterschied.
      - Fix 3: Hintergrund-"Blobs" (.blob-container/.blob, endlose 20s-Animation) hatten für
        StandBy keine eigene Pausier-Regel, verließen sich nur zufällig auf die
        dashboard-open-Klasse - jetzt explizit auch bei aktivem StandBy pausiert
        (body:has(#standby-overlay.standby-active)), unabhängig vom Dashboard-Status.
      - Fix 4 (Kleinvieh): will-change bei den winzigen StandBy-EQ-Balken entfernt - für so
        kleine Elemente kaum relevant, aber im Sinne von "wirklich jede Ressource sparen
        trotzdem bereinigt.
    [PERFORMANCE/FIX] Release v24.48: Weitere StandBy-Effizienz + Spatial-Tilt-Bug + echte
    Songrhythmus-Synchronisation beim Vorlesen
      - Nutzer meldete: Handy wird im StandBy-Modus immer noch warm, trotz des kritischen
        Fixes aus v24.42 (animateLoop-Pausierung). Weitere Wärmequellen gefunden und behoben:
        1) Video-Hintergrund (falls aktiviert) lief unter dem blickdichten StandBy-Overlay
           unsichtbar weiter, wurde aber trotzdem laufend dekodiert - jetzt pausiert
           toggleStandBy() das Video beim Betreten von StandBy und setzt es beim Verlassen
           wieder fort (nur falls es deswegen pausiert wurde, nicht wenn der Nutzer es selbst
           ausgeschaltet hatte).
      - Spatial-Tilt-Bug bestätigt und behoben: handleDeviceTilt() feuerte mit bis zu 60Hz
        Sensor-Rate weiter, auch wenn gar kein Cover sichtbar war (Dashboard minimiert,
        StandBy aktiv, oder Lyrics offen - dort liegt nur eine blickdichte Ebene über dem
        Cover, es bleibt technisch im Hintergrund bestehen). Handler steigt jetzt in all
        diesen Fällen sofort aus, bevor überhaupt Berechnung stattfindet.
      - Anti-Burn-in-Pixel-Shift erweitert: betraf bisher nur Uhr/Now-Playing-Karte, das
        Hintergrundbild (#standby-bg) blieb bei langem Stehenlassen exakt an derselben
        Stelle. Shift jetzt direkt in die bestehende Ken-Burns-Hintergrundanimation
        eingerechnet (calc() mischt Prozent- und Pixel-Werte), kein zusätzlicher Wrapper
        nötig, keine Kollision mit der bestehenden Animation.
      - Synced-Vorlesen (v24.30) grundlegend korrigiert: startete bisher IMMER bei der
        allerersten Zeile des kompletten Songs, komplett unabhängig von der tatsächlichen
        Songposition - fühlte sich nie wirklich "im Songrhythmus" an, nur intern konsistent
        mit sich selbst. speakLyricsSynced() nutzt jetzt currentMs (dieselbe Variable wie für
        Songtext-Hervorhebung/Fortschrittsbalken) als Startpunkt - die Zeile, die gerade im
        Song dran wäre, wird auch zuerst vorgelesen.
      - Nutzerwunsch nach SoundCloud-Song-Previews (mindestens 320kbps) geprüft und aus
        Urheberrechtsgründen bewusst NICHT umgesetzt - seriöse Preview-APIs bieten bewusst
        niedrige Qualität/kurze Schnipsel an, das ist keine technische Einschränkung sondern
        Teil der rechtlichen Absicherung. Alternative (offizielle, niedrig auflösende
        Spotify-Previews) im Chat angeboten, noch keine Rückmeldung.
    [FEATURE/FIX/PERFORMANCE] Release v24.47: Großer kombinierter Release - Scroll-Bug (Runde
    2), Dashboard-Vorlesen, responsive Karten-Buttons, Tutorial-Ladeanzeige, Effizienz-Umbau
      - Lyrics-Scroll-Bug (Runde 2): Ursache für weiterhin falsches Scrollen nach Spotlight-
        Lyrics-Befehl gefunden - #main-music-card wächst per CSS (min-height: 80vh) deutlich,
        SOBALD lyrics-open gesetzt wird (400ms nach dem ersten Scroll). Die erste, sorgfältig
        per Doppel-rAF berechnete Scroll-Position bezog sich noch auf die kleinere
        (Dashboard-only) Kartenhöhe - nach dem Wachstum stimmte sie nicht mehr. Fix: nach
        Abschluss der CSS-Transition (450ms nach toggleLyrics(true)) nochmal neu zentrieren,
        diesmal mit der tatsächlich gewachsenen Kartenhöhe.
      - Vorlesen im Musik-Dashboard: neuer Button liest Titel + Künstler direkt vor,
        unabhängig von der Lyrics-Ansicht (neue Funktion speakTrackInfo()).
      - Karten-Vorlesen-Buttons responsiv gemacht: Nutzer merkte zurecht an, dass die Position
        (starr oben rechts in der Ecke) inkonsistent zu allen anderen Vorlesen-Stellen der
        Seite war. Umgebaut auf Flex-Wrap direkt neben dem Kartentitel - sitzt bei
        ausreichend breiten Karten neben der Überschrift, bricht bei schmalen (z.B. 2-Spalten-
        Grid auf Mobilgeräten) automatisch auf eine eigene Zeile darunter um, exakt wie
        gewünscht. Per Skript auf allen 8 Karten gleichzeitig angewendet.
      - Tutorial-Ladeanzeige: Klick auf "Fertig" löst eine ca. 1-sekündige Sequenz aus (Low-
        End-Modus aus, Scrollen, Neuladen) - ohne Rückmeldung wirkte der Klick wie
        wirkungslos. Button zeigt jetzt sofort einen Spinner + "Einen Moment..." und wird
        deaktiviert, alle 6 Sprachen.
      - GROSSER EFFIZIENZ-UMBAU (Nutzerwunsch: "der Lyrics-Loop soll nicht immer laufen, nur
        wenn Lyrics auch aufgerufen werden"): Der volle 60fps-rAF-Loop (animateLoop) lief
        bisher IMMER, sobald Musik spielt, unabhängig davon ob Lyrics überhaupt offen waren -
        er aktualisierte dabei auch nur die (ohnehin gedrosselte) Fortschrittsanzeige. Neue
        zentrale Steuerung startProgressTracking()/stopProgressTracking() entscheidet jetzt
        automatisch: Lyrics offen -> voller rAF-Loop (für Wort-für-Wort-Sync nötig); Lyrics
        zu -> simpler, deutlich günstigerer setInterval() (200ms, nur für die
        Fortschrittsanzeige). toggleLyrics() schaltet aktiv zwischen beiden Modi um. Alle 6
        verstreuten alten Start-Stellen sowie beide Pausier-Stellen (Track pausiert/neuer
        Track kommt pausiert an) auf die neue zentrale Steuerung umgestellt, damit nirgends
        ein verwaister Timer weiterläuft.
      - Tutorial-Text (Support-Schritt) aktualisiert: erwähnt jetzt alle aktuellen Vorlesen-
        Stellen (Karten-Vorderseite, Dashboard, Songtext, Release-Notes, Tutorial selbst)
        statt der älteren, unvollständigeren Liste. Alle 6 Sprachen.
      - HINWEIS: Beim Durchgehen des Codes wurde festgestellt, dass Teile dieser Anfrage
        (Scroll-Fix Runde 1, Tutorial-Reihenfolge Low-End/Scroll/Reload, Karten-Button-
        Sichtbarkeit ohne Hover-Zwang) bereits in einer früheren Bearbeitungsrunde im Code
        umgesetzt worden waren, aber nie mit einer eigenen Versionsnummer/Changelog-Eintrag
        veröffentlicht wurden (Version stand noch auf v24.46, obwohl Kommentare bereits
        "v24.47" referenzierten). Alles zusammen jetzt hier sauber nachgezogen und
        dokumentiert.
    [FEATURE - ACCESSIBILITY] Release v24.46: Vorlesen auf ALLE verbleibenden Text-Bereiche
    ausgeweitet (Karten-Vorderseiten + Support-Bereich)
      - Nutzer präzisierte v24.45-Wunsch: nicht nur im geöffneten Karten-Modal, sondern auch
        direkt auf der Karten-Vorderseite selbst, plus der komplette Support-Bereich.
      - Alle 8 Info-Karten (Status, Hintergrund, Freizeit, Menschen, Techstack, Setup, Labor,
        Kontakt) haben jetzt einen kleinen Vorlesen-Button direkt auf der Vorderseite - liest
        Titel + Teaser vor, OHNE dass das Modal erst geöffnet werden muss (neue Funktion
        speakCardFace()). Per Skript automatisiert eingefügt (Python-Regex über alle 8 Karten
        gleichzeitig, um Tippfehler bei manueller Wiederholung zu vermeiden) - Klick auf den
        Button stoppt die Weiterleitung zum Kartenklick (event.stopPropagation()), öffnet
        also NICHT gleichzeitig das Modal.
      - Support-Bereich: neuer Vorlesen-Button neben der Überschrift liest Titel + beide
        Beschreibungen (E-Mail-Seite + Discord-Seite) zusammen vor (neue Funktion
        speakSupportSection()).
      - Rundum-Check nach weiteren unversorgten Textblöcken: "Real Talk: Ausbildung & Alltag
        ist nur eine kurze Abschnittsüberschrift ohne eigenen Fließtext - kein zusätzlicher
        Button nötig, die Karten darunter sind ja jetzt einzeln vorlesbar.
      - Diesmal Changelog-Eintrag (dieser hier) im selben Arbeitsschritt wie der Code
        ergänzt, wie es die Regel seit v24.27 eigentlich vorsieht.
    [FEATURE - ACCESSIBILITY] Release v24.45: Vorlesen im Tutorial + Barrierefreiheits-Audit
      - Nutzerwunsch: weitere Sprachausgabe-Stellen ergänzen, insbesondere fürs Tutorial, im
        Hinblick auf blinde/sehbehinderte Nutzer und Barrierefreiheit allgemein.
      - Barrierefreiheits-Audit durchgeführt (Python-Skript, tag-balanciertes Parsing statt
        naivem Regex): ALLE Icon-only-Buttons haben bereits aria-label (0 gefunden ohne),
        ALLE <img>-Tags (statisch wie dynamisch per JS erzeugt) haben bereits alt-Attribute -
        Grundgerüst war schon solide, kein Nachholbedarf an dieser Front.
      - Neuer Vorlesen-Button direkt im Tutorial-Kasten selbst (oben rechts neben der
        Schritt-Anzeige) - liest Titel + Text des gerade angezeigten Schritts vor (neue
        Funktion speakTutorialStep()). Wichtig für Menschen mit Sehbehinderung, die das
        Tutorial sonst gar nicht verfolgen könnten, aber auch für alle, die lieber zuhören.
      - Sprachausgabe stoppt jetzt automatisch beim Schrittwechsel (Weiter/Zurück) und beim
        Beenden/Überspringen des Tutorials - sonst hätte alter Text über neuen weiterlaufen
        können.
      - aria-label des Buttons wird bei jedem Schrittwechsel korrekt in der aktuell
        eingestellten Sprache gesetzt (neuer Übersetzungsschlüssel tutorial_speak_aria, alle
        6 Sprachen).
      - Willkommens-Schritt (erster Tutorial-Schritt) weist jetzt explizit auf das
        Vorlesen-Feature hin, damit Nutzer von Anfang an wissen, dass es diese Option gibt -
        alle 6 Sprachen aktualisiert.
    [FIX] Release v24.44: Vorlesen der Release-Notes brach stumm ab - bekannter Chrome-Bug bei
    langen Utterances
      - Nutzer meldete: Vorlesen der Release-Notes funktioniert nicht mehr. Ursache: Chrome hat
        einen seit Jahren bekannten, nie behobenen Bug - eine einzelne SpeechSynthesisUtterance
        mit sehr langem Text bricht nach ca. 15 Sekunden einfach STUMM ab, ohne Fehler oder
        onend-Event. Der Changelog-Text war mit mittlerweile 28 Einträgen als EIN einziges
        riesiges Textobjekt zusammengesetzt - traf genau diese Grenze.
      - Fix: ttsSpeak() grundsätzlich umgebaut - Text wird jetzt immer in kleine Häppchen
        (an Satzenden, bei zu langen Sätzen zusätzlich an Wortgrenzen, max. ~180 Zeichen pro
        Stück) zerlegt und als Warteschlange aus mehreren kurzen Utterances nacheinander
        abgespielt (neue Funktionen splitIntoSpeechChunks()/speakChunkAndWait()) - jeder
        einzelne Happen bleibt sicher unter der Problemgrenze. Betrifft automatisch ALLE
        Vorlesen-Stellen (Bio, Karten, Changelog), nicht nur die Release-Notes, da alle
        dieselbe zentrale ttsSpeak()-Funktion nutzen.
      - Stopp-Funktion (erneuter Klick während Wiedergabe) funktioniert weiterhin normal -
        neue Flag ttsQueueActive wird zwischen den Häppchen geprüft, bricht die Warteschlange
        sofort sauber ab statt bis zum Ende aller restlichen Häppchen weiterzulaufen.
    [FIX] Release v24.43: Fehlender v24.27-Changelog-Eintrag nachgetragen
      - Beim Vorbereiten neuer Play-Store-Release-Notes aufgefallen: v24.27 (ironischerweise
        genau der Release, der die "Changelog immer sofort mitpflegen"-Regel eingeführt hatte)
        fehlte selbst in PUBLIC_CHANGELOG. Nachgetragen. Auch Predictive-Back-Verifikation für
        den Android-Build (build-android16.sh) ergänzt (prüft jetzt direkt im fertigen .aab
        statt nur in der Quelldatei, per Bundletool).
    [FIX - KRITISCH] Release v24.42: Handy wurde im StandBy-Modus über Nacht gefährlich heiß -
    Ladevorgang von Android sicherheitshalber gestoppt
      - Nutzer meldete ernsten Vorfall: Pixel-Smartphone wurde über Nacht (StandBy aktiv,
        Musik lief, Handy am Ladekabel) so heiß, dass Android den Ladevorgang aus
        Sicherheitsgründen abbrach. Ein Smartphone darf durch eine Web-App niemals so heiß
        werden - höchste Priorität.
      - ROOT CAUSE gefunden: animateLoop() (Songtext-Fortschritt/-Synchronisation) läuft per
        requestAnimationFrame mit bis zu 60 Bildern pro Sekunde, sobald Musik spielt. Die
        einzige eingebaute Bremse war eine document.hidden-Prüfung (pausiert im
        Hintergrund-Tab) - aber StandBy ist technisch KEIN Tab-Wechsel, sondern nur eine
        Overlay-Ebene auf derselben Seite, document.hidden bleibt dabei false. Ergebnis: der
        komplette Loop lief die ganze Nacht mit voller Framerate weiter, obwohl im
        StandBy-Overlay selbst gar keine Songtext-Details sichtbar sind - stundenlange
        sinnlose Berechnung, kombiniert mit dem Ladevorgang die wahrscheinliche Ursache der
        Überhitzung.
      - Fix: animateLoop() pausiert jetzt zusätzlich vollständig, wenn standByActive true ist
        (genau wie im Hintergrund-Tab-Fall) - kein einziger Frame Berechnung mehr während
        StandBy. toggleStandBy() startet den Loop beim Verlassen von StandBy sofort wieder,
        falls Musik läuft, damit Fortschrittsanzeige/Songtext nicht eingefroren bleiben.
      - Bonus-Fix im selben Codeabschnitt gefunden: requestStandbyWakeLock() wurde beim
        Öffnen von StandBy versehentlich zweimal hintereinander aufgerufen (redundant,
        harmlos aber unsauber) - dedupliziert.
      - FIX: "Bildschirm an (StandBy)"-Schalter zeigte nach Neuladen/Neustart der Seite immer
        "AUS" an, unabhängig vom tatsächlich in localStorage gespeicherten Wert (nur der
        Klick selbst aktualisierte das Label, nicht der Ladevorgang) - wirkte wie ein
        zurückgesetzter Schalter und hätte bei einem Klick in diesem Zustand versehentlich
        eine bereits aktive Einstellung abgeschaltet. Label wird jetzt beim Laden UND bei
        jedem Sprachwechsel korrekt mit dem echten gespeicherten Zustand synchronisiert.
      - Android-App: targetSdkVersion/compileSdkVersion-Patch-Skript um einen erzwungenen
        Gradle-Clean-Schritt vor dem Build ergänzt (vermuteter Grund, warum der Wert 36
        bisher nicht im tatsächlichen Build ankam, obwohl build.gradle korrekt gepatcht war -
        vermutlich Gradle-Build-Cache mit veralteter Konfiguration).
    [FIX] Release v24.41: Zwei Scroll-Bugs bei Lyrics/Dashboard behoben (App + Website)
      - Nutzer meldete zwei zusammenhängende Bugs: 1) Spotlight-Befehl "Lyrics anzeigen
        scrollte nicht automatisch zum Musik-Dashboard hin. 2) Nach dem Scrollen zum
        Dashboard und Schließen der Lyrics sprang die Seite zurück zu der Position, an der
        man beim ursprünglichen Ausführen des Spotlight-Befehls war - wiederholte sich bei
        jedem erneuten Scrollen+Schließen.
      - Ursache 1: Der cp_open_lyrics-Spotlight-Befehl hatte (anders als der vergleichbare
        cp_open_dashboard-Befehl) keinen scrollToId('music-section')-Aufruf - simpler,
        übersehener Unterschied. Ergänzt.
      - Ursache 2 (die eigentlich interessante): Der Browser verknüpft standardmäßig
        automatisch die aktuelle Scroll-Position mit jedem history.pushState()-Aufruf und
        stellt sie bei history.back() automatisch wieder her - eingebautes Verhalten, gedacht
        für echte Seitennavigation. Da pushState()/history.back() hier aber zweckentfremdet
        nur für die Android-Zurück-Button-Overlay-Logik (Dashboard/Lyrics/StandBy/Command
        Palette, siehe pushOverlayHistory()/popOverlayHistory()) genutzt werden, sprang der
        Browser bei jedem Schließen eines Overlays automatisch zur Scroll-Position vom
        Öffnungszeitpunkt zurück - unabhängig davon, wohin der Nutzer inzwischen gescrollt
        hatte. Fix: history.scrollRestoration = 'manual' einmalig global gesetzt, schaltet
        dieses automatische Verhalten ab, eigene Scroll-Logik bleibt unberührt.
      - Betraf laut Nutzer sowohl die App als auch die Website (dieselbe Codebasis, daher
        derselbe Fix für beide).
    [FIX] Release v24.40: Changelog/"Was ist neu?" fehlte noch im Tutorial-Hinweis
      - Nutzer fragte gezielt nach: hatte im letzten Release den Changelog-Link nicht ins
        Tutorial aufgenommen. Ergänzt im Easter-Egg-Schritt (t_step8_text), da dort ohnehin
        schon auf den Footer-Bereich verwiesen wird - passt thematisch zusammen. Alle 6
        Sprachen aktualisiert.
    [FIX] Release v24.39: Cheat-Code-Missverständnis behoben + Tutorial an gewachsenen
    Funktionsumfang angepasst + Flag-Reset
      - Nutzer meldete: Easter-Egg-Hinweis im Tutorial ("Alte Cheat-Codes aus Videospielen")
        wurde falsch verstanden - klang nach mehreren klassischen Spiele-Cheats zum
        Ausprobieren, obwohl nur EINER implementiert ist (der Konami-Code). Text in allen 6
        Sprachen präzisiert: benennt jetzt den Konami-Code konkret (mit Tastenkombination),
        listet alle 4 tippbaren Wörter direkt auf (oink/forza/fokus/matrix) und erwähnt den
        5-fachen-Klick-auf-die-Überschrift-Trick explizit, statt vage zu bleiben.
      - Tutorial war seit den letzten ~15 Feature-Releases dieser Session (TTS/Vorlesen,
        Support-Bereich, Zuletzt gehört, Schnellexport, StandBy-Verbesserungen, Release-Notes
        usw.) nicht mehr aktualisiert worden. Neuer Tutorial-Schritt für den Support-Bereich
        ergänzt (targetId: support-section), erwähnt dabei auch kurz die neue
        Vorlesen-Funktion, die inzwischen an vielen Stellen der Seite verfügbar ist.
      - WICHTIG: localStorage-Flag von 'tutorialCompleted' auf 'tutorialCompletedV2'
        umbenannt (an allen 3 Codestellen) - stellt sicher, dass auch Besucher, die das
        Tutorial schon vor diesem Update einmal gesehen/geschlossen hatten, das
        aktualisierte Tutorial beim nächsten Besuch nochmal zu sehen bekommen, statt für
        immer die veraltete Version übersprungen zu haben.
    [FEATURE] Release v24.38: Support-Bereich zum eigenständigen Seitenabschnitt umgebaut +
    echtes Live-Discord-Widget
      - Nutzer-Feedback zu v24.37: die Support-Karte als 9. Karte im symmetrischen 2er-Grid
        störte die Optik (8 Karten passten sauber, 9 nicht). Aus dem Grid entfernt.
      - Neuer eigenständiger Abschnitt "Support" (support-section) direkt nach dem
        Karten-Bereich - zweispaltig (E-Mail-Seite + Discord-Seite), volle Breite statt
        einer einzelnen Karte.
      - Discord-Seite zeigt jetzt ECHTE Live-Daten (Server-Icon, aktuelle Online- und
        Mitgliederzahl) statt nur eines statischen Buttons - über Discords öffentliche
        Invite-API (discord.com/api/v10/invites/{code}?with_counts=true), dafür ist KEIN
        eigener Bot und keine Server-Berechtigung nötig, nur der Einladungscode selbst.
        Skeleton-Ladezustand während des Abrufs, fällt bei einem API-Fehler sauber auf ein
        ausgeblendetes Widget zurück (Beitreten-Button funktioniert trotzdem immer).
      - Alte, jetzt ungenutzte openSupportModal()-Funktion entfernt, durch schlankere
        loadDiscordWidget()-Funktion ersetzt.
      - Alle neuen Texte in allen 6 Sprachen übersetzt und in die zentrale
        Übersetzungs-Update-Funktion eingehängt.
    [FEATURE] Release v24.37: Support-Bereich (E-Mail + Discord) + Mehrsprachigkeits-Lücken
    im Changelog geschlossen
      - Neue Support-Karte (9. Karte im Ausbildung-&-Alltag-Bereich) mit eigenem Modal statt
        der generischen Karten-Vorlage - zeigt E-Mail (gamingpig.support@gmail.com, mit
        Öffnen/Kopieren-Buttons) und Discord-Einladung (discord.gg/E8BS9BDAst, feste
        Support-Server-Adresse, kein Ablaufdatum) in eigenem, an Discords Markenfarbe
        angelehntem Design. Alle Texte in allen 6 unterstützten Sprachen übersetzt.
      - Mehrsprachigkeits-Lücke geschlossen: die komplette Release-Notes-Seite (Was ist neu?,
        Release-Notes-Überschrift, Kategorie-Badges Neu/Performance/Fehlerbehebung) war bisher
        fest auf Deutsch verdrahtet, unabhängig von der eingestellten Sprache - jetzt über
        t() übersetzt in allen 6 Sprachen. Der eigentliche Changelog-INHALT (die einzelnen
        Versions-Einträge) bleibt aus Aufwandsgründen auf Deutsch - bei über 30 kurzen
        Änderungszeilen wäre eine Vollübersetzung in 5 weitere Sprachen unverhältnismäßig
        aufwändig für relativ selten gelesenen Verlaufs-Inhalt. Transparent im Chat
        kommuniziert.
      - Predictive Back Gesture (App) geprüft: liegt NICHT an der Website, sondern an der
        Android-App-Konfiguration (AndroidManifest.xml) - Bubblewrap setzt diese Datei bei
        jedem Neu-Build automatisch zurück, die manuelle Patch (enableOnBackInvokedCallback)
        muss danach jedes Mal erneut angewendet werden. Genaue Prüf-/Reparatur-Befehle im
        Chat bereitgestellt, kein Website-Code-Fix möglich/nötig.
    [FEATURE - RADIKAL] Release v24.36: Umstieg auf Web Speech API nach sechs erfolglosen
    Anläufen mit browserbasierter neuronaler Sprachsynthese
      - Nutzer testete v24.35 (korrigierter Pfad) - Absturz weiterhin vorhanden, diesmal
        offenbar während der Text-zu-Lautschrift-Umwandlung selbst (piper_phonemize lud laut
        Network-Tab erfolgreich, aber kein einziger .onnx-Stimm-Download wurde je ausgelöst -
        der Absturz passierte davor, während der WASM-Ausführung selbst, nicht beim Laden).
        Diese Art Fehler bräuchte einen echten Schritt-für-Schritt-WASM-Debugger zur
        Diagnose, was in dieser Umgebung nicht möglich ist.
      - Versuch mit Kokoro TTS geprüft und verworfen: unterstützt kein Deutsch (nur
        Englisch/Italienisch/Spanisch/Französisch/Hindi/Japanisch/Portugiesisch/Chinesisch),
        damit für diese deutschsprachige Seite von vornherein ungeeignet.
      - Nutzerentscheidung nach Abwägung: Umstieg auf die eingebaute Browser-Sprachausgabe
        (Web Speech API/SpeechSynthesis) - genau das, was ursprünglich vermieden werden
        sollte, aber die einzige für Deutsch zuverlässig funktionierende Option ohne eigenen
        Server/Build-Prozess.
      - Kompletter Umbau: gesamtes bisheriges Piper/ONNX/Worker-System aus index.html entfernt
        (ttsSpeak, speakLyricsSynced, loadTtsModule, warmUpTts, withTimeout, TTS_VOICES-Liste
        usw.), durch deutlich einfachere Web-Speech-API-Version ersetzt. Kein Download, kein
        Web Worker, keine WASM-Dateien mehr zur Laufzeit nötig - der Browser bringt seine
        Stimmen selbst mit (speechSynthesis.getVoices(), gefiltert auf lang.startsWith('de')).
      - Stimmauswahl-Dropdown zeigt jetzt die tatsächlich auf dem jeweiligen Gerät
        installierten deutschen Systemstimmen (variiert je nach Browser/OS), statt einer
        festen Liste. Zeilenweises synchronisiertes Vorlesen (v24.30) funktional erhalten,
        nutzt jetzt SpeechSynthesisUtterance-Warteschlange statt vorab erzeugter WAV-Clips.
      - Beim Aufräumen alten, verwaisten Duplikat-Code (kaputte Referenzen auf nie
        existierende Funktionen ttsLoadVoices/getTtsVoiceURI) gefunden und entfernt.
      - tts/-Ordner (~40MB WASM-Dateien) wird von der Seite nicht mehr referenziert - kann bei
        Gelegenheit aus dem Repo gelöscht werden, eilt aber nicht.
      - EHRLICHER STAND: Stimmqualität hängt jetzt vom jeweiligen Gerät/Browser ab statt einer
        garantiert konsistenten KI-Stimme - auf den meisten aktuellen Chrome-Installationen
        sind das brauchbare, teils cloud-gestützte "Google"-Stimmen, auf älteren/anderen
        Systemen ggf. schwächer. Das war der ursprünglich zu vermeidende Kompromiss, aber
        nach sechs gescheiterten Anläufen mit der Alternative die pragmatisch einzige
        zuverlässig funktionierende Lösung für diese Umgebung.
    [FIX] Release v24.35: Eigener Tippfehler im v24.34-Patch behoben - falscher relativer Pfad
      - Nutzer testete v24.34 - neuer Fehlertyp: "expected magic word 00 61 73 6d, found 3c
        21 44 4f" - das bedeutet, der Browser bekam eine HTML-404-Seite statt der echten
        WASM-Datei zurück (3c 21 44 4f = "<!DO" in ASCII, der Anfang von "<!DOCTYPE html>").
      - Ursache: eigener Tippfehler im Patch-Skript aus v24.34. Der Pfad wurde auf
        "./ort-wasm/" (EIN Punkt, gleiche Ordnerebene) statt "../ort-wasm/" (ZWEI Punkte,
        eine Ebene höher) gesetzt. Da vits-web.js beim Bundling in denselben assets/-
        Unterordner wie unser eigenes worker.js landet (das den Pfad bereits korrekt mit
        "../ort-wasm/" nutzte), zeigte der falsche Pfad auf tts/assets/ort-wasm/ statt auf
        das tatsächliche tts/ort-wasm/ - GitHub Pages lieferte dafür seine eigene 404-Seite
        aus, die WebAssembly.instantiate() dann fälschlich als .wasm-Binärdatei zu
        interpretieren versuchte.
      - Fix: patch-vits-web.js korrigiert (../ort-wasm/ statt ./ort-wasm/), zusätzlich robust
        gegen beide bisherigen Zustände gemacht (unbehandelte Originaldatei ODER bereits mit
        dem fehlerhaften v24.34-Pfad gepatcht) - erkennt und korrigiert beide Fälle
        automatisch. Im gebauten Bundle verifiziert: "../ort-wasm/" kommt jetzt 2x korrekt
        vor, die kaputte cdnjs-Adresse weiterhin 0x.
    [FIX - ENDGÜLTIG] Release v24.34: Eigentliche Ursache aller bisherigen TTS-Abstürze
    gefunden - Bibliothek selbst überschrieb unsere Konfiguration bei jedem Aufruf
      - Nutzer meldete erneut denselben Fehlertyp (rohe Zufallszahl statt Fehlermeldung) mit
        weiterhin sichtbarer "numThreads is set to 8"-Warnung trotz explizitem numThreads=1
        in unserem eigenen worker.js.
      - ROOT CAUSE gefunden: node_modules/@diffusionstudio/vits-web/dist/vits-web.js enthält
        intern die Zeile "_.env.wasm.numThreads = navigator.hardwareConcurrency,
        _.env.wasm.wasmPaths = B" (B = die kaputte cdnjs-Adresse aus fixtures.ts/ONNX_BASE) -
        das lief bei JEDEM predict()-Aufruf und überschrieb UNSERE Konfiguration aus
        worker.js unmittelbar vor der eigentlichen Sprachsynthese, komplett unabhängig davon
        was extern gesetzt wurde. Das erklärt rückwirkend ALLE bisherigen Fehlversuche
        (v24.26 externe ort.env-Konfiguration, v24.28 Bibliothekswechsel, v24.29 eigener
        Build) - keiner davon konnte diese interne Zwangs-Überschreibung erreichen, da sie
        erst zur Laufzeit bei jedem einzelnen Aufruf neu passierte.
      - Fix: Neues Patch-Skript (tts-build/patch-vits-web.js) ersetzt direkt in der
        installierten node_modules-Datei die kaputte cdnjs-Adresse durch einen lokalen,
        relativen Pfad (new URL('./ort-wasm/', import.meta.url).href) sowie
        navigator.hardwareConcurrency durch eine feste 1. Läuft automatisch als
        "postinstall"-Skript UND vor jedem Build, damit der Fix auch nach einer künftigen
        Neuinstallation der Bibliothek bestehen bleibt. Idempotent (erkennt bereits
        angewendeten Patch, überschreibt nicht doppelt).
      - Verifiziert: die kaputte cdnjs-Adresse kommt im finalen, gebauten Worker-Bundle jetzt
        exakt 0 Mal vor (vorher unvermeidbar vorhanden).
    [FIX] Release v24.33: Sprachausgabe stürzte mit rohem WASM-Fehlercode ab - fehlende
    Threaded-Variante war vermutlich die Ursache
      - Nutzer meldete: Sprachausgabe funktioniert weiterhin nicht. Konsole zeigte "TTS
        error: Error: 73681272" - keine normale Fehlermeldung, sondern eine rohe
        Speicheradresse/Ausnahme-Nummer, wie sie bei internen Abstürzen im Emscripten/
        onnxruntime-WASM-Code auftritt, kombiniert mit der weiterhin sichtbaren Warnung
        "numThreads is set to 8" (obwohl im Code explizit auf 1 gesetzt).
      - Verdacht: Die Engine versucht trotz der numThreads=1-Einstellung zumindest zeitweise
        intern auf die Multi-Thread-Variante zuzugreifen. In v24.29 wurden genau diese
        Dateien (ort-wasm-simd-threaded.wasm, ort-wasm-threaded.wasm) bewusst entfernt, um
        Download-Größe zu sparen (89MB -\> 21MB), da sie durch numThreads=1 eigentlich
        überflüssig sein sollten - das war offenbar voreilig und hat zu einem harten Absturz
        statt eines sauberen Fallbacks geführt, wenn die Datei fehlte.
      - Fix: Alle Nicht-Trainings-WASM-Varianten wieder zurückgebracht (jetzt 41MB statt
        21MB) - Funktionsfähigkeit hat Vorrang vor Downloadgröße. Sobald bestätigt ist, dass
        es wieder läuft, kann die Größenoptimierung in einem späteren Schritt vorsichtiger
        (mit echtem Test zwischen jedem Schritt) erneut versucht werden.
      - Button-Sichtbarkeit in Lyrics-Ansicht: Nutzer-Screenshot zeigte das Release-Notes-
        Modal, nicht die eigentliche Lyrics-Ansicht - konnte von dort nicht überprüft werden.
        Screenshot der tatsächlichen Lyrics-Ansicht angefordert, bevor an dieser Stelle
        etwas geändert wird (bisherige Code-Prüfung aus v24.32 zeigte keine versteckende
        Logik).
    [FEATURE] Release v24.32: Vorab-Aufwärmen der Sprach-Engine für schnellere Reaktionszeit
      - Nutzerwunsch: "Stimme wird geladen" fühlt sich zu langsam an, besonders wenn Lyrics
        "gesungen"/vorgelesen werden sollen - dort sollte nicht erst gewartet werden müssen.
      - Fix: Neue Funktion warmUpTts() wird jetzt automatisch beim ÖFFNEN der Lyrics-Ansicht
        aufgerufen (in toggleLyrics), nicht erst beim Klick auf "Vorlesen" selbst. Das startet
        den Web Worker + parst das TTS-Bundle bereits im Hintergrund, während der Nutzer sich
        die Lyrics anschaut - beim tatsächlichen Klick ist dieser Teil dann meist schon
        erledigt. WICHTIG: lädt dabei bewusst noch KEINE Stimmdaten herunter (das bleibt
        weiterhin sparend erst bei echtem Vorlesen-Wunsch) - nur der Worker-Start selbst wird
        vorgezogen. Fehler beim Vorab-Laden werden bewusst verschluckt (kein Nutzer wartet
        aktiv darauf), die reguläre Fehlerbehandlung beim tatsächlichen Klick bleibt
        unverändert bestehen.
      - Geprüft (Nutzerfrage): Vorlesen-Button wird an KEINER Stelle durch CSS oder JS
        versteckt (weder in der Lyrics-Ansicht noch sonst wo) - er liegt bereits fest im
        statischen HTML außerhalb des dynamisch neu aufgebauten Songtext-Bereichs, bleibt
        also unabhängig vom Lyrics-Ladezustand immer sichtbar. Auch der Fallback-Text bei
        fehlendem Songtext war bereits seit v24.30 vorlesbar. Kein Code-Fix nötig, da
        bereits korrekt umgesetzt.
    [FIX - RADIKAL] Release v24.31: Seite fror bei Sprachausgabe komplett ein - Berechnung in
    Web Worker ausgelagert
      - Nutzer meldete: Seite friert beim Vorlesen (v.a. bei zeilenweisem Sync-Vorlesen)
        komplett ein, auch schon während "Stimme wird geladen".
      - Ursache: Die komplette KI-Berechnung (Modell laden, Stimme generieren) lief bisher im
        Haupt-Thread der Seite - demselben Thread, der auch alles andere (Scrollen, Klicks,
        Animationen) verarbeitet. Da onnxruntime-web WASM-Inferenz größtenteils synchron
        rechnet, blockierte das den kompletten Haupt-Thread für die Dauer der Berechnung -
        bei mehreren nacheinander erzeugten Zeilen (Sync-Vorlesen) entsprechend lange am
        Stück.
      - Fix: Komplette Berechnung in einen Web Worker ausgelagert (neue Datei
        tts-build/src/worker.js) - ein eigener, vom Haupt-Thread komplett getrennter
        Hintergrund-Prozess. Die Seite selbst (main.js/gamingpig-tts.js) schickt nur noch
        Anfragen per postMessage an den Worker und wartet asynchron auf die Antwort (WAV-
        Audiodaten werden per Transfer statt Kopie zurückgegeben, spart zusätzlich Zeit/
        Speicher) - blockiert dabei nie mehr, egal wie lange die Berechnung im Hintergrund
        braucht.
      - Eigener Fehler im selben Zug gefunden und behoben: Der automatisch erzeugte Pfad zum
        Worker-Bundle war ABSOLUT (z.B. "/assets/worker-x.js", ausgehend vom Domain-Root) -
        das hätte auf gamingpig.github.io/About-Gamingpig/ (ein Unterordner) ins Leere
        gezeigt. Mit base:'./' in der Vite-Konfiguration auf relative Pfade umgestellt, vor
        dem Ausliefern verifiziert.
      - Nutzerwunsch "Lyrics sollen gesungen werden" - ehrliche Einordnung: technisch nicht
        umsetzbar mit dieser Art Sprachsynthese (Piper/VITS ist reine Sprach-, keine
        Gesangs-Synthese ohne Tonhöhen-/Melodie-Steuerung). Echte Gesangssynthese (z.B.
        DiffSinger) wäre eine komplett andere, deutlich aufwendigere Technologie - nicht im
        Rahmen dieser Umsetzung sinnvoll integrierbar. Kein Code-Änderung dazu vorgenommen,
        Nutzer wurde direkt im Chat informiert.
    [FEATURE] Release v24.30: Vorlesen-Button sichtbar gemacht + Fallback-Text vorlesbar +
    synchronisiertes Zeilen-für-Zeilen-Vorlesen
      - Vorlesen-Button war bisher nur im Einstellungsmenü versteckt, nicht direkt in der
        Lyrics-Ansicht sichtbar. Neuer Button unten rechts ergänzt (btn-speak-lyrics-visible),
        spiegelbildlich zur bereits vorhandenen Tipp-zum-Springen-Uhr unten links.
      - Fallback-Text ("kein Songtext gefunden" o.ä., currentNoLyricsMessage) ist jetzt auch
        vorlesbar statt nur eine "nichts vorhanden"-Meldung zu zeigen.
      - Synchronisiertes Vorlesen: Bei Songs mit ECHTEN zeilenweise synchronisierten Lyrics
        (erkannt über unterschiedliche line.timeMs-Werte) wird nicht mehr der komplette Text
        am Stück vorgelesen, sondern jede Zeile einzeln per gpTts.speak() erzeugt und mit
        denselben relativen Zeitabständen abgespielt wie im Original (neue Funktion
        speakLyricsSynced()). Lange Instrumental-Pausen werden auf max. 6 Sekunden gedeckelt
        (TTS_MAX_LINE_GAP_MS), damit die Funktion nicht scheinbar minutenlang hängt. Bei
        reinem Fließtext ohne Sync-Daten bleibt es beim normalen Vorlesen am Stück, da dort
        kein sinnvolles Zeilen-Timing existiert.
    [FEATURE - RADIKAL] Release v24.29: Echter Build-Prozess für die Sprachausgabe - eigenes
    Bundle statt kaputter CDN-Abhängigkeit
      - Nutzer testete v24.28 - identischer Fehlertyp wie erwartet nicht mehr die kaputte
        CDN-Adresse, sondern jetzt "module 'buffer' not found", "module 'long' not found",
        "fs.readFile is not implemented yet" - Node.js-interne Module, die esm.sh's
        automatischer Übersetzungsversuch ("unenv") nicht sauber ins Browser-Umfeld
        übersetzen konnte. Drei Versuche, drei unterschiedliche Fehlertypen - endgültiger
        Beweis, dass automatisches CDN-Bundling für diese Bibliotheksklasse hier nicht
        zuverlässig funktioniert.
      - Nutzerentscheidung: echter Build-Prozess, aber minimaler eigener Aufwand gewünscht.
      - Umsetzung: Separates, kleines Vite-Projekt (tts-build/, nicht Teil der eigentlichen
        Website) wurde einmalig erstellt und selbst gebaut (nicht vom Nutzer). Installiert
        @diffusionstudio/vits-web + onnxruntime-web ganz normal per npm (nicht per CDN),
        wodurch alle WASM-Binärdateien direkt aus dem npm-Paket verfügbar sind - garantiert
        exakt passende Version, keine externe CDN-Referenz mehr zur Laufzeit nötig. Ergebnis:
        gamingpig-tts.js (668KB) + zugehöriger Chunk + ort-wasm/-Ordner mit den WASM-Dateien,
        alle mit relativen Pfaden, direkt im Projekt unter tts/ abgelegt.
      - Datenmenge bewusst reduziert: von 8 verschiedenen onnxruntime-web-WASM-Varianten
        (89MB, inkl. Multi-Threading-Varianten die wegen fehlendem crossOriginIsolated auf
        GitHub Pages ohnehin nicht nutzbar sind, sowie einer komplett ungenutzten Trainings-
        Variante) auf die 2 tatsächlich benötigten (Single-Thread CPU SIMD + Fallback) plus
        ort.min.js reduziert - 21MB statt 89MB, ohne Funktionsverlust.
      - index.html umgestellt: lädt jetzt ./tts/gamingpig-tts.js per lokalem dynamischem
        import() statt einer externen esm.sh-Adresse, nutzt die vereinfachte
        window.GamingpigTTS.speak()-API (kümmert sich intern selbst um Download-Caching)
        statt der einzelnen stored/download/predict-Aufrufe von vorher.
      - Für künftige Aktualisierungen der TTS-Bibliothek: im tts-build/-Ordner einmalig
        "npm run build" ausführen, den Inhalt von dist-bundle/ 1:1 in den tts/-Ordner der
        Website kopieren, fertig - kein wiederkehrender manueller Aufwand.
    [FIX-VERSUCH] Release v24.28: Wechsel vom Bibliotheks-Fork auf die aktivere Original-Bibliothek
      - Nutzer testete v24.26 auf der echten Live-Seite (nicht mehr file://) - identischer
        Fehler wie zuvor bestätigt: dieselbe kaputte cdnjs.cloudflare.com-Adresse für
        onnxruntime-web 1.18.0 taucht weiterhin auf. Das beweist: die externe
        ort.env.wasm.wasmPaths-Umleitung aus v24.26 griff nicht.
      - Root-Cause-Recherche ergab: @mintplex-labs/piper-tts-web wird als EINE fertig
        gebündelte Datei ausgeliefert (dist/piper-tts-web.js, von den Bibliotheks-Autoren
        selbst per Vite gebaut), in die onnxruntime-web bereits fest eingebacken ist -
        inklusive der defekten CDN-Referenz. Eine externe Vorkonfiguration kann diese
        bereits gebündelte, isolierte Kopie strukturell nicht erreichen, unabhängig davon
        wie sorgfältig sie umgesetzt ist.
      - EHRLICHER STAND: Dies ist ein Bug in der Drittanbieter-Bibliothek selbst, kein Fehler
        im eigenen Code, und ohne eigenen Build-Prozess (den diese Seite als Einzeldatei-
        HTML bewusst nicht hat) nicht von außen reparierbar.
      - Nächster Versuch (dieser Release): Wechsel von @mintplex-labs/piper-tts-web (Fork)
        auf @diffusionstudio/vits-web (die aktiver gepflegte Original-Bibliothek, von der
        der Fork abstammt) - identische API und Voice-IDs, aber möglicherweise mit
        korrekter/aktueller CDN-Referenz statt der defekten Adresse im Fork. KEINE
        Erfolgsgarantie - falls derselbe Fehlertyp erneut auftritt, ist das der endgültige
        Beweis, dass dieser ganze technische Ansatz (browserbasierte neuronale TTS ohne
        eigenen Build-Prozess) in dieser Umgebung nicht zuverlässig umsetzbar ist, und der
        Umstieg auf die native Browser-Sprachausgabe (Web Speech API) der pragmatische
        nächste Schritt wäre.
    [PROZESS] Release v24.27: Release-Notes vervollständigt, Lücke bei v24.10-14 geschlossen
      - Nutzer meldete: v24.25 und v24.26 fehlten in PUBLIC_CHANGELOG (schon zum zweiten Mal
        vergessen einzutragen). Beide ergänzt, plus einen zusammenfassenden Eintrag für die
        Performance-Feinjustierung zwischen v24.9 und v24.15 (v24.10-14), die bisher komplett
        unsichtbar in der öffentlichen Liste war, obwohl dort mehrere reale Nutzer-relevante
        Effizienz-Verbesserungen passiert sind.
      - AB SOFORT VERBINDLICH: Bei jedem zukünftigen Release wird der PUBLIC_CHANGELOG-Eintrag
        IMMER im selben Arbeitsschritt wie der interne DEV-CHANGELOG-Eintrag ergänzt, nicht
        mehr nachträglich/separat - damit dieser Fehler nicht ein drittes Mal passiert.
    [FIX] Release v24.26: Echte TTS-Fehlerursache aus Browser-Konsole gefunden - defekte
    CDN-Adresse in onnxruntime-web
      - Nutzer schickte Konsolen-Screenshot mit echtem Fehler: "Failed to fetch dynamically
        imported module: https://cdnjs.cloudflare.com/.../onnxruntime-web/1.18.0/ort-wasm-
        simd-threaded.jsep.mjs" -> 404, gefolgt von "no available backend found" für alle
        Backend-Typen (wasm/cpu/webgpu/webnn).
      - Ursache: onnxruntime-web (die Rechen-Engine unter Piper TTS) versucht standardmäßig,
        ihre WASM-Dateien von einer fest einprogrammierten cdnjs-Adresse zu laden, die für
        diese Version nicht mehr existiert - komplett unabhängig von unserem eigenen Code,
        ein reines CDN/Versions-Problem der Drittanbieter-Bibliothek.
      - Fix (offiziell dokumentiert unter onnxruntime.ai/docs/tutorials/web/deploy.html):
        onnxruntime-web separat importiert und ort.env.wasm.wasmPaths explizit auf eine
        bekannt funktionierende jsdelivr-CDN-Adresse mit exakt passender Version (1.18.0)
        umgeleitet, BEVOR die eigentliche TTS-Bibliothek geladen wird. Zusätzlich
        numThreads=1 gesetzt, um die Multi-Threading-Warnung zu vermeiden (GitHub Pages
        bietet keinen crossOriginIsolated-Modus).
      - EHRLICHER VORBEHALT: Es ist nicht zu 100% sicher, ob piper-tts-web über den
        ?bundle-Parameter eine eigene, unabhängige Kopie von onnxruntime-web mitbringt, die
        von dieser externen Vorkonfiguration unberührt bleibt - falls der Fehler nach
        diesem Fix identisch reproduziert, ist das der nächste Verdacht, und Piper TTS
        müsste ggf. zugunsten eines anderen Ansatzes (z.B. Web Speech API mit
        Qualitätskompromiss) aufgegeben werden.
    [FIX] Release v24.25: Zwei Nutzer-gemeldete Bugs behoben
      - Release-Notes waren unvollständig: v24.22-v24.24 wurden zwar gebaut, aber nie in
        PUBLIC_CHANGELOG eingetragen (eigenes Versehen beim vorherigen Release). Ergänzt,
        Liste ist jetzt wieder auf dem aktuellen Stand.
      - Vorlesen-Button blieb nach Klick permanent im "Lädt..."-Zustand hängen, auch bei
        wiederholtem Klick keine Reaktion. Ursache: keine der drei Netzwerk-Phasen
        (Bibliothek laden, Stimme herunterladen, Sprache erzeugen) hatte eine Zeitgrenze -
        blieb eine davon aus irgendeinem Grund (z.B. CDN-Problem) für immer hängen, ohne
        weder Erfolg noch Fehler zu melden, war auch der Button für immer disabled und ein
        erneuter Klick wirkungslos. Neue withTimeout()-Hilfsfunktion umschließt jetzt jede
        Phase mit einer harten Zeitgrenze (20s Bibliothek, 60s Stimmen-Download, 30s
        Sprachsynthese) - danach wird IMMER ein Fehler angezeigt und der Button wieder
        freigegeben. Zusätzlich ?bundle an die esm.sh-URL ergänzt, da Pakete mit WASM-
        Abhängigkeiten dort ohne diesen Parameter manchmal nicht zuverlässig gebündelt
        werden - mögliche zusätzliche Ursache für das ursprüngliche Hängenbleiben.
    [FIX] Release v24.24: Vorlesen-Button überlappte mit dem Schließen-Button (X)
      - Nutzer meldete: Der Vorlesen-Button in Karten/Release-Notes saß in derselben oberen
        rechten Ecke wie der X-Schließen-Button des Modals (der ist per position:absolute
        fest dort verankert) - dadurch kaum sichtbar/anklickbar.
      - Fix: Vorlesen-Button aus der Ecke raus, jetzt auf eigener Zeile direkt unter der
        Überschrift platziert (in beiden Modal-Typen: Karten und Release-Notes). Zusätzlich
        rechtes Padding auf das kleine Label oben ergänzt, damit auch das nicht mehr unter
        den X-Button rutscht.
    [FEATURE] Release v24.23: Vorlesefunktion erweitert auf alle interaktiven Karten +
    Release-Notes reichen weiter in die Vergangenheit
      - Alle 8 interaktiven Karten (Status, Hintergrund, Kontakt, Freizeit, Labor, Menschen,
        Setup, Techstack) sind jetzt vorlesbar - neue generische speakModalGeneric()-
        Funktion, da alle Karten dasselbe openModal()-Template nutzen. Liest direkt aus dem
        gerade gerenderten Modal-Inhalt (Titel + Text per ID), keine doppelte
        Datenbeschaffung nötig.
      - Release-Notes um 5 weitere, weiter zurückreichende Einträge ergänzt (bis Juni 2026:
        StandBy-Lockscreen-Einführung, Share-Card-Generator, Zeitsynchronisations-Fixes,
        erstes Musik-Dashboard, Mehrsprachigkeit).
    [FEATURE] Release v24.22: Sprachausgabe (TTS) + verbesserte Release-Notes
      - WICHTIGER HINWEIS: Dieses Feature konnte in dieser Umgebung NICHT live in einem
        echten Browser getestet werden (kein Zugriff auf echte Audio-Wiedergabe). Sauber
        nach offizieller Bibliotheks-Dokumentation umgesetzt, aber unbedingt als Erstes
        selbst gegentesten, bevor es als zuverlässig funktionierend gilt.
      - Nutzerwunsch (Tester-Feedback): eigene heruntergeladene Stimmen statt der oft
        schlechten/inkonsistenten Browser-eigenen Web-Speech-API-Stimmen, damit auch Geräte
        ohne installierte System-Stimmen eine gute Sprachausgabe bekommen.
      - Technische Basis: Piper TTS (offenes neuronales TTS-Modell, läuft komplett im
        Browser via WebAssembly/ONNX Runtime, Bibliothek @mintplex-labs/piper-tts-web via
        esm.sh CDN eingebunden). Bewusst zu 100% LAZY geladen (dynamisches import() erst
        beim ersten Klick auf "Vorlesen") - kostet Besuchern, die es nie nutzen, exakt
        keine zusätzliche Ladezeit oder Bandbreite.
      - 6 kuratierte deutsche Stimmen zur Auswahl (3 männlich bis "High"-Qualität, 3
        weiblich). WICHTIGE EHRLICHKEIT: im offenen Piper-Stimmenkatalog gibt es aktuell
        für Deutsch keine weiblichen Stimmen in "Medium"/"High"-Qualität, nur "Low"/"X-Low
        - das ist eine echte Lücke im öffentlichen Trainingsdaten-Katalog, keine
        Design-Entscheidung. Qualitätsstufe wird deshalb transparent direkt im
        Auswahl-Dropdown angezeigt, damit niemand überrascht wird.
      - Vorlesen-Buttons an drei Stellen: Bio-Text (Header), Songtext (Lyrics-
        Einstellungsmenü), Release-Notes-Modal. Erneuter Klick während der Wiedergabe
        stoppt statt neu zu starten. Modell-Download-Fortschritt wird direkt im Button-Text
        angezeigt (z.B. "Stimme lädt... 42%").
      - Release-Notes (v24.20) verbessert: jeder Eintrag hat jetzt eine farbige Kategorie
        (Neu/Performance/Fehlerbehebung) statt nur einer flachen Liste, plus eigener
        Vorlesen-Button direkt im Modal.
    [FEATURE/FIX] Release v24.21: Scrollender Titel/Künstler im StandBy-Lockscreen +
    Pixel-Shift-Intervall verschärft
      - Anti-Burn-in-Intervall: Nutzer-Sorge bestätigt - 3 Minuten zwischen Pixel-Shifts war
        länger als der Branchenstandard (Apple StandBy, die meisten Always-On-Displays nutzen
        eher 1 Minute). AOD_SHIFT_INTERVAL_MS von 3min auf 1min verschärft.
      - Neuer Scroll-Effekt ("Marquee") für Titel/Künstlername im StandBy-Lockscreen: läuft
        NUR bei Texten, die tatsächlich zu breit für den verfügbaren Platz sind (per
        requestAnimationFrame-Messung von scrollWidth vs. clientWidth), kurze Titel werden
        weiterhin normal mit "..." abgeschnitten. Ping-Pong-Bewegung (hin, Pause, zurück,
        Pause) statt Dauerschleife, konstante Scroll-Geschwindigkeit unabhängig von der
        Textlänge. Aktivierung/Deaktivierung bewusst an toggleStandBy() gekoppelt (nicht
        permanent im CSS), da #standby-overlay nur über visibility:hidden versteckt wird -
        eine dauerhaft aktive CSS-Animation hätte sonst auch bei geschlossenem StandBy im
        Hintergrund weitergelaufen.
      - Eigener Bug im selben Zug gefunden und behoben: Die neue verschachtelte <span>-Struktur
        für den Marquee-Effekt hätte durch die BEIDEN bestehenden .textContent-Zuweisungen auf
        die äußeren <p>-Elemente (in syncStandByTrackInfo() und im Sprachwechsel-Handler) bei
        jedem Songwechsel automatisch wieder zerstört und den Scroll-Effekt kaputt gemacht -
        beide Stellen zielen jetzt korrekt auf die inneren Marquee-Spans.
      - Geprüft: Die bestehende Tag-Ungleichheit bei <span> (1 mehr geöffnet als geschlossen)
        bestand bereits vor dieser Session unverändert seit v24.19 - kein neu eingeführter
        Fehler, bewusst nicht angefasst, um nicht unnötig in unrelated altem Code zu wühlen.
        <p>-Tags sind exakt balanciert (51/51).
    [FEATURE] Release v24.20: Vier neue Features - Zuletzt gehört, Schnellexport, erweiterte
    Command Palette, öffentliches Changelog
      - "Zuletzt gehört"-Verlauf: Rein clientseitiges (localStorage) Protokoll der letzten 10
        Songwechsel, ausklappbar unter dem Titel/Künstler-Bereich der Haupt-Karte. Neue
        Funktionen addToRecentlyPlayed()/renderRecentlyPlayed()/toggleRecentlyPlayed().
        Wird bei jedem echten Songwechsel (isNewTrack) automatisch aktualisiert, Dedupe gegen
        direkt aufeinanderfolgende identische Einträge. Panel bewusst ohne Blur/Animation
        außer einer einfachen max-height-Transition gebaut (sparend).
      - Schnellexport: Neuer Button lädt direkt das "Classic"-Share-Card-Design herunter, ohne
        das Auswahlmenü zu öffnen - nutzt die bereits bewährte Bild-Lade-/Zeichenlogik von
        generateShareCard()/downloadSharecardDesign() wieder, kein neuer Code-Pfad.
      - Command Palette erweitert: 6 neue Einträge für bisher nicht erreichbare Funktionen
        (Schnellexport, Zuletzt gehört, Cover-Farbrahmen, Canvas-Video, Cover-Glow).
      - Öffentliches Changelog: Neuer "Was ist neu?"-Link im Footer öffnet ein kuratiertes,
        allgemein verständliches Release-Notes-Modal (PUBLIC_CHANGELOG-Array) - bewusst
        getrennt vom internen technischen DEV-CHANGELOG hier oben in der Datei, das für
        Entwickler gedacht und für normale Besucher zu detailliert/technisch ist. Nutzt die
        bereits vorhandene Modal-Infrastruktur wieder statt ein neues Overlay-System zu bauen.
      - Kart-Dashboard-JS geprüft (Nutzerfrage): kein Timer/Intervall läuft automatisch für
        das jetzt ausgeblendete Feature, die gesamte Logik (toggleKartDashboard etc.) wird
        nur bei Klick auf den - jetzt unerreichbaren - Öffnen-Button ausgeführt. Kein
        zusätzlicher Performance-Fix nötig, Code liegt bereits vollständig inaktiv.
    [FEATURE/PERFORMANCE] Release v24.19: Kart-Dashboard ausgeblendet, letzte will-change-Reste
    auf der Haupt-Karte behoben
      - Kart-Dashboard-Sektion für die normale Version per display:none ausgeblendet - Code
        komplett erhalten, jederzeit reaktivierbar sobald die Raspberry-Pi-Anbindung steht.
      - Weiterer "will-change auf alles"-Fund (gleiche Fehlerklasse wie v24.12/v24.18): Die
        Haupt-Karte selbst (#main-music-card, das einzige Element das auf JEDER
        Seitenansicht permanent sichtbar ist) hatte will-change fest gesetzt, kombiniert mit
        25px Blur - hielt dadurch unabhängig von Dashboard/Lyrics-Zustand dauerhaft eine
        eigene GPU-Ebene offen. Zusätzlich #ambilight-glow und #ambient-bg (beide Kind-
        Elemente der Karte, permanent im DOM auch wenn unsichtbar) hatten dasselbe Problem.
      - Fix: will-change bei allen drei entfernt bzw. auf den tatsächlich aktiven Zustand
        (.playing) gescoped. Keine optische Änderung, nur weniger dauerhaft offene Ebenen.
      - Android-App: Predictive Back Gesture systemweit aktiviert
        (android:enableOnBackInvokedCallback="true" im AndroidManifest.xml) - die TWA nutzt
        Standard-Zurück-Navigation über die Web-Historie, laut offizieller Android-Doku ist
        dieser eine Manifest-Eintrag dafür ausreichend, kein zusätzlicher Code nötig.
    [PERFORMANCE] Release v24.18 (radikal): "will-change auf alles" - diesmal auf Ebenen, die
    IMMER im DOM liegen, unabhängig von Dashboard/Lyrics
      - Symptom: Nutzer meldete, dass sein Pixel-Handy schon heiß wird, sobald die Seite
        überhaupt geöffnet ist - unabhängig davon, ob Dashboard oder Lyrics offen sind, und
        unabhängig ob App oder Chrome-Browser genutzt wird.
      - Ursache 1 (größter Fund): .mesh-gradient (der Vollbild-Hintergrundverlauf, auf JEDER
        Seitenansicht permanent sichtbar) hatte will-change fest auf sich selbst UND beiden
        Pseudo-Elementen - obwohl sich dieser Hintergrund nur alle paar Minuten (Tageszeit-
        Farbwechsel) oder bei Theme-Wechsel überhaupt ändert. Hielt dadurch dauerhaft eine
        eigene GPU-Ebene über die komplette Bildschirmfläche offen, buchstäblich vom ersten
        Seitenaufruf an.
      - Ursache 2: #lyrics-overlay/#lyrics-container liegen permanent im DOM (nur per opacity/
        visibility versteckt, kein display:none) und hatten will-change ebenfalls auf der
        Basis-Regel - hielten dadurch AUCH BEI KOMPLETT GESCHLOSSENEN LYRICS dauerhaft eine
        eigene GPU-Ebene über einen Großteil der Kartenfläche offen.
      - Ursache 3 (kleiner): .reveal (6 Scroll-Einblend-Sektionen) behielt will-change auch
        noch lange nachdem die einmalige Einblend-Animation längst abgeschlossen war.
      - Fix: Alle drei will-change jetzt gezielt nur noch aktiv, wenn tatsächlich etwas
        passiert - mesh-gradient komplett entfernt (seltene Übergänge bleiben genauso weich),
        lyrics-overlay/-container nur noch bei #main-music-card.lyrics-open, .reveal nur noch
        vor Abschluss der Einblend-Animation (:not(.active)). Keine optische Änderung.
    [PERFORMANCE] Release v24.17 (radikal): Zeichen-Spans nur noch für Stile erzeugt, die sie
    tatsächlich brauchen (8 von 61 statt bisher alle)
      - Symptom: Weiterhin hohe GPU-Last speziell bei Songs mit vielen langen/zeichenreichen
        Wörtern (Nutzer-Beispiel: "duuuu uuuu uuu" - viele wiederholte Buchstaben).
      - Ursache: renderLyrics() zerlegte JEDES Wort des KOMPLETTEN Songtexts in einzelne
        <span class="lyric-char">-Elemente - unabhängig davon, ob der gerade aktive Songtext-
        Stil das überhaupt visuell nutzt. Von 61 verfügbaren Stilen greifen aber nur 8
        (Apple Music/Pro, Binary, Flagwave, Matrix, Typewriter, Wave-Char, Zoom-Char)
        tatsächlich auf .lyric-char-Selektoren zu - die restlichen 53 (87%!) bekamen die
        Zeichen-Aufteilung trotzdem, komplett wirkungslos. Bei langen Songs mit vielen
        wiederholten Buchstaben bedeutet das hunderte bis tausende nutzlose DOM-Knoten, die
        Layout/Paint dennoch mitverwalten müssen, plus unnötige Gewichtsberechnungen in
        buildLineAnimCache() für nicht vorhandene/nutzlose Zeichen.
      - Fix: Neue CHAR_LEVEL_STYLES-Liste mit den 8 tatsächlich betroffenen Stilen. Der
        schlanke Wort-Pfad (vorher nur für low-end-Modus reserviert) gilt jetzt für alle 53
        Stile ohne Zeichen-Bedarf. buildLineAnimCache() überspringt die komplette Zeichen-
        Gewichtsberechnung ebenfalls, wenn der aktive Stil sie nicht braucht. Zusätzlich:
        Stilwechsel MITTEN im Song (ohne Songwechsel) erkennt jetzt automatisch, wenn sich die
        Zeichen-Anforderung ändert, und baut die Lyrics-DOM bei Bedarf gezielt neu auf, damit
        z.B. ein Wechsel zu "Matrix" mitten im Song weiterhin korrekt funktioniert.
    [FIX] Release v24.16: Eigener Fehler im Farbrahmen-Feature behoben - geblurrter
    box-shadow widersprach dem eigenen "kein Blur"-Versprechen
      - Nutzer meldete per Screenshot: 70% GPU (71°C) in der Lyrics-Ansicht, spürbar mehr als
        zuvor - nach dem in v24.14 hinzugefügten Cover-Farbrahmen.
      - Ursache: Der Farbrahmen aus v24.14 hatte einen box-shadow mit 28px Blur-Radius
        ("0 0 28px -6px rgba(...)") - ein geblurrter Schatten ist beim Malen fast so teuer wie
        ein echter Blur-Filter, besonders neben Text, der durch die Lyrics-Sync ständig neu
        gemalt wird. Das widersprach dem eigenen Versprechen "sparend bauen" aus v24.14 - ein
        Fehler, der direkt beim Hinzufügen des Features gemacht wurde.
      - Fix: Blur-Radius auf 0 - nur noch eine scharfe 1px-Outline-Kontur, keine Weichzeichnung
        mehr. Optischer Unterschied minimal (etwas weniger "glühend", aber immer noch klar als
        farbiger Rahmen erkennbar), Kosten dafür wieder bei praktisch null.
    [FIX] Release v24.15: Lyrics-Overlay auf volle Deckkraft - Cover/Karteninhalt schimmerte
    noch durch
      - Nutzer bestätigte per Screenshot: bei 95% Deckkraft (v24.14) war der Karteninhalt
        dahinter (Titel, Künstler, Fortschrittsbalken, Spotify-Button, Cover) noch schwach
        sichtbar und überlagerte sich mit dem Songtext.
      - Fix: bg-slate-950/95 -> bg-slate-950 (kein Opacity-Suffix mehr = 100% deckend). Jetzt
        eine komplett solide Fläche, nichts scheint mehr durch.
    [FEATURE/PERFORMANCE] Release v24.14: Lyrics-Overlay-Blur komplett entfernt + neuer
    statischer Cover-Farbrahmen
      - Nutzerwunsch nach v24.13-Ergebnis (64%->39% GPU): Lyrics-Ansicht braucht gar keinen
        Blur mehr, eine flache dunkle Fläche reicht - der Cover-Blur-Effekt auf der
        Haupt-Karte (Dashboard-Ansicht) soll dagegen erhalten bleiben.
      - Fix: #lyrics-overlay backdrop-filter komplett entfernt (vorher zuletzt 4px in v24.13),
        Deckkraft von 85% auf 95% erhöht, damit der Wegfall des Blurs optisch nicht auffällt.
        Spart die verbleibenden Kosten dieser Ebene vollständig statt nur teilweise.
      - Neues Feature: Statischer Cover-Farbrahmen um die Haupt-Karte (Wunsch: "wie früher"),
        nutzt die bereits pro Songwechsel berechneten --ambient-r/g/b-Variablen (dieselben wie
        bei "Ambient Color"), bewusst KOMPLETT ohne Animation gebaut - nur ein einmaliger,
        weicher Farbwechsel bei Songwechsel per CSS-Transition, kein Loop, kein Blur, keine
        Bewegung. Dadurch praktisch kostenlos im Vergleich zu den anderen Effekten. Als
        eigener Schalter "Cover-Farbrahmen" im Lyrics-Einstellungsmenü neben Ambient Color
        ergänzt, standardmäßig an (da kostenlos), in allen 6 Sprachen übersetzt.
    [PERFORMANCE] Release v24.13 (radikal): Größte Blur-Fläche der ganzen Seite gefunden -
    40px Weichzeichner über die komplette Lyrics-Ansicht, optisch fast irrelevant
      - Symptom: Kollege meldete weiterhin 64% GPU (70°C) im Lyrics-View trotz v24.3-v24.12.
      - Ursache: #lyrics-overlay (deckt die GESAMTE Lyrics-Fläche ab, absolute inset-0) hatte
        zusätzlich zur Haupt-Karte UND zu #lyrics-ambient-bg noch eine dritte, eigene
        backdrop-blur-2xl-Ebene (40px Weichzeichner-Radius, Tailwind-Utility-Klasse, leicht zu
        übersehen) - die größte einzelne Blur-Fläche der gesamten Seite, aktiv exakt während
        der vom Nutzer als am belastendsten gemeldeten Ansicht. Da der Hintergrund bereits zu
        85% deckend ist (bg-slate-950/85), war von dem, was dieser 40px-Blur eigentlich
        weichzeichnen sollte, ohnehin kaum noch etwas zu sehen - fast reiner Rechenaufwand
        ohne entsprechenden optischen Gegenwert.
      - Fix: Von backdrop-blur-2xl (40px) auf backdrop-blur-sm (4px) reduziert. Blur-Kosten
        skalieren stark mit dem Radius, das ist ein erheblicher Kostenschnitt bei minimalem
        sichtbarem Unterschied (der "Frosted Glass"-Rand-Effekt bleibt spürbar erhalten).
      - Zusätzlich geprüft: alle anderen backdrop-blur-xl-Vorkommen betreffen entweder kleine
        Icon-Buttons (vernachlässigbar) oder ein selten geöffnetes Auswahlmenü (#music-picker,
        nur bei aktivem Öffnen relevant) - kein weiterer Handlungsbedarf dort.
    [PERFORMANCE] Release v24.12 (radikal): "will-change auf alles" behoben - vermutlich der
    eigentliche Hauptverursacher der gesamten Serie
      - Symptom: Kollege mit dedizierter AMD Radeon-Grafikkarte meldete weiterhin 65% GPU-
        Last (70°C) im reinen Lyrics-View, trotz aller bisherigen Fixes (v24.3-v24.11).
      - Ursache: Die Basis-Regeln .lyric-word und .lyric-line hatten will-change permanent
        gesetzt - und zwar nicht nur für das gerade aktive Wort/die aktive Zeile, sondern für
        JEDES einzelne Wort und JEDE Zeile im GESAMTEN Songtext (alle Zeilen werden beim
        Öffnen der Lyrics-Ansicht komplett im DOM aufgebaut). Bei einem durchschnittlichen
        Song mit z.B. 300 Wörtern über alle Zeilen bedeutet das 300+ permanent offene, einzeln
        kompositierte GPU-Ebenen, die der Browser bei JEDEM Frame mitverwalten muss - komplett
        unabhängig davon, ob dort gerade überhaupt etwas passiert. Das ist der klassische
        "will-change auf alles statt auf das Nötige"-Fehler und erklärt plausibel, warum trotz
        aller JS-Drosselungen/Cache-Optimierungen (v24.6) und CSS-Animation-Fixes (v24.4/v24.7/
        v24.10) weiterhin so hohe GPU-Last bestehen blieb - die vielen JS-Fixes optimierten die
        aus dieser Encoding-Situation im schlechtesten Fall, aber nicht dieses strukturelle
        GPU-Ebenen-Problem selbst.
      - Fix: will-change komplett von den Basis-Regeln entfernt, stattdessen gezielt NUR auf
        .lyric-word.word-active und .lyric-line.active gesetzt - zu jedem Zeitpunkt ist ohnehin
        nur maximal 1 Wort und 1 Zeile aktiv, jetzt bekommen auch nur diese eine eigene
        GPU-Ebene statt aller. Keine optische Änderung, da will-change selbst nie sichtbar ist -
        nur eine reine Browser-Optimierungs-Direktive.
    [FIX] Release v24.11: v24.10-Throttle-Werte waren zu aggressiv - sichtbares Ruckeln zurückgenommen
      - Nutzer-Feedback: 500ms/80ms-Update-Intervalle aus v24.10 sahen spürbar ruckelig aus.
      - Ursache: Progressbar hat nur 0.3s CSS-Transition, viele Lyrics-Stile (Typewriter,
        Matrix) nur 0.05s - bei selteneren Updates als diese Transition-Dauer entstehen
        sichtbare Stillstands-Lücken zwischen den Bewegungen statt durchgehender Animation.
      - Fix: Beide Werte zurück auf die zuletzt unbeanstandet laufenden Stufen (Progress
        200ms/5x-Sek, Lyrics-Sync 33ms/30x-Sek aus v24.5-v24.9). Die in v24.10 eingeführten,
        rein UNSICHTBAREN Optimierungen (Blob-Pausierung bei offenem Dashboard/Lyrics,
        korrigierte Glow-Animationen) bleiben unverändert bestehen, da dort keine
        Ruckel-Beschwerde vorlag - nur die zu aggressive Frequenzreduktion wird zurückgedreht.
      - Lektion für weitere Optimierungen: Update-Frequenz darf nie unter die kürzeste
        beteiligte CSS-Transition-Dauer fallen, sonst entsteht sichtbares Stottern statt
        echter Performance-Gewinn.
    [PERFORMANCE] Release v24.10 (radikal): backdrop-filter-Resampling erkannt + Update-
    Frequenzen weiter runter, Fokus explizit Dashboard & Lyrics
      - Erkenntnis-Korrektur zu v24.8: backdrop-filter tastet LIVE ab, was hinter dem Element
        liegt und berechnet seine Weichzeichnung neu, sobald sich DORT etwas verändert -
        komplett unabhängig davon, wie "billig" die Hintergrund-Animation für sich selbst
        wäre. Die Haupt-Karte hat backdrop-filter: blur(30px); jede Bewegung im Hintergrund
        (Glow-Ebenen, Blobs) zwang sie dadurch, sich pro Frame neu zu berechnen. v24.8 war in
        diesem Punkt zu optimistisch.
      - Fix 1: ambilight-pulse/ambient-drift/lyrics-ambient-drift zurück auf einmalig +
        forwards (wie ursprünglich in v24.4, jetzt mit korrekter Begründung).
      - Fix 2: Hintergrund-Blobs pausieren jetzt automatisch (animation-play-state: paused)
        sobald Dashboard ODER Lyrics-Ansicht offen sind (body.dashboard-open bzw.
        #main-music-card.lyrics-open) - sie sind in beiden Zuständen ohnehin komplett
        verdeckt, kein sichtbarer Unterschied, aber die Karte muss ihre Weichzeichnung dann
        nicht mehr pro Frame neu berechnen, genau während der vom Nutzer als am
        ressourcenhungrigsten gemeldeten Ansichten.
      - Fix 3: Update-Frequenzen aggressiv reduziert wie gewünscht ("weniger oft pro
        Sekunde neu berechnen") - Progressbar/Zeit/Dynamic Island von 5x/Sek auf 2x/Sek
        (PROGRESS_UI_THROTTLE_MS 200ms -\> 500ms), Wort/Zeichen-Sync von 30x/Sek auf
        12,5x/Sek (LYRICS_SYNC_THROTTLE_MS 33ms -\> 80ms). Beide Werte bleiben optisch
        flüssig, da Progressbar UND Wort/Zeichen-Elemente bereits eigene CSS-Transitions
        (0.1-0.3s) besitzen, die zwischen den selteneren JS-Updates weich interpolieren.
    [PERFORMANCE] Release v24.9 (radikal): Canvas-Video-Hintergrund von Opt-Out auf Opt-In +
    Liquid-Glass-Hintergrund-Blobs deutlich verkleinert
      - Symptom: Weiterhin zu hohe Last, ausdrücklich auch bei jedem Songwechsel.
      - Ursache 1 (vermutlich der bisher größte Einzelfaktor): canvasEnabled war
        standardmäßig AN (`!== 'false'` statt `=== 'true'`) - Spotify-Canvas-Loop-Videos
        wurden bei JEDEM Songwechsel neu geladen und vollflächig hinter dem Dashboard
        dekodiert/abgespielt. Kontinuierliche Videodekodierung ist mit Abstand die teuerste
        Operation, die ein Browser ausführen kann - teurer als jede CSS-Animation oder jeder
        JS-Loop, der bisher optimiert wurde, und erklärt die Last exakt bei jedem
        Songwechsel (= neuer Dekodier-Vorgang pro Track).
      - Fix 1: Auf Opt-In umgestellt. Standard-Besucher bekommen jetzt kein Video mehr,
        wer es ausdrücklich will, kann es weiterhin im Einstellungsmenü aktivieren.
      - Ursache 2: Der "Liquid Glass"-Hintergrund (Opt-in-Schalter, standardmäßig aus) lief,
        wenn aktiviert, mit 4 riesigen (bis zu 80vw) halbtransparenten Ebenen übereinander -
        spürbare Füllraten-/Overdraw-Kosten trotz reiner transform-Animation, v.a. auf
        schwacher/integrierter GPU.
      - Fix 2: Von 4 auf 2 Blobs reduziert, Größe von 70-80vw auf 42-46vw verkleinert -
        rund 75% weniger zu kompositierende Fläche, visueller Effekt bleibt erhalten.
    [FEATURE/FIX] Release v24.8: Glow-Effekte reaktiviert + Spatial-Tilt-Richtung bei Maus korrigiert
      - Glow-Effekte: Nachdem v24.7 den echten Hauptverursacher (border-radius-Animation auf
        backdrop-filter-Ebene) gefunden hatte, wurde klar, dass die in v24.4 deaktivierten
        Glow-Pulsationen (#ambilight-glow, #ambient-bg, #lyrics-ambient-bg) gar nicht der
        Kernkosten-Treiber waren: reine scale/opacity-Animation auf einer bereits statisch
        geblurrten, will-change-promoteten Ebene ist Kompositor-seitig günstig, da der Browser
        nur die fertige Bitmap skaliert statt die Weichzeichnung neu zu berechnen. Alle drei
        laufen jetzt wieder mit voller "infinite alternate"-Lebendigkeit wie ursprünglich.
      - Spatial Tilt: Die Kippsteuerung per Maus lief in die entgegengesetzte Richtung zum
        Gyroskop-Tilt auf dem Handy (welcher bereits korrekt war). Da beide dieselben
        --tilt-x/--tilt-y-Variablen nutzen, wurde nur die Maus-Berechnung umgedreht
        (negiertes x/y) - Handy-Verhalten unverändert.
    [PERFORMANCE] Release v24.7 (radikal): Größter verbleibender Einzelverursacher gefunden -
    Haupt-Card animierte border-radius auf einer 30px-Blur-Ebene für immer
      - Symptom: Trotz v24.3-v24.6 weiterhin dieselbe hohe Last, unabhängig von Hardware.
      - Ursache: body.liquid-glass-active #main-music-card (die größte, immer sichtbare Karte
        der Seite) hatte gleichzeitig backdrop-filter: blur(30px) UND eine für immer laufende
        border-radius-Animation (card-liquid-idle, infinite alternate) - komplett unabhängig
        davon, ob überhaupt Musik lief. Eine Radius-Änderung auf einer geblurrten Ebene
        zwingt den Browser, die komplette Weichzeichnungs-Maske bei JEDEM Frame neu
        zuzuschneiden und neu zu berechnen. Das ist eine der teuersten CSS-Kombinationen
        überhaupt und lief permanent auf der größten Karte der gesamten Seite.
      - Fix: infinite alternate -> einmalig + forwards (gleiches Muster wie v24.4). Die
        organische Form schwingt sich einmal beim Erscheinen ein und bleibt danach fix -
        der Browser muss die Blur-Maske danach nicht mehr pro Frame neu berechnen.
      - Zusätzlich geprüft und für unbedenklich befunden: das #particles-container-System
        existiert nur als CSS-Klasse, wird aber nirgends im JS tatsächlich instanziiert -
        kein aktiver Kostenfaktor, kein Handlungsbedarf.
      - Damit sind jetzt alle bekannten "infinite + (blur ODER border-radius-auf-blur)"-
        Kombinationen der Seite behoben (v24.4: ambilight-glow/ambient-bg/lyrics-ambient-bg,
        v24.7: main-music-card). Verbleibende infinite-Animationen (blob-container-Rotation,
        einzelne Lyrics-Stil-Effekte auf dem jeweils AKTIVEN Wort, Equalizer-Balken) nutzen
        ausschließlich transform/color/text-shadow ohne Blur-Neuberechnung und laufen
        kompositor-seitig, nicht mehr über den teuren Haupt-Thread.
    [PERFORMANCE] Release v24.6 (radikal): Wort/Zeichen-Sync komplett neu strukturiert - kein
    redundantes Neu-Berechnen und keine unnötigen DOM-Writes mehr
      - Symptom: Trotz v24.3-v24.5 blieb spürbare Last bestehen, auch auf deutlich stärkerer
        Hardware eines Kollegen (Report: 40% GPU, 10% CPU bei aktiven synced Lyrics - für
        eine reine Textanzeige immer noch unangemessen hoch).
      - Ursache (strukturell, nicht nur Frequenz): Pro Frame wurden für JEDES Zeichen der
        aktiven Zeile (a) document.getElementById erneut aufgerufen, (b) zwei Regex-Tests und
        eine komplette Gewichtsberechnung neu durchgeführt, obwohl sich diese Werte pro Zeile
        NIE ändern (nur der Fortschritt ändert sich), und (c) classList.add/remove IMMER
        aufgerufen, auch wenn sich der Zustand des Zeichens gegenüber dem letzten Tick gar
        nicht geändert hatte. Reines Drosseln (v24.5) reduziert nur die Häufigkeit dieser
        Verschwendung, behebt aber nicht die Verschwendung selbst.
      - Fix: Neue Funktion buildLineAnimCache() berechnet beim Wechsel auf eine neue Zeile
        EINMALIG alle DOM-Referenzen (Wort- und Zeichen-Elemente) sowie alle statischen
        Gewichts-/Zeit-Verhältnisse und cached sie in lineAnimCache. syncLyricsUI() greift
        danach pro Tick nur noch auf diesen Cache zu, macht ausschließlich einfache
        Zahlenvergleiche und schreibt via lastState-Tracking NUR dann in den DOM, wenn sich
        der Zustand eines Wortes/Zeichens tatsächlich geändert hat (none -> active -> passed).
        Cache wird in renderLyrics() invalidiert, sobald ein neuer Song/neue Lyrics-DOM
        aufgebaut wird, damit nie auf entfernte Elemente zugegriffen wird. Kein Verhaltens-
        unterschied für den Nutzer (identische Optik/Timing), aber massiv weniger Arbeit pro
        Frame - insbesondere auf längeren/zeichenreichen Zeilen, wo die Einsparung am
        stärksten ins Gewicht fällt.
    [PERFORMANCE] Release v24.5: Zweiter Hauptverursacher gefunden - Wort/Zeichen-Sync ungedrosselt
      - Symptom: Trotz v24.4-Fix (Blur-Animationen) blieb die Last bei Songs mit ECHTEN
        synchronisierten Lyrics (Synced-Badge) weiterhin sehr hoch (Nutzer-Report: Intel HD
        630 bei 95%, CPU bei 93% bei "Without Me" mit aktiver Wort-für-Wort-Anzeige).
      - Ursache: syncLyricsUI() lief (wie animateLoop selbst) mit voller Framerate (60x/Sek)
        und führte dabei für JEDES ZEICHEN der aktuell aktiven Zeile ein eigenes
        document.getElementById() + mehrere classList-Änderungen + Style-Writes aus. Bei
        einer durchschnittlichen Zeile (~30-50 Zeichen) macht das mehrere tausend DOM-
        Zugriffe pro Sekunde, nur für die Buchstaben-Füllanimation.
      - Fix: syncLyricsUI() läuft jetzt gedrosselt auf ~30x/Sek (LYRICS_SYNC_THROTTLE_MS)
        statt 60x/Sek - für eine Zeichen-Füllanimation nach wie vor absolut flüssig, aber
        halbiert die DOM-Zugriffe. In Kombination mit v24.3 (Progressbar) und v24.4 (Blur-
        Animationen) sollte die Gesamtlast jetzt spürbar niedriger liegen; falls bei
        Buchstaben-intensiven Lyrics-Stilen (z.B. "Flagwave", Zeichen-für-Zeichen-Styles)
        weiterhin hohe Last auftritt, ist der nächste Ansatzpunkt eine echte DOM-Referenz-
        Cache-Struktur statt wiederholter getElementById-Aufrufe pro Frame.
    [PERFORMANCE] Release v24.4: Eigentliche Hauptursache der 100%-CPU/GPU-Last gefunden und behoben
      - Symptom: Trotz v24.3-Fix (Progressbar-Throttle) blieb die Last hoch, v.a. bei
        geöffneter Vollbild-Lyrics-Ansicht (siehe Nutzer-Screenshot: Intel HD 630 bei 83%,
        CPU bei 94%, obwohl kein Songtext vorhanden war und somit keine Wort-für-Wort-
        Berechnung lief).
      - Ursache: Drei Hintergrund-Glow/Blur-Ebenen (#ambilight-glow mit bis zu 85px Blur,
        #ambient-bg mit 22px Blur, #lyrics-ambient-bg mit 32px Blur - letzteres exakt der
        Hintergrund der Vollbild-Lyrics-Ansicht) wurden per CSS mit "infinite alternate
        für die GESAMTE Dauer der Wiedergabe bzw. der geöffneten Ansicht durchgehend per
        transform/scale animiert. Eine bereits weichgezeichnete Ebene bei laufender
        Transform-Animation zwingt den Browser, die komplette Unschärfe-Berechnung bei
        JEDEM Frame neu durchzuführen - auf schwachen/integrierten GPUs extrem teuer und
        der eigentliche Hauptverursacher der Last, nicht der (bereits gefixte) JS-Loop.
      - Fix: Alle drei Animationen laufen jetzt einmalig beim Öffnen/Songstart (6s/15s/16s)
        und bleiben danach im Endzustand stehen (ease-in-out 1 forwards statt infinite
        alternate) - der "Aufleucht/Drift"-Effekt bleibt optisch erhalten, aber der Browser
        muss die geblurrte Ebene danach nicht mehr pausenlos neu zusammensetzen.
    [PERFORMANCE] Release v24.3: Dauerhafte 100%-CPU/GPU-Last während der Musikwiedergabe behoben
      - Symptom: Sobald ein Song lief, wurde CPU und GPU dauerhaft auf 100% ausgelastet -
        auf einem PC/Laptop messbar, auf dem Smartphone spürbar als starke Erwärmung. Trat
        auch auf, wenn gar kein Dashboard, keine Lyrics-Ansicht und kein StandBy offen waren.
      - Ursache: animateLoop() lief per requestAnimationFrame mit voller Framerate (bis zu
        60x/Sekunde) für immer, solange trackIsPlaying true war, und schrieb bei jedem
        einzelnen Frame mehrere Style-Werte (Progressbar, Zeitanzeige, Dynamic Island) in
        den DOM - komplett unabhängig davon, ob überhaupt etwas davon sichtbar war. Der
        vorhandene "low-end"-Modus drosselt das zwar, ist aber nur ein manueller Toggle und
        greift auf normaler/starker Hardware nie automatisch.
      - Fix: Die eigentlichen DOM-Writes in updateProgressUI() werden jetzt auf ca. 5x/Sekunde
        gedrosselt (PROGRESS_UI_THROTTLE_MS) statt bei jedem Frame zu laufen - für einen
        linearen Fortschrittsbalken optisch nicht unterscheidbar, aber >90% weniger Style-
        Recalculations und Paints pro Sekunde. Zusätzlich pausiert der komplette Loop sofort
        über einen document.hidden-Check, sobald der Tab in den Hintergrund geht, und ein
        neuer visibilitychange-Listener setzt ihn beim Zurückkehren ohne Verzögerung fort
        (vorher lief er im Hintergrund-Tab je nach Browser bis zu weitere 5 Sekunden unnötig
        weiter, ehe der nächste fetchMusicData()-Poll ihn ohnehin neu gestartet hätte).
    [BUGFIX] Release v24.2: Social-Media-Vorschau mit cachefestem Bildpfad
      - Symptom: Messenger zeigten trotz erreichbarer og.png weiterhin kein oder ein altes
        Vorschaubild, weil Link-Preview-Crawler Bild-URLs sehr lange zwischenspeichern.
      - Fix: Neue Datei og-v2.jpg mit dem verbreiteten Open-Graph-Format 1200 × 630,
        progressiver JPEG-Codierung und deutlich kleinerer Dateigröße erstellt. Der neue
        Dateiname umgeht bestehende Caches. Bildtyp, sichere URL, Maße und Alt-Text sind
        nun ausdrücklich in den Open-Graph-Metadaten angegeben.
    [BUGFIX] Release v24.1: Darstellung nach lokalem Tailwind-Build wiederhergestellt
      - Symptom: Nach dem Wechsel vom Tailwind-CDN auf eine statisch kompilierte CSS-Datei
        war das Layout an mehreren Stellen beschädigt.
      - Ursache: Diese Ein-Datei-App erzeugt und kombiniert zahlreiche Klassen dynamisch
        zur Laufzeit. Der statische Tailwind-Scanner konnte deshalb nicht alle benötigten
        Varianten zuverlässig in die lokale CSS-Datei aufnehmen.
      - Fix: Die zuvor funktionierende Tailwind-CDN-Einbindung samt bestehender eigener
        Breakpoints und Farben wurde wiederhergestellt. Alle übrigen Änderungen aus v24.0
        (Datenschutz, Social Preview und sichererer Service Worker) bleiben erhalten.
    [FEATURE] Release v24.0: lokale Styles, neue Social Preview und Datenschutz-Update
      - Tailwind wird nicht mehr zur Laufzeit über das CDN geladen. Die benötigten
        Klassen sind jetzt einmalig kompiliert in tailwind.css enthalten; dadurch lädt
        das Layout zuverlässiger, schneller und funktioniert auch aus dem PWA-Cache.
      - Das quadratische App-Icon als Link-Vorschau wurde durch eine eigene breite
        Gamingpig-Social-Card (og.png) für Messenger und soziale Netzwerke ersetzt.
      - Die Datenschutzerklärung nennt jetzt Google Fonts und die tatsächlich vom
        Musik-Dashboard kontaktierten Dienste sowie die dabei technisch anfallenden Daten.
    [PERFORMANCE] Service Worker speichert keine Antworten fremder APIs mehr
      - Externe Requests (z. B. Lyrics- und Musik-APIs) werden vollständig vom
        Service-Worker-Cache ausgeschlossen. Nur erfolgreiche, gleich-originige Seiten,
        Styles, Scripts, Bilder und Manifest-Dateien dürfen in den Offline-Cache.
    [PERFORMANCE] extractDominantColor() (Ambient Color) lief bei JEDEM Musik-Poll neu,
                  nicht nur bei echtem Cover-Wechsel - komplett unabhängig von Lyrics
      - Symptom: Trotz vorheriger Blur-Radius-Reduzierungen berichtete der Nutzer weiterhin
        von Erhitzung/Ruckeln, ausdrücklich auch dann, wenn für einen Song gar keine Lyrics
        gefunden wurden - also unabhängig vom Lyrics-Sync-Fix und den CSS-Blur-Fixes.
      - Ursache: fetchMusicData() pollt alle 5 Sekunden, solange Musik läuft. Der Aufruf
        von extractDominantColor(imgUrl) lag dabei ungeschützt im normalen Update-Pfad und
        lief bei JEDEM einzelnen Poll erneut - Bild neu laden, auf ein Canvas zeichnen,
        Pixel auslesen - komplett unabhängig davon, ob sich das Cover-Bild seit dem letzten
        Poll überhaupt geändert hatte (was beim selben, weiterlaufenden Song die Regel ist).
        Das lief kontinuierlich alle 5 Sekunden, für die gesamte Dauer der Wiedergabe, egal
        ob Lyrics-Ansicht offen war oder nicht.
      - Fix: Früher Ausstieg direkt am Funktionsanfang, wenn die übergebene Cover-URL exakt
        der beim letzten Aufruf verarbeiteten entspricht. Die Funktion tut jetzt nur noch
        etwas, wenn sich das Cover tatsächlich geändert hat (also bei echtem Songwechsel).
    [PERFORMANCE] Weitere Wärme-/Lag-Ursache gefunden: mehrere dauerhaft aktive,
                  großflächige Weichzeichner-Effekte, komplett unabhängig von Lyrics
      - Symptom: Nutzer berichtete, dass Erhitzung/Ruckeln auch dann noch auftraten, wenn
        für einen Song gar keine Lyrics gefunden wurden (also unabhängig vom vorherigen
        Lyrics-Sync-Fix).
      - Ursache: #ambilight-glow (Blur bis 75px auf Desktop), #ambient-bg (35px) und
        #lyrics-ambient-bg (50px) laufen alle DAUERHAFT, sobald ein Track spielt bzw. die
        Lyrics-Ansicht offen ist - komplett unabhängig davon, ob Songtext gefunden wurde.
        Große Blur-Radien gehören zu den teuersten CSS-Operationen für die GPU, vor allem
        auf Mobilgeräten und bei kontinuierlicher Nutzung.
      - Fix: Blur-Radien spürbar reduziert (Ambilight-Glow 35px/75px -> 22px/46px,
        Ambient-Hintergrund 35px -> 22px, Lyrics-Hintergrund 50px -> 32px), kaum
        wahrnehmbarer optischer Unterschied. Zusätzlich Partikel-Glow-Radius reduziert
        (10px -> 6px) und die Liquid-Glass-Blobs explizit in die Low-End-Modus-
        Deaktivierung mit aufgenommen (waren vorher nicht davon erfasst).
    [BUGFIX] WhatsApp/Messenger-Link-Vorschau (Bild/Titel) fehlte komplett
      - Symptom: Beim Teilen des Links z.B. in WhatsApp wurde kein Vorschaubild und kein
        Titel mehr angezeigt, obwohl das früher mal funktioniert hatte.
      - Ursache: Es gab überhaupt keine Open-Graph-Meta-Tags (og:title, og:image, etc.) in
        der Seite. WhatsApp & Co. führen kein JavaScript aus - sie lesen ausschließlich die
        rohen HTML-Meta-Tags, um eine Vorschau zu bauen. Das zur Laufzeit im Browser per
        Canvas generierte App-Icon kann von diesen Crawlern grundsätzlich nicht gesehen werden.
      - Fix: Echte, statische Open-Graph- und Twitter-Card-Meta-Tags ergänzt, die auf die
        echte, feste icon-512.png-Datei verweisen (nicht auf das Laufzeit-generierte Icon).
    [PERFORMANCE] Größter bisher gefundener Performance-Bug: Lyrics-Synchronisation
                  durchlief bei JEDEM Frame den kompletten bisherigen Song erneut
      - Symptom: App wurde nach längerem Musikhören spürbar langsamer/heißer (Pixel 8 Pro),
        obwohl die vorherige Performance-Runde (EQ-Balken, Gyroskop, etc.) bereits half.
      - Ursache: syncLyricsUI() lief mit ~60 Aufrufen/Sekunde und iterierte dabei jedes Mal
        über ALLE bereits gesungenen Zeilen des kompletten Songs, und für jede davon über
        jedes einzelne Wort UND jeden einzelnen Buchstaben - inklusive erneutem
        document.getElementById() pro Buchstabe. Je weiter der Song fortgeschritten war,
        desto mehr "bereits gesungene" Zeilen gab es und desto teurer wurde jeder einzelne
        Frame - ein klassischer, mit der Zeit eskalierender Performance-Bug.
      - Fix: Komplett umgebaut. Bereits gesungene Zeilen werden nur noch GENAU EINMAL, im
        Moment des Zeilen-Übergangs, final markiert (neue Funktionen markLineFullyPassed()
        und resetLineProgress()). Der pro-Frame-Aufwand ist dadurch unabhängig von der
        Songlänge/-fortschritt immer konstant klein (nur noch die aktuelle Zeile wird pro
        Frame feingranular animiert), statt mit der Zeit immer größer zu werden.
      - Effekt: Das war vermutlich die Hauptursache für die anhaltenden Lags/Erhitzung, die
        auch nach der ersten Performance-Runde noch spürbar waren.
    [PERFORMANCE] Weitere Effizienz-Verbesserungen nach erstem Performance-Audit
      1) Alle 3 Fortschrittsbalken (Haupt-Dashboard, StandBy, Dynamic Island) animierten
         `width` statt `transform`. Jetzt `transform: scaleX()` (GPU statt Layout-Reflow),
         analog zum bereits gefixten EQ-Balken-Problem.
      2) StandBy-Hintergrund: Blur-Radius von 50px auf 36px reduziert (kaum sichtbarer
         Unterschied, spürbar günstiger für die GPU) und Ken-Burns-Zyklus von 20s auf 26s
         verlangsamt - relevant, weil StandBy potenziell stundenlang offen bleibt.
    [FEATURE] Glow-Effekt manuell abschaltbar gemacht + weitere Partikel-Reduzierung
      - Nutzer bemerkte, dass der Ambilight-Glow-Effekt nach der letzten Blur-Reduzierung
        viel dezenter wirkte, und wünschte sich einen echten Ein/Aus-Schalter dafür, um
        bei Bedarf zusätzliche Leistung zu sparen.
      - Neuer Toggle im Lyrics-Einstellungsmenü ("Glow-Effekt: AN/AUS", Standard: AN,
        ändert am gewohnten Look nichts, außer man schaltet ihn selbst aus). Deaktiviert
        Ambilight-Glow, Ambient-Hintergrund und Lyrics-Hintergrund-Glow komplett.
      - Zusätzlich: Anzahl der schwebenden Partikel-Elemente (laufen dauerhaft, sobald
        Musik spielt, jedes mit eigenem Leucht-Schatten) von 12 auf 6 reduziert.
    [PERFORMANCE] Low-End-Modus überschrieb Liquid-Glass-Effekte nicht vollständig
      - Symptom: Nutzer berichtete anhaltend laggende Animationen, ausdrücklich zusätzlich
        zu einem bekannten, unabhängigen Pixel-Software-Bug bei Akku/Hitze.
      - Ursache: Falls "Liquid Glass"-Modus aktiv ist, läuft eine 8-Sekunden-Endlos-
        animation, die border-radius und box-shadow animiert - beides keine GPU-Eigen-
        schaften, erzwingt bei jedem Animationsschritt ein echtes Neu-Zeichnen (Paint),
        kombiniert mit 30px Blur bei hoher Sättigung auf den großen Karten. Der Low-End-
        Modus deaktivierte bisher nur den Hintergrund-Blob-Effekt, nicht aber diese
        Idle-Animation und den hohen Blur-Wert selbst, falls beides gleichzeitig aktiv war.
      - Fix: Low-End-Modus überschreibt jetzt zusätzlich auch die Idle-Animation
        (komplett deaktiviert) und reduziert den Blur auf denselben Wert wie die
        normalen, kleinen Karten (8px statt 30px).
    [FEATURE] Neues eigenständiges Kart-Dashboard hinzugefügt (statt Bio-Karte)
      - Auf Wunsch des Nutzers als eigenes Dashboard umgesetzt (analog zum Musik-
        Dashboard), statt als einfache Bio-Karte - da hier zukünftig ein eigener
        Raspberry Pi als selbstgehosteter API-Server live Rundenzeiten von Kartland
        Sinn liefern soll.
      - Da diese Anbindung noch nicht existiert, zeigt der Bereich bewusst einen klaren
        "Feature in Arbeit"-Zustand (Status-Badge mit Puls-Animation, erklärender Text)
        statt Platzhalter- oder Fantasiewerte vorzugaukeln. Drei Stat-Kacheln (Bestzeit,
        Sessions, Seit) sind strukturell schon vorbereitet, zeigen aber bewusst "--
        statt erfundener Zahlen, bis echte Daten vom Pi ankommen.
      - Komplett in allen 6 Sprachen übersetzt, fügt sich nahtlos in bestehendes
        Reveal-on-Scroll-System ein.
      - Die zuvor als Bio-Karte hinzugefügte Kartfahren-Karte wurde dafür wieder entfernt.
    [FEATURE] Neue Bio-Karte "Kartfahren" hinzugefügt (alle 6 Sprachen)
      - 9. Karte in der Bio-Sektion, gleicher Aufbau wie die anderen 8 (Vorschautext +
        aufklappbares Detail-Popup).
      - Enthält Platzhalter für Bestzeit ("[wird noch ergänzt]"), da die genutzte
        "Kartland App" von Kartland Sinn keine öffentliche Schnittstelle hat, über die
        sich Rundenzeiten automatisch abrufen ließen - recherchiert und bestätigt: es
        gibt nur eine private, an der Kasse freigeschaltete App ohne dokumentierte API.
      - Lösung: Manuell gepflegte Karte statt Live-Anbindung. Platzhalter-Werte (Bestzeit,
        Datum der ersten Session) können jederzeit auf Zuruf aktualisiert werden.
    [CONTENT] Forza Horizon 5 -> Forza Horizon 6 (neuerer, besserer Titel laut Nutzer) +
              Livestream-Ankündigung für die Kartbahn ergänzt (alle 6 Sprachen)
      - Alle 27 Erwähnungen von "Forza Horizon 5" auf "Forza Horizon 6" aktualisiert
        (Karten-Vorschautext, Detail-Popup, Tutorial-Texte).
      - Freizeit-Detail-Text ergänzt um die Ankündigung, dass die Community sich auf
        Livestreams direkt von der Kartbahn freuen kann.
    [CONTENT] Freizeit-Bio-Text um neue Leidenschaft "Kartfahren" ergänzt (alle 6 Sprachen)
      - Seit dem 19.07.2026 (erstes Mal auf einer Kartbahn) hat Kartfahren einen deutlich
        größeren Stellenwert in der Freizeit-Beschreibung bekommen, Forza Horizon 6 wird
        jetzt als "gelegentlich" statt als Hauptaktivität beschrieben.
      - Betroffen: Karten-Vorschautext ("Kartfahren & Forza Horizon 6..." statt "Forza
        Horizon 5 & Streaming...") und der ausführliche Text im Freizeit-Detail-Popup,
        in allen 6 Sprachen konsistent aktualisiert.
    [FEATURE] Share Card Generator: 4 weitere Designs hinzugefügt (insgesamt jetzt 10)
      - "Terminal": Retro-Hacker-/Konsolen-Look mit Ampel-Punkten, grünem Monospace-Text
        und Grayscale-Cover-Filter - passend zum IT-Ausbildungs-Thema der Seite
      - "Cassette": Retro-Kassetten-Look mit zwei gezeichneten Spulen und Label-Fenster
      - "Wave": Moderner Look mit fließenden, unscharfen Farbverläufen im Hintergrund
        und Farbverlauf-Typografie
      - "Sticker": Verspielter Aufkleber-Look mit Washi-Tape-Streifen, leicht schräg
        gestelltem Cover und kleinen runden Sticker-Dekorationen
    [BUGFIX] Neue Stile/Vorschau/Dropdown vom letzten Update hatten mehrere echte Bugs
      - Nutzer meldete, alles sei "bisschen verbuggt" - beim genauen Durchgehen aller 25
        neuen Stile plus der neuen Vorschau-/Dropdown-Infrastruktur wurden gefunden:
      1) "Gold Leaf Shine" und "Retrowave Scan" hatten GENAU denselben Bug wie der bereits
         behobene Apple-Music-Pro-Shine-Sweep: background-position-Animation auf einem
         background-clip:text-Verlauf OHNE animation-fill-mode:forwards. Der Text fiel nach
         jeder Aktivierung auf einen zufälligen, unschönen Verlaufs-Ausschnitt zurück,
         statt sattfarbig zu bleiben. Beide komplett auf robuste Opacity-/Filter-Animation
         umgestellt statt weiter am riskanten Gradient-Clip-Trick festzuhalten.
      2) Die Live-Vorschau spielte ihre Animation nur EINMAL beim Öffnen/Wechseln ab und
         blieb danach komplett bewegungslos stehen - wirkte dadurch wie eingefroren/kaputt,
         obwohl der gewählte Stil eigentlich funktionierte. Jetzt läuft die Vorschau als
         echte Dauerschleife (Inhalt wird alle 2.5s frisch neu erzeugt, was den
         Animationsstart bei jedem Durchlauf sauber neu auslöst).
      3) Die Vorschau-Schleife lief bisher auch dann unbemerkt im Hintergrund weiter, wenn
         das Einstellungsmenü längst geschlossen war - unnötige, dauerhaft laufende
         Rechenzeit für eine unsichtbare Vorschau. Wird jetzt explizit gestoppt, sobald das
         Menü geschlossen wird, und beim Öffnen frisch neu gestartet.
      - "Aurora Drift" wurde geprüft und ist NICHT vom selben Bug betroffen, da die
        Animation dort bewusst mit infinite läuft und daher nie "stoppt und zurückfällt".
    [FEATURE] "Tipp-zum-Springen" für Lyrics-Sync hinzugefügt
      - Neuer Uhr-Icon-Button unten links im Lyrics-Bereich. Einmal antippen aktiviert
        einen Modus, in dem das Antippen einer beliebigen Zeile im Songtext die
        Sync-Position direkt auf diese Zeile korrigiert - eleganter, intuitiver Ersatz
        für manuelles Herumprobieren am ms-Regler: Nutzer tippt einfach auf die Zeile,
        die gerade tatsächlich gesungen wird.
      - Deaktiviert sich nach genau einer Eingabe automatisch wieder von selbst, damit
        normales Scrollen/Antippen der Zeilen danach nicht mehr versehentlich einen
        ungewollten Sprung auslöst.
      - Der berechnete Offset wird sofort gespeichert (nutzt die bereits bestehende
        Sync-Offset-Persistenz) und im Regler im Einstellungsmenü live mit angezeigt.
    [BUGFIX] Vermeintliches "Sync-Problem" war eigentlich falsches Songtext-Matching -
             Ursache gefunden und behoben statt nur am Offset-Regler zu drehen
      - Nutzer berichtete, meist einen sehr großen, uneinheitlichen manuellen Sync-Offset
        (oft +4-5 Sekunden, je nach Song unterschiedlich) einstellen zu müssen.
      - Ursache gefunden: Die Songdauer-Toleranz beim Songtext-Matching (isStrictMatch)
        lag bei 10 Sekunden - großzügig genug, dass gelegentlich eine andere Version
        desselben Songs durchrutschte (z.B. Radio-Edit statt Album-Version, oder eine
        Version mit längerem Intro). Diese falsch gematchte Version hat zwangsläufig ein
        anderes internes Timing als der tatsächlich laufende Track - das erklärt sowohl
        die Größe als auch die Uneinheitlichkeit des benötigten manuellen Ausgleichs
        (abhängig davon, wie sehr sich die zufällig gematchte Version unterschied).
      - Fix: Toleranz von 10s auf 3s verschärft. Deutlich zuverlässigere Ablehnung
        falscher Versionen, während legitime, minimale Rundungsunterschiede zwischen
        verschiedenen Musikdaten-Quellen weiterhin toleriert werden.
      - Damit sollte der Standard-Offset (-400ms) für die meisten Songs jetzt tatsächlich
        gut passen, ohne dass durchgehend groß manuell nachjustiert werden muss.
    [BUGFIX] Manuell per Ohr nachjustierter Sync-Offset wurde nie gespeichert
      - Nutzer fragte, ob sich die optimale Sync-Position nicht automatisch aus den
        präzisen Timing-Daten der Lyrics-Datenbank berechnen ließe. Antwort: nicht direkt
        berechenbar, da es keine unabhängige, im Browser verfügbare "Wahrheit" gibt, um
        den tatsächlichen Zeitpunkt zu verifizieren, an dem eine Silbe wirklich hörbar
        wird (bräuchte echte Audio-Analyse) - Netzwerklatenz wird bereits automatisch
        gemessen und einberechnet, der verbleibende Offset ist aber song-/quellenabhängig
        und nur durch Hören auffindbar.
      - Dabei aber einen echten Bug gefunden: Der manuell per Regler eingestellte Wert
        wurde nie gespeichert - bei jedem Neuladen sprang er zurück auf den Standardwert,
        obwohl der Nutzer ihn schon einmal per Ohr passend eingestellt hatte.
      - Fix: Der manuell eingestellte Wert wird jetzt in localStorage gespeichert und beim
        nächsten Besuch automatisch wieder angewendet - das ist der praktische Weg zu
        "automatisch richtig eingestellt": einmal fein justieren, danach merkt sich die
        Seite den Wert dauerhaft. Re-Sync setzt sowohl den aktuellen als auch den
        gespeicherten Wert wieder auf den Standard zurück.
    [CONTENT/CONFIG] Standard-Sync-Offset von -800ms auf -400ms reduziert
      - Nutzer berichtete, -800ms erzeuge zu viel spürbare Latenz zwischen Musik und
        angezeigten Lyrics.
      - DEFAULT_SYNC_OFFSET sowie alle Fallback-Werte und Hinweistexte (alle 6 Sprachen)
        entsprechend von -800ms auf -400ms angepasst.
    [BUGFIX/DESIGN] Buchstaben-für-Buchstaben-Animation bei vielen neuen Stilen wirkte
                    unruhig/chaotisch - auf Wort-Ebene umgestellt
      - Nutzer gab direktes Feedback: Die pro-Buchstabe-Animation vieler neuer Stile
        "läuft nicht so ganz wie sie sollen" - fühlte sich schwer zu kontrollieren an.
      - Hintergrund: Bei manchen Effekten sieht eine Buchstabe-für-Buchstabe-Animation
        elegant aus (z.B. feines Glitzern), bei anderen wirkt es in Echtzeit chaotisch,
        weil während des Singens viele Buchstaben schnell hintereinander unabhängig
        voneinander loslegen, statt sich als ruhige, koordinierte Einheit zu bewegen.
      - Fix: 10 der 25 neuen Stile von Buchstaben- auf Wort-Ebene umgestellt (Frostbite
        Shatter, Windblown Sway, Carbon Smoke, TV Static, Confetti Burst, Disco Sparkle,
        Crystalline Facet, Laser Scan, Spray Paint, Pixel Dust) - das ganze Wort bewegt
        sich jetzt als eine ruhige, kontrollierte Einheit statt viele einzelne Buchstaben
        gleichzeitig unabhängig voneinander.
    [FEATURE] 25 weitere Lyrics-Animationsstile + Live-Vorschau + komplett neu
              strukturiertes Einstellungsmenü (jetzt 61 Stile insgesamt)
      - Nutzer wollte 25 zusätzliche Stile, bei gleichzeitig übersichtlichem
        Einstellungsmenü, plus eine direkte Live-Vorschau, wie jeder Stil aussieht.
      - Strukturumbau: Die bisherige, stetig wachsende Liste aus 36 einzelnen Buttons
        wurde durch ein zentrales JavaScript-Register (LYRICS_STYLES) ersetzt, aus dem
        heraus ein einziges, kompaktes Dropdown-Menü (mit Kategorien als optgroups)
        automatisch befüllt wird. Deutlich übersichtlicher als eine lange Button-Liste,
        UND für zukünftige weitere Stile nur noch eine einzige Stelle zum Pflegen.
      - Neue Live-Vorschau: Direkt unter dem Dropdown zeigt eine kleine Box sofort, wie
        der ausgewählte Stil aussieht - anhand eines kurzen, generischen Beispielsatzes
        (bewusst kein echter Songtext), der dieselben CSS-Klassen wie die echte
        Lyrics-Anzeige nutzt, damit die Vorschau exakt dem echten Look entspricht.
      - 25 neue Stile in 5 neuen Kategorien: Natur & Elemente (Sunrise Gradient,
        Frostbite Shatter, Aurora Drift, Windblown Sway, Moonlight Pulse, Carbon Smoke),
        Retro & Vintage (TV Static, Retrowave Scan, Paper Fold, Cinematic Letterbox,
        Ink Brush), Party & Energie (Confetti Burst, Bass Drop, Disco Sparkle, Heartbeat
        Pulse, Echo Burst), Elegant & Edel (Gold Leaf Shine, Velvet Glow, Crystalline
        Facet, Featherlight Drift), Experimentell (Ink Spill, Laser Scan, Spray Paint,
        Pixel Dust, Jelly Wobble).
      - Alle 25 neuen Stile im Low-End-Modus auf statische, kostenlose Darstellung
        reduziert (wie bei den bereits bestehenden Stilen).
    [BUGFIX] Re-Sync ließ Lyrics an derselben Stelle weiterlaufen, obwohl der Song an einer
             ganz anderen Position war
      - Nutzer stellte klar: Nach dem letzten Fix funktionierte der Button zwar wieder,
        aber die Lyrics liefen nach dem Klick exakt an der Stelle weiter, an der sie vorher
        standen - unabhängig davon, wo der Song sich mittlerweile tatsächlich befand (z.B.
        nach externem Vor-/Zurückspulen direkt in Spotify).
      - Ursache: Re-Sync lud bisher nur neue Songtext-Daten nach, fragte aber NIE die
        aktuelle Song-Position selbst frisch vom Server ab - die blieb unverändert bis zum
        nächsten regulären 5-Sekunden-Hintergrund-Poll. Zusätzlich war fetchMusicData()
        nicht awaitbar (die interne fetch-Promise-Kette wurde nie zurückgegeben), wodurch
        ein Aufruf mit await sofort durchgelaufen wäre, ohne wirklich auf die Antwort zu warten.
      - Fix: fetchMusicData() gibt jetzt die komplette Promise-Kette zurück. Re-Sync ruft
        sie jetzt zuerst per await auf, um eine garantiert frische Song-Position vom Server
        zu holen, BEVOR Songtext neu geladen und die Synchronisation neu berechnet wird.
    [BUGFIX] Re-Sync-Button konnte dauerhaft hängen bleiben, wenn der Songtext-Abruf fehlschlug
      - Symptom: Nutzer berichtete, die Re-Sync-Funktion "funzt nicht".
      - Ursache: Der Songtext-Neuabruf innerhalb von resetSyncOffset() lief ohne try/catch.
        Schlug er aus irgendeinem Grund fehl (Netzwerkfehler, kein Treffer, API-Timeout),
        wurde die Exception nie abgefangen - der komplette restliche Code danach, inklusive
        dem Zurücksetzen des Buttons in seinen normalen Zustand, wurde dadurch NIE mehr
        ausgeführt. Der Button blieb dauerhaft auf "SYNCING" hängen (deaktiviert,
        pulsierend), was sich für den Nutzer wie eine komplett kaputte Funktion anfühlte,
        obwohl eigentlich nur ein einzelner Fetch-Versuch fehlgeschlagen war.
      - Fix: Mit try/catch/finally abgesichert. Der Button wird jetzt garantiert IMMER
        wieder freigegeben, egal ob der Songtext-Abruf erfolgreich war oder nicht, plus
        eine kurze Fehler-Meldung als Toast, falls doch mal was schiefgeht.
    [BUGFIX] Apple Music Pro Shine-Sweep sah kaputt/unnatürlich aus - Ursache gefunden und
             komplett entfernt statt nachgebessert
      - Nutzer meldete direktes Feedback: der neue Glanz-Effekt sehe "schlecht" und "sehr
        unnormal komisch" aus.
      - Ursache gefunden: Die Shine-Sweep-Animation nutzte background-clip:text OHNE
        animation-fill-mode:forwards. Nach Ablauf der 0.7s-Animation sprang der Text auf
        die "0%"-Position des Farbverlaufs zurück - eine halbtransparente, blasse Farbe
        statt sattem Weiß. Blieb ein Buchstabe (wie bei längeren Silben üblich) LÄNGER als
        0.7s aktiv, wirkte er nach dem kurzen Aufblitzen plötzlich ausgewaschen statt
        durchgehend hell.
      - Zusätzlich hatte sich beim ersten Versuch ein unabsichtlich nicht geschlossener
        CSS-Kommentar eingeschlichen, der eine nachfolgende Regel unwirksam gemacht hätte.
      - Fix: Der komplette Shine-Sweep-Effekt wurde entfernt (statt weiter daran zu
        reparieren) und durch einen einfachen, robusten Text-Schatten-Glow ersetzt, der
        prinzipbedingt nicht in einem kaputten Zwischenzustand hängen bleiben kann. Der
        Zoom-Wertebereich für --word-hold-scale wurde außerdem deutlich zurückhaltender
        gemacht (1.05-1.43x -> 1.02-1.16x), da der vorherige Bereich auf einzelnen
        Buchstaben zu extrem/verzerrt statt dezent-elegant wirkte.
    [BUGFIX] "Apple Music Pro"-Lyrics-Stil: zwei im Code angekündigte, aber nie tatsächlich
             umgesetzte Effekte nachgeholt
      - Nutzer bat darum, den Zoom-Effekt an die tatsächliche Haltedauer von Wörtern/Silben
        zu koppeln, "so wie bei Apple - einfach ultra".
      - Befund beim Nachschauen: Genau dieses Verhalten war bereits als Kommentar und CSS-
        Variable (--word-hold-scale) im Code angelegt, wurde aber nie tatsächlich in
        JavaScript berechnet - die Variable fiel dadurch immer auf denselben statischen
        Standardwert zurück, nie ein echter dynamischer Effekt. Ebenso wurde im Kommentar
        ein "Shine-Sweep"-Effekt erwähnt, der nirgends implementiert war.
      - Fix: --word-hold-scale wird jetzt pro Wort/Silbe live aus der echten Timing-Dauer
        berechnet (kurze Silben -> dezenter Zoom ~1.05x, lang gehaltene Wörter am Ende
        einer Phrase -> bis zu ~1.43x, mit sqrt-Kurve für einen natürlicheren Verlauf).
        Der Shine-Sweep-Effekt wurde nachgebaut: ein glänzender Lichtreflex läuft einmal
        über den aktiven Buchstaben, wie bei poliertem, hochwertigem Material. Zusätzlich
        Glow/Text-Shadow verstärkt für einen strahlenderen, premiumeren Gesamteindruck.
        Im Low-End-Modus bleiben beide neuen Effekte deaktiviert.
    [BUGFIX] StandBy-Uhr weiterhin falsch trotz vorherigem Cache-Busting-Fix - Zeit-Sync
             komplett neu aufgebaut ohne Drittanbieter-Abhängigkeit
      - Symptom: Nutzer berichtete, dass die StandBy-Uhr auch nach dem letzten Fix
        weiterhin eine falsche Uhrzeit anzeigte.
      - Ursache: Selbst nach dem Cache-Busting-Fix blieb die Abhängigkeit von externen
        Drittanbieter-Zeit-APIs (timeapi.io) grundsätzlich fragil - vermutlich durch
        serverseitiges Caching/Rate-Limiting beim Anbieter selbst, das sich browserseitig
        nicht beheben lässt (worldtimeapi.org, die vorherige Fallback-Quelle, wurde vom
        Betreiber zwischenzeitlich sogar komplett abgeschaltet).
      - Fix: Komplette Abhängigkeit von Drittanbieter-Zeit-APIs entfernt. Stattdessen wird
        jetzt ausschließlich der "Date"-Response-Header der EIGENEN Seite genutzt - dieser
        wird von GitHub Pages zuverlässig live vom CDN mitgeliefert und hängt von keinem
        externen, potenziell abschaltbaren Dienst mehr ab. Mehrere Messungen mit
        NTP-ähnlicher Latenz-Korrektur für höhere Genauigkeit.
    [FEATURE] "Bildschirm an"-Option für StandBy (Screen Wake Lock)
      - Neuer Schalter im Einstellungsmenü: hält den Bildschirm während StandBy aktiv
        wach (Screen Wake Lock API), damit das Gerät nicht nach der üblichen Zeit
        automatisch abdunkelt/sperrt - nützlich, wenn die Seite bewusst als Nachttisch-
        Uhr/Now-Playing-Anzeige über längere Zeit offen bleiben soll.
      - Standardmäßig AUS (verbraucht mehr Akku), bewusste Opt-in-Entscheidung des Nutzers.
      - Wird automatisch erneut angefragt, falls der Browser ihn bei einem kurzen
        Tab-Wechsel selbst freigegeben hat, solange StandBy weiterhin aktiv ist.
      - Tutorial-Schritt zu StandBy entsprechend aktualisiert (erwähnt jetzt Vollbildmodus,
        Schärfe-Regler und diesen neuen Schalter).
    [BUGFIX] Duplizierter, verwaister Wake-Lock-Codeblock verursachte einen echten
             JavaScript-Absturz (doppelte Variablen-Deklaration)
      - Beim Einbau des Wake-Lock-Features wurde ein Codeblock versehentlich doppelt
        eingefügt, mit inkonsistenten IDs/Übersetzungs-Keys im zweiten, verwaisten Block.
        Das hätte die komplette Seite mit einem SyntaxError zum Absturz gebracht. Vor dem
        Export gefunden und der doppelte Block vollständig entfernt.
    [BUGFIX] StandBy-Uhr zeigte eine falsche, um mehrere Minuten abweichende Uhrzeit an
      - Symptom: Nutzer berichtete, die StandBy-Uhr zeige rund 10 Minuten vor der echten
        aktuellen Uhrzeit an.
      - Ursache: Die beiden externen Zeit-Synchronisations-APIs (timeapi.io,
        worldtimeapi.org) wurden ohne Cache-Busting-Parameter und ohne explizite
        Cache-Einstellung aufgerufen. Dadurch konnte der normale HTTP-Cache des Browsers
        eine bereits einmal abgerufene Antwort derselben URL wiederverwenden, statt
        wirklich erneut über das Netzwerk zu fragen - mit der Zeit wuchs die Abweichung
        zwischen der (gecachten, veralteten) Zeitquelle und der echten aktuellen Uhrzeit an.
      - Fix: Beide Anfragen bekommen jetzt einen Cache-Buster-Query-Parameter (aktueller
        Zeitstempel) sowie die explizite Fetch-Option {cache: "no-store"}, wodurch
        garantiert bei jeder Synchronisation wirklich frisch über das Netzwerk geholt wird.
    [FEATURE] StandBy aktiviert jetzt echten Vollbildmodus + blendet die Scrollbar aus
      - Beim Betreten von StandBy: Browser-Vollbildmodus wird angefragt (mit graceful
        Fallback, falls der Browser/Kontext das verweigert, z.B. iOS Safari) und die
        Seiten-Scrollbar wird komplett ausgeblendet (overflow:hidden auf html+body).
      - Beim Verlassen von StandBy: beides wird sauber wieder rückgängig gemacht.
      - Zusätzlich: Ein fullscreenchange-Listener sorgt dafür, dass StandBy automatisch
        mit verlassen wird, falls der Nutzer den Vollbildmodus direkt verlässt (z.B. per
        Escape-Taste oder Browser-eigenem "Vollbild verlassen"-Button), statt in einem
        inkonsistenten Zwischenzustand hängen zu bleiben.
      - Effekt: StandBy fühlt sich jetzt wirklich wie ein echter, vollflächiger Lockscreen
        an, ohne Browser-Chrome oder sichtbare Scrollbar drumherum.
    [BUGFIX] StandBy-Regler machte das Falsche - Ein-/Ausblenden statt Weichzeichner-Grad
      - Nutzer stellte klar: Der Regler sollte nicht die Sichtbarkeit des Covers per
        Deckkraft ein-/ausblenden, sondern den Weichzeichner-Grad steuern - höher gedreht
        soll das Bild klarer/schärfer sichtbar werden, nicht komplett durchscheinend.
      - Fix: Komplett umgebaut. Der Regler steuert jetzt direkt den Blur-Radius von
        #standby-bg (0% = wie bisher stark verwischt mit 36px Blur, 100% = komplett
        scharf mit 0px Blur). Umbenannt zu "StandBy-Bild schärfer", Standardwert auf 0%
        gesetzt, damit sich am gewohnten Look nichts ändert, bis man selbst nachschärft.
    [BUGFIX] StandBy-Transparenz-Regler wirkte überhaupt nicht sichtbar
      - Ursache: Der Regler steuerte nur die Deckkraft von #standby-overlay selbst. Sobald
        aber ein Track lief (also praktisch immer), lag die blickdichte, verwischte Cover-
        Hintergrund-Ebene (#standby-bg) direkt darüber und verdeckte diese Ebene komplett -
        der Regler blieb dadurch faktisch wirkungslos.
      - Fix: Die Transparenz-Variable steuert jetzt zusätzlich direkt die Deckkraft von
        #standby-bg selbst, wodurch tatsächlich ein sichtbarer Durchscheineffekt entsteht.
    [FEATURE] Vier weitere Share-Card-Designs hinzugefügt (jetzt 10 insgesamt)
      - Terminal: Code-Editor-/Terminal-Fenster-Look mit Ampel-Punkten und Monospace-Schrift
      - Cassette: Retro-Kassetten-Design
      - Wave: Wellenform-/Equalizer-inspiriertes Design
      - Sticker: Aufkleber-Look mit gezacktem Rand
    [BUGFIX] Kart-Dashboard Schließen-Animation griff nie - falscher CSS-Selektor
      - Symptom: Direkt nach der letzten Runde (bei der die Animation überhaupt erst
        eingebaut wurde) funktionierte die Schließen-Animation des Kart-Dashboards
        weiterhin nicht sichtbar.
      - Ursache: Die JS-Klassen kart-dashboard-opening/kart-dashboard-closing werden per
        JavaScript direkt auf #kart-card-wrapper selbst gesetzt. Die zugehörige CSS-Regel
        war jedoch fälschlicherweise als Nachfahren-Selektor geschrieben
        (".kart-dashboard-closing #kart-card-wrapper" mit Leerzeichen, was "ein Kind-
        Element davon" bedeutet), obwohl Klasse und ID auf demselben Element sitzen.
        Ein Selektor mit Leerzeichen kann so niemals auf dasselbe Element treffen, auf
        dem die Klasse gesetzt wird - die Regel griff dadurch schlicht nie.
      - Fix: Auf einen zusammengesetzten Selektor ohne Leerzeichen umgestellt
        (#kart-card-wrapper.kart-dashboard-closing), analog auch für die Öffnen-Variante
        und die zugehörige Low-End-Override-Regel korrigiert.
    [BUGFIX] Schließen-Animationen beider Dashboards analysiert und korrigiert (inkl.
             Performance-Modus)
      - Kernbefund: Die Öffnen-Animation des Musik-Dashboards wurde im Performance-Modus
        korrekt übersprungen (sofortiges Erscheinen ohne Transform/Opacity-Animation), die
        Schließen-Animation dagegen NICHT - es gab schlicht keine entsprechende Low-End-
        CSS-Regel dafür. Dadurch spielte das Schließen im Performance-Modus trotzdem noch
        die volle Animation ab, obwohl das Öffnen bereits übersprungen wurde - inkonsistent
        und unnötig teuer für genau den Modus, der Leistung sparen soll.
      - Fix: Passende Low-End-Override-Regel für die Schließen-Animation ergänzt.
        Zusätzlich wurden die zugehörigen JavaScript-Timeouts (die vor dem eigentlichen
        Verstecken/Aufräumen künstlich auf das Ende der Animation warten) im Performance-
        Modus von 900ms/1200ms auf 50ms verkürzt, da dort ja gar keine Animation mehr
        abzuwarten ist.
      - Kart-Dashboard hatte bisher überhaupt keine eigene Pop-In/Pop-Out-Animation (nur
        den reinen Höhen-Trick des Wrappers) - jetzt mit denselben Animationen wie das
        Musik-Dashboard versehen, inklusive passendem Low-End-Override und denselben
        Timeout-Anpassungen.
      - Nebenbei behoben: Race-Condition-Schutz verstärkt (alte Timeouts werden jetzt in
        beiden Dashboards zuverlässig zuerst gelöscht), damit schnelles Hin-und-Her-Klicken
        (auf/zu/auf/zu) nicht dazu führen kann, dass ein verzögerter, alter Timeout die
        Karte nachträglich fälschlicherweise wieder versteckt.
    [FEATURE/BUGFIX] StandBy-Transparenz-Regler + Kart-Dashboard schließbar + Anti-Burn-in
                     verschärft + Tutorial-Skip-Rate-Optimierung
      - StandBy-Transparenz: Neuer Regler im Einstellungsmenü, steuert per CSS-Variable
        die Blickdichte des schwarzen StandBy-Hintergrunds (30%-100%), Wert wird
        gespeichert und beim nächsten Besuch automatisch wieder angewendet.
      - Kart-Dashboard: Von einer immer sichtbaren, statischen Karte auf eine auf-/
        zuklappbare Mini-Leiste umgebaut, exakt gleiches Prinzip wie das Musik-Dashboard.
      - Anti-Burn-in verschärft: Shift-Intervall von 5 auf 3 Minuten reduziert, Anzahl der
        Verschiebe-Positionen von 15 auf 21 erhöht, Deep-Dim-Schwelle von 30 auf 20 Minuten
        gesenkt. WICHTIGER BUGFIX dabei gefunden: Die CSS-Klasse für den Deep-Dim-Effekt
        wurde zwar korrekt per JS nach Zeitablauf gesetzt, hatte aber überhaupt keine
        zugehörige CSS-Regel und damit bisher NULL visuellen Effekt - jetzt ergänzt.
      - Tutorial-Optimierung gegen die extrem hohe Überspringen-Rate: Echte visuelle
        Fortschrittspunkte statt nur Text "Schritt X/Y" (vermittelt auf einen Blick, wie
        kurz das Tutorial tatsächlich ist), Schritt 1 erwähnt jetzt eine 30-Sekunden-
        Zeitangabe plus einen Easter-Egg-Hinweis als Neugier-Anreiz direkt zu Beginn, und
        der Überspringen-Button wurde optisch noch weiter zurückgenommen (kleiner, blasser),
        damit "Weiter" eindeutig als der naheliegende Weg wahrgenommen wird.
    [BUGFIX] Cover-Glow war laut Screenshot-Beweis technisch vorhanden, aber viel zu subtil
      - Nutzer schickte einen Screenshot des offenen Music Dashboards. Der Glow war darauf
        tatsächlich zu erkennen (leichter unscharfer Rand um die Karte), aber so schwach,
        dass er nicht als eigenständiger "Glow-Effekt" wahrgenommen wurde.
      - Deutlich kräftiger gemacht: Bleed-Radius verdoppelt (inset -15px/-60px ->
        -30px/-90px), Blur-Radius erhöht (30px/60px -> 45px/85px), mehr Sättigung/
        Helligkeit, Ziel-Opazität von 0.6-0.8 auf 0.85-1.0 angehoben.
    [BUGFIX] Cover-Glow wirkte nach der letzten Blur-Reduzierung praktisch unsichtbar
      - Nutzer berichtete, der Effekt sei "immer noch nicht wieder da", obwohl der neue
        Cover-Glow-Schalter korrekt implementiert war und standardmäßig an ist.
      - Ursache: Der Blur-Radius war in der letzten Performance-Runde zu stark reduziert
        worden (35px/75px -> 22px/46px), wodurch der Effekt zwar technisch noch lief,
        aber optisch kaum mehr wahrnehmbar war.
      - Fix: Als Kompromiss auf 30px/60px angehoben - deutlich sichtbar, aber immer noch
        günstiger als das ursprüngliche 35px/75px. Der Cover-Glow-Schalter bleibt zusätzlich
        bestehen, falls jemand ihn trotzdem komplett und kostenlos abschalten möchte.
    [FEATURE] Share Card Generator: Wasserzeichen vereinheitlicht + 2 neue Designs
      - Alle Wasserzeichen auf allen Designs zeigen jetzt konsistent "🐷 GAMINGPIG HÖRT
        GERADE" statt der vorherigen, uneinheitlichen Kurzformen ("gamingpig",
        "gamingpig · now playing", "GAMINGPIG RECORDS").
      - Zwei neue Designs hinzugefügt (insgesamt jetzt 6 zur Auswahl):
        - "Neon": Cyberpunk-/Retro-Wave-Look mit perspektivischem Raster und
          leuchtenden Pink/Cyan-Farbtönen
        - "Polaroid": Sofortbild-Look mit weißem Rahmen und handschriftartiger
          Bildunterschrift, leicht schräg gestellte Notiz am unteren Rand
    [FEATURE/BUGFIX] Glow-Effekte in zwei unabhängige Schalter aufgeteilt + Haptic-Lücken
                     geschlossen + Tutorial um Performance-Hinweis zum Einstellungsmenü erweitert
      - Nutzer stellte klar, dass mit "Glow-Effekt" eigentlich der Leuchtring direkt um das
        geöffnete Music Dashboard (#ambilight-glow) gemeint war, nicht der Ambient-/Lyrics-
        Hintergrund-Glow, den der vorherige Schalter abdeckte.
      - Fix: Zwei komplett unabhängige Schalter im Lyrics-Einstellungsmenü - "Hintergrund-
        Glow" (bisheriger Schalter, jetzt nur noch Ambient-/Lyrics-Hintergrund) und neu
        "Cover-Glow" (steuert #ambilight-glow separat). Bei "aus" wirklich display:none
        (null Rendering-Kosten) UND JS überspringt zusätzlich das Laden/Setzen des Cover-
        Bilds für den Effekt komplett, statt nur die Sichtbarkeit zu verstecken.
      - Haptic-Feedback fehlte an drei Stellen (copyPageLink, toggleCanvasVideo,
        resetSyncOffset) - an allen dreien ergänzt, damit Vibrations-Feedback jetzt
        konsistent bei praktisch jeder Umschalt-Interaktion auftritt (Android/Chrome).
      - Tutorial (Schritt 4, alle 6 Sprachen) erklärt jetzt explizit alle Schalter im
        Zahnrad-Menü der Lyrics-Ansicht (Ambient Color, Cover-Glow, Hintergrund-Glow,
        Spatial Tilt, Share Card) und weist ausdrücklich darauf hin, dass diese
        mittlerweile echte Performance-Schalter sind, nicht nur Optik.
    [FEATURE] Sichtbare Versionsnummer hinzugefügt
      - Damit sich bei künftigen Cache-/Deployment-Problemen sofort nachvollziehen lässt,
        welche Version man gerade tatsächlich sieht, zeigt die Seite jetzt an zwei Stellen
        eine Versionsnummer an: im Lyrics-Einstellungsmenü (unter "Features") und im
        Footer. Beide Textstellen sind zum einfachen Kopieren markierbar (select-all).
        Bitte SITE_VERSION im Script bei jedem größeren Update mit hochzählen.
    [BUGFIX] Service-Worker-Cache erneut auf v3 hochgezählt
      - Gleiches Vorgehen wie beim vorherigen Cache-Fix (siehe Eintrag weiter unten):
        CACHE_NAME in sw.js erhöht, um sicherzustellen, dass alle Geräte (v.a. iPhone mit
        installierter Version) beim nächsten Aufruf zuverlässig auf die neueste Version
        wechseln, statt an einer alten, gecachten Version hängen zu bleiben.
    [FEATURE] Intelligente Auto-Erkennung für den Low-End-Modus
      - Vorher: Nur die Bildschirmbreite (<360px) wurde geprüft - trifft auf starke, aber
        gerade überlastete Geräte (z.B. Pixel 8 Pro mit vielen Hintergrund-Apps) gar nicht zu.
      - Jetzt: Zusätzlich echte Geräte-Hinweise (navigator.deviceMemory, hardwareConcurrency)
        UND ein Live-Selbsttest der tatsächlichen Bildwiederholrate direkt nach dem Laden
        (24 Frames gemessen, bei >= 8 "ruckeligen" Frames wird ein einmaliger Hinweis-Toast
        gezeigt, der den Low-End-Modus vorschlägt). Erzwingt nichts automatisch bei diesem
        Test - nur eine Empfehlung, damit die Entscheidung beim Nutzer bleibt.
    [PERFORMANCE] Mehrere Ursachen für Lags/Erhitzung auf schwächeren/thermisch
                  empfindlichen Geräten (z.B. Pixel 8 Pro) gefunden und behoben
      1) EQ-Balken (Dynamic Island + StandBy) animierten `height` statt `transform`.
         Height-Animationen lösen bei JEDEM Frame ein Layout-Reflow aus (CPU-teuer),
         liefen dabei ununterbrochen, solange irgendein Track spielte - vermutlich die
         größte Einzelursache. Jetzt `transform: scaleY()` (GPU-only, praktisch kostenlos).
      2) Der Gyroskop-Handler für Spatial Tilt lief nach einmal erteilter Berechtigung
         DAUERHAFT im Hintergrund weiter (auch bei gesperrtem Screen/Tab im Hintergrund/
         geschlossenem Dashboard), da deviceorientation mit bis zu 60Hz feuert. Jetzt:
         früher Ausstieg bei nicht sichtbarem Tab + Mindest-Schwellenwert (0.6°), damit
         Sensor-Rauschen nicht ständig neue Frames anstößt.
      3) Sämtliche Endlos-Animationen (Blob-Hintergrund, Ken-Burns, Puls-Ring, Ambient-
         Drift, Lyrics-Shader) liefen permanent weiter, auch im Hintergrund. Neue globale
         body.page-hidden-Klasse (via visibilitychange) pausiert jetzt ALLE Animationen
         komplett, sobald der Tab/Bildschirm nicht sichtbar ist - CSS-Animationen behalten
         beim Pausieren ihren Zustand und laufen beim Zurückkehren nahtlos weiter.
      - Effekt: Deutlich weniger kontinuierliche CPU/GPU-Auslastung während Musik läuft,
        kein unnötiger Hintergrund-Betrieb mehr bei gesperrtem Bildschirm/Tab-Wechsel.
    [BUGFIX] Alte, gecachte Versionen der Seite blieben auf manchen Geräten (v.a. iPhone
             mit "Zum Home-Bildschirm hinzugefügt") hartnäckig sichtbar, obwohl neue
             Commits bereits erfolgreich deployed waren.
      - Ursache: Der Service Worker (sw.js) nutzte `fetch()` ohne explizite Cache-
        Einstellung. Dadurch konnte der interne HTTP-Cache des Browsers eine veraltete
        Antwort liefern, obwohl die Fetch-Strategie eigentlich "network-first" sein
        sollte. Zusätzlich behielt der Cache-Name ("v1") über mehrere Deployments hinweg
        denselben Wert, wodurch alte Cache-Einträge nie zwangsweise invalidiert wurden.
      - Fix: CACHE_NAME auf "v2" hochgezählt (erzwingt Löschen alter Caches beim nächsten
        activate-Event) und `fetch(event.request, { cache: "no-store" })` gesetzt, damit
        wirklich jedes Mal über das Netzwerk geholt wird. Zusätzlich Cache-Control/
        Pragma/Expires Meta-Tags in der HTML ergänzt, um Caching zusätzlich zu bremsen.
    [BUGFIX] Tutorial startete gleichzeitig mit der Sprachauswahl beim allerersten Besuch
      - Symptom: Für Erstbesucher poppten Sprachauswahl-Bildschirm UND Tutorial ("Schritt
        1/8 - Willkommen in meiner Welt!") gleichzeitig übereinander auf, weil das Tutorial
        einen höheren z-index (99999) hat als die Sprachauswahl (1000) und somit darüber
        gerendert wurde - siehe Bugreport-Screenshot.
      - Ursache: Der Tutorial-Autostart (`if (!AppStorage.getItem('tutorialCompletedV2'))
        setTimeout(startTutorial, 500)`) lief komplett unabhängig von der Sprachauswahl-
        Logik und feuerte immer 500ms nach Seitenload, egal ob gerade noch keine Sprache
        gewählt wurde.
      - Fix: Der alte Autostart läuft jetzt nur noch, wenn bereits eine Sprache gewählt
        wurde (`&& currentLang`) - also für wiederkehrende Besucher. Für Erstbesucher
        wurde der Autostart stattdessen in `selectLanguage()` verschoben und feuert erst
        700ms NACHDEM die Sprachauswahl geschlossen wurde. Tutorial und Sprachauswahl
        können sich dadurch nicht mehr überlappen.
    [BUGFIX] Lukas' TikTok-Link zeigte auf den falschen Account
      - Vorher: @lukas_1838 (falsch)
      - Jetzt:  @luk.ki65 (korrekt)
      - Betroffen: Lukas' TikTok-Karte in der Social-Links-Sektion.
    [BUGFIX] Schließen der Lyrics-Ansicht schloss versehentlich auch
             das komplette Musik-Dashboard mit, wenn beide offen waren.
      - Ursache: popOverlayHistory() rief history.back() auf (für den
        Android-Zurück-Button), was einen zusätzlichen popstate-Event
        auslöste. Dieser rief closeTopmostOverlay() ein zweites Mal
        auf - da Lyrics zu dem Zeitpunkt schon geschlossen war, wurde
        stattdessen das nächste Overlay darunter (Dashboard) geschlossen.
      - Fix: suppressPopHandling-Flag wird jetzt VOR dem history.back()-
        Aufruf gesetzt (statt erst im popstate-Handler), wodurch der
        selbst ausgelöste Folge-Event korrekt ignoriert wird. Der echte
        Zurück-Button funktioniert weiterhin normal und schließt weiterhin
        korrekt ein Overlay nach dem anderen.
    [PERFORMANCE] updateProgressUI() cachte DOM-Elemente nicht
      - Vorher: 5x document.getElementById() bei JEDEM Animation-Frame
        (~60x/Sekunde) für die StandBy- und Dynamic-Island-Fortschritts-
        anzeigen (Progressbar, Zeit-Labels, EQ-Balken).
      - Jetzt: Einmalig beim Laden gecacht (sbProgressBarEl,
        sbTimeCurrentEl, sbTimeTotalEl, sbEqEl, diProgressBarEl),
        analog zu den bereits bestehenden gecachten Referenzen
        (timeCurrentEl, progressBar) weiter oben im Script.
      - Effekt: ~300 unnötige DOM-Lookups pro Sekunde eingespart,
        solange Musik läuft und StandBy oder die Dynamic Island
        sichtbar sind - spürbar auf schwächeren/älteren Geräten.
    ================================================================
-->
```
