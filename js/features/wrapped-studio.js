(function () {
    const ARTISTS = [
        { id: 'artist_vdsis', rank: '#1', ord: '1ST TOP ARTIST', label: '👑 #1 Artist · VDSIS (Karte)', name: 'VDSIS', fan: '0.001%', global: '4', listeners: '171.727', outperformed: '171.723', first: 'Jan 1', tracksPlayed: '31', days: '312', power: '940', minutes: '38.821 Min', topSong: 'Der Junge mit dem A', cover: 'https://i.scdn.co/image/ab6761610000e5eb0dc3f28c9e6bae3c47ae34fd', topCover: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/db/13/ca/db13ca2c-6b66-5555-c7f1-11a504b908ca/cover_4099885183843.jpg/600x600bb.jpg' },
        { id: 'artist_luca', rank: '#2', ord: '2ND TOP ARTIST', label: '🔥 #2 Artist · Luca Casella (Karte)', name: 'Luca Casella', fan: '0.05%', global: '5', listeners: '1.865', outperformed: '1.860', first: 'Jan 1', tracksPlayed: '18', days: '295', power: '880', minutes: '5.290 Plays', topSong: 'Safer With You', cover: 'https://i.scdn.co/image/ab67616d000011eb8af469d7da4b658166d2cd3a', topCover: 'https://i.scdn.co/image/ab67616d000011eb8af469d7da4b658166d2cd3a' },
        { id: 'artist_mm', rank: '#3', ord: '3RD TOP ARTIST', label: '⚡ #3 Artist · Marcus & Martinus (Karte)', name: 'Marcus & Martinus', fan: '0.005%', global: '210', listeners: '1.245.202', outperformed: '1.244.992', first: 'Jan 1', tracksPlayed: '22', days: '290', power: '970', minutes: '8.158+ Min', topSong: 'Unforgettable', cover: 'https://i.scdn.co/image/ab67616d000011ebdbabdda2756a52cdbc6077a5', topCover: 'https://i.scdn.co/image/ab67616d000011ebdbabdda2756a52cdbc6077a5' },
        { id: 'artist_oscar', rank: '#4', ord: '4TH TOP ARTIST', label: '🌟 #4 Artist · Oscar Stembridge (Karte)', name: 'Oscar Stembridge', fan: '0.005%', global: '9', listeners: '22.023', outperformed: '22.014', first: 'Jan 1', tracksPlayed: '27', days: '284', power: '940', minutes: '284 Tage', topSong: 'Hold On Me', cover: 'https://i.scdn.co/image/ab67616d000011eb1d58c2c89f46babcff9b62ca', topCover: 'https://i.scdn.co/image/ab67616d000011eb1d58c2c89f46babcff9b62ca' },
        { id: 'artist_gus', rank: '#5', ord: '5TH TOP ARTIST', label: '🏆 #5 Artist · Gus Jeffers (#1 Global!)', name: 'Gus Jeffers', fan: '0.005%', global: '1', listeners: '1.791', outperformed: '1.790', first: 'Jan 1', tracksPlayed: '24', days: '281', power: '961', minutes: '281 Tage', topSong: 'Overrated', cover: 'https://i.scdn.co/image/ab67616d000011ebb72e58f20b57123853b8e8e8', topCover: 'https://i.scdn.co/image/ab67616d000011ebb72e58f20b57123853b8e8e8' }
    ];

    const TEMPLATES = [
        ...ARTISTS.map((a, idx) => ({ id: a.id, kind: 'artist_card', artistIdx: idx, label: a.label })),
        { id: 'year_poster', kind: 'year_poster', label: '🧾 Your Year in Music (Summary Poster)' },
        { id: 'listening_time', kind: 'listening_time', label: '⏱️ Hörzeit · 307.149 Min (Top 0.01%)' },
        { id: 'top_song', kind: 'top_song', label: '🎵 My Top Song · Safer With You (2,997)' },
        { id: 'top_albums', kind: 'top_albums', label: '💿 Top 5 Alben Collage (Echte Cover)' },
        { id: 'top_genres', kind: 'top_genres', label: '⚡ Top 5 Genres (Acid Lime)' },
        { id: 'sound_status', kind: 'sound_status', label: '💜 Sound Status · Open Relationship (89%)' },
        { id: 'listening_place', kind: 'listening_place', label: '🚿 Listening Place · Luxus-Dusche' },
        { id: 'listening_age', kind: 'listening_age', label: '🧬 Listening Age 26 & Audio Twin' },
        { id: 'playlists', kind: 'playlists', label: '📋 Top 5 Playlists (43 Gesamt)' }
    ];

    let curIdx = 0;
    let cardSide = 'front'; // 'front' | 'back'
    let curVariant = 0;
    const imgCache = {};

    function loadImg(url, cb) {
        if (!url) return cb(null);
        if (imgCache[url]) return cb(imgCache[url]);
        const im = new Image();
        if (!url.startsWith('./') && !url.startsWith('data:')) im.crossOrigin = 'anonymous';
        im.onload = () => { imgCache[url] = im; cb(imgCache[url]); };
        im.onerror = () => cb(null);
        im.src = url;
    }

    function rrPath(ctx, x, y, w, h, radii) {
        const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
        ctx.beginPath();
        ctx.moveTo(x + tl, y);
        ctx.lineTo(x + w - tr, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
        ctx.lineTo(x + w, y + h - br);
        ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
        ctx.lineTo(x + bl, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
        ctx.lineTo(x, y + tl);
        ctx.quadraticCurveTo(x, y, x + tl, y);
        ctx.closePath();
    }

    function drawThermalRibbon(ctx, cx, cy, rx, ry, rot, colors) {
        ctx.save();
        colors.forEach((col, i) => {
            ctx.beginPath();
            ctx.ellipse(cx, cy, Math.max(20, rx - i * 36), Math.max(15, ry - i * 24), rot + i * 0.05, 0, Math.PI * 2);
            ctx.strokeStyle = col;
            ctx.lineWidth = 24;
            ctx.globalAlpha = 0.85;
            ctx.stroke();
        });
        ctx.restore();
    }

    function drawSparkle(ctx, x, y, size, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.quadraticCurveTo(0, 0, size, 0);
        ctx.quadraticCurveTo(0, 0, 0, size);
        ctx.quadraticCurveTo(0, 0, -size, 0);
        ctx.quadraticCurveTo(0, 0, 0, -size);
        ctx.closePath();
        ctx.fillStyle = color || '#60a5fa';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
    }

    function drawBaseGrain(ctx, W, H, bgTop, bgBot) {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, bgTop || '#16141d');
        g.addColorStop(1, bgBot || '#0c0b10');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
    }

    function drawBrandFooter(ctx, W, H, accent) {
        ctx.fillStyle = '#1db954';
        ctx.beginPath();
        ctx.arc(105, H - 78, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#090a0d';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        [-6, 1, 8].forEach((dy, i) => {
            ctx.beginPath();
            ctx.arc(105, H - 78 + 16 + dy, 16 - i * 3, -2.2, -0.9);
            ctx.stroke();
        });
        ctx.fillStyle = accent || '#f26b7a';
        ctx.font = '900 24px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText('SPOTIFY.COM/WRAPPED', W - 85, H - 70);
    }

    function drawArtistTradingCard(ctx, W, H, a, side, covImg, topImg) {
        // Dark Indigo Spotlight Backdrop
        drawBaseGrain(ctx, W, H, '#1e1b4b', '#0a0914');
        const glow = ctx.createRadialGradient(W / 2, H * 0.48, 60, W / 2, H * 0.48, 560);
        glow.addColorStop(0, 'rgba(99,102,241,0.52)');
        glow.addColorStop(1, 'rgba(10,9,20,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Top Header
        ctx.textAlign = 'center';
        ctx.fillStyle = '#93c5fd';
        ctx.font = '900 34px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(a.rank === '#1' ? "Gamingpig's #1 Top Artist" : `Gamingpigs Top Artist ${a.rank}`, W / 2, 108);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`${a.outperformed} von ${a.listeners} monatlichen Hörern outperformt`, W / 2, 152);

        // Card Container
        const cx = 140, cy = 196, cw = W - 280, ch = 960;
        ctx.save();
        ctx.shadowColor = 'rgba(15,23,42,0.85)';
        ctx.shadowBlur = 55;
        rrPath(ctx, cx, cy, cw, ch, side === 'front' ? [110, 34, 34, 110] : [34, 110, 110, 34]);
        const cg = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
        if (side === 'front') {
            cg.addColorStop(0, '#f6e7c1');
            cg.addColorStop(0.28, '#a5d8ff');
            cg.addColorStop(0.68, '#6366f1');
            cg.addColorStop(1, '#4f46e5');
        } else {
            cg.addColorStop(0, '#818cf8');
            cg.addColorStop(0.5, '#6366f1');
            cg.addColorStop(1, '#4338ca');
        }
        ctx.fillStyle = cg;
        ctx.fill();
        ctx.restore();

        // Card Subtle Sparkle Stars
        drawSparkle(ctx, cx - 22, cy + 80, 26, '#60a5fa');
        drawSparkle(ctx, cx + cw + 20, cy + 40, 24, '#93c5fd');
        drawSparkle(ctx, cx - 26, cy + ch - 120, 22, '#38bdf8');
        drawSparkle(ctx, cx + cw + 22, cy + ch - 70, 28, '#60a5fa');

        if (side === 'front') {
            // Vertical Right Stripe
            ctx.save();
            ctx.translate(cx + cw - 36, cy + 68);
            ctx.rotate(Math.PI / 2);
            ctx.fillStyle = '#0f172a';
            ctx.font = '900 22px "JetBrains Mono", monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`2026 WRAPPED  ·  ${a.ord}  ·  PWR ${a.power}`, 0, 0);
            ctx.restore();

            // Circular Artist Portrait
            const avR = 205, avX = cx + cw / 2 - 12, avY = cy + 275;
            ctx.save();
            ctx.beginPath();
            ctx.arc(avX, avY, avR, 0, Math.PI * 2);
            ctx.clip();
            if (covImg) ctx.drawImage(covImg, avX - avR, avY - avR, avR * 2, avR * 2);
            else { ctx.fillStyle = '#1e293b'; ctx.fillRect(avX - avR, avY - avR, avR * 2, avR * 2); }
            ctx.restore();
            ctx.beginPath();
            ctx.arc(avX, avY, avR + 3, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,255,255,0.82)';
            ctx.lineWidth = 6;
            ctx.stroke();

            // Artist Name
            ctx.textAlign = 'left';
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 66px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(a.name, cx + 52, cy + 605, cw - 120);

            // Divider + TOP FAN % + GLOBAL FAN #
            ctx.strokeStyle = 'rgba(255,255,255,0.48)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx + 52, cy + 650);
            ctx.lineTo(cx + cw - 72, cy + 650);
            ctx.stroke();

            ctx.fillStyle = 'rgba(255,255,255,0.82)';
            ctx.font = '800 22px "JetBrains Mono", monospace';
            ctx.fillText('TOP FAN %', cx + 52, cy + 704);
            ctx.fillText('GLOBAL FAN #', cx + 340, cy + 704);

            ctx.fillStyle = '#ffffff';
            ctx.font = '900 54px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(a.fan, cx + 52, cy + 768);
            ctx.fillStyle = (a.global === '1' || a.global === '4') ? '#fde047' : '#ffffff';
            ctx.fillText(a.global, cx + 340, cy + 768);

            // Monthly Listeners Pill inside Card
            ctx.fillStyle = 'rgba(15,23,42,0.34)';
            rrPath(ctx, cx + 52, cy + 820, cw - 124, 68, 20);
            ctx.fill();
            ctx.fillStyle = '#e0e7ff';
            ctx.font = '800 22px "JetBrains Mono", monospace';
            ctx.fillText(`${a.listeners} MONTHLY LISTENERS · ${a.minutes}`, cx + 76, cy + 862, cw - 165);
        } else {
            // BACK SIDE OF TRADING CARD
            ctx.save();
            ctx.translate(cx + 48, cy + 68);
            ctx.rotate(Math.PI / 2);
            ctx.fillStyle = '#0f172a';
            ctx.font = '900 22px "JetBrains Mono", monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`2026 WRAPPED  ·  ${a.ord}  ·  ${a.power}`, 0, 0);
            ctx.restore();

            ctx.textAlign = 'left';
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 62px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(a.name, cx + 92, cy + 145, cw - 130);

            ctx.strokeStyle = 'rgba(255,255,255,0.42)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx + 92, cy + 190);
            ctx.lineTo(cx + cw - 56, cy + 190);
            ctx.stroke();

            const stats = [
                ['FIRST STREAM', a.first, '#ffffff'],
                ['TRACKS PLAYED', a.tracksPlayed, '#ffffff'],
                ['DAYS LISTENED', a.days, '#ffffff'],
                ['LISTENING POWER', `${a.power}/1000`, '#ffffff'],
                ['MONTHLY LISTENERS', a.listeners, '#bae6fd'],
                ['GLOBAL FAN #', `#${a.global}`, (a.global === '1' || a.global === '4') ? '#fde047' : '#ffffff']
            ];
            stats.forEach((st, idx) => {
                const col = idx % 2, row = Math.floor(idx / 2);
                const sx = cx + 92 + col * 310, sy = cy + 258 + row * 146;
                ctx.fillStyle = 'rgba(255,255,255,0.78)';
                ctx.font = '800 20px "JetBrains Mono", monospace';
                ctx.fillText(st[0], sx, sy);
                ctx.fillStyle = st[2];
                ctx.font = '900 46px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(st[1], sx, sy + 56);
            });

            ctx.beginPath();
            ctx.moveTo(cx + 92, cy + 720);
            ctx.lineTo(cx + cw - 56, cy + 720);
            ctx.stroke();

            const tcImg = topImg || covImg;
            if (tcImg) ctx.drawImage(tcImg, cx + 92, cy + 764, 128, 128);
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.font = '800 20px "JetBrains Mono", monospace';
            ctx.fillText('TOP SONG', cx + 244, cy + 812);
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 34px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(a.topSong, cx + 244, cy + 862, cw - 300);
        }

        drawBrandFooter(ctx, W, H, '#93c5fd');
    }

    function renderStudioCard() {
        const cvs = document.getElementById('wsc-canvas');
        if (!cvs) return;
        const ctx = cvs.getContext('2d');
        const W = cvs.width, H = cvs.height;
        const tpl = TEMPLATES[curIdx];

        const flipBtn = document.getElementById('wsc-flip-btn');
        if (flipBtn) flipBtn.style.display = tpl.kind === 'artist_card' ? 'block' : 'none';

        if (tpl.kind === 'artist_card') {
            const a = ARTISTS[tpl.artistIdx];
            drawArtistTradingCard(ctx, W, H, a, cardSide, imgCache[a.cover] || null, imgCache[a.topCover] || null);
            loadImg(a.cover, (cIm) => {
                loadImg(a.topCover, (tIm) => {
                    drawArtistTradingCard(ctx, W, H, a, cardSide, cIm, tIm);
                });
            });
            return;
        }

        if (tpl.kind === 'top_albums') {
            const albs = [
                { name: 'Hei (Fan Spesial)', by: 'Marcus & Martinus · 8.158 Min', cov: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/92/c7/66/92c7663a-82cc-6a81-2bb4-d12c4ad36c46/886445485714.jpg/600x600bb.jpg', x: 185, y: 200, s: 320, r: -0.06 },
                { name: 'Wie im Film', by: 'Adriano', cov: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/15/31/5a/15315a69-c8f8-832a-6087-b7d46bad216a/5054197364075.jpg/600x600bb.jpg', x: 525, y: 180, s: 320, r: 0.07 },
                { name: 'ACAPOP! 1', by: 'Acapop! KIDS', cov: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ef/18/e8/ef18e841-eef3-3070-ad6d-fb4f24a71e1a/093624896494.jpg/600x600bb.jpg', x: 265, y: 425, s: 255, r: -0.08 },
                { name: 'Together', by: 'Marcus & Martinus · 325 Streams', cov: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/08/72/b2/0872b2ff-7c8c-769d-fc58-6a3399b84845/886446030128.jpg/600x600bb.jpg', x: 445, y: 475, s: 230, r: 0.03 },
                { name: 'Der Junge mit dem A', by: 'VDSIS', cov: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/db/13/ca/db13ca2c-6b66-5555-c7f1-11a504b908ca/cover_4099885183843.jpg/600x600bb.jpg', x: 640, y: 420, s: 265, r: 0.09 }
            ];
            const paintAlbs = () => {
                drawBaseGrain(ctx, W, H, '#16141d', '#0b0a10');
                drawThermalRibbon(ctx, W - 80, 120, 360, 240, -0.35, ['#a855f7', '#38bdf8', '#84cc16', '#f43f5e']);
                ctx.textAlign = 'center';
                ctx.fillStyle = '#e2e8f0';
                ctx.font = '900 54px "Plus Jakarta Sans", sans-serif';
                ctx.fillText("Gamingpig's Top Albums", W / 2, 108);
                ctx.fillStyle = '#a5b4fc';
                ctx.font = '700 26px "JetBrains Mono", monospace';
                ctx.fillText('32 ALBEN GEHÖRT IN 2026', W / 2, 152);
                albs.forEach((al) => {
                    ctx.save();
                    ctx.translate(al.x + al.s / 2, al.y + al.s / 2);
                    ctx.rotate(al.r);
                    ctx.shadowColor = 'rgba(0,0,0,0.85)';
                    ctx.shadowBlur = 34;
                    const im = imgCache[al.cov];
                    if (im) ctx.drawImage(im, -al.s / 2, -al.s / 2, al.s, al.s);
                    else { ctx.fillStyle = '#1e293b'; ctx.fillRect(-al.s / 2, -al.s / 2, al.s, al.s); }
                    ctx.restore();
                });
                ctx.textAlign = 'left';
                albs.forEach((al, idx) => {
                    const ly = 795 + idx * 82;
                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '900 30px "JetBrains Mono", monospace';
                    ctx.fillText(String(idx + 1), 160, ly);
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '900 32px "Plus Jakarta Sans", sans-serif';
                    ctx.fillText(al.name, 220, ly);
                    ctx.fillStyle = '#cbd5e1';
                    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
                    ctx.fillText(al.by, 220, ly + 30);
                });
                drawBrandFooter(ctx, W, H, '#e2e8f0');
            };
            paintAlbs();
            albs.forEach(al => loadImg(al.cov, () => paintAlbs()));
            return;
        }

        if (tpl.kind === 'year_poster') {
            const vdsisCov = ARTISTS[0].cover;
            const paintPoster = () => {
                drawBaseGrain(ctx, W, H, '#17151c', '#0b0a0e');
                drawThermalRibbon(ctx, W - 90, 210, 380, 260, -0.35, ['#a855f7', '#38bdf8', '#84cc16', '#fb923c', '#f43f5e']);
                ctx.textAlign = 'center';
                ctx.fillStyle = '#f26b7a';
                ctx.font = '800 26px "JetBrains Mono", monospace';
                ctx.fillText("GAMINGPIG'S 2026 YEAR IN MUSIC", W / 2, 92);

                const im = imgCache[vdsisCov];
                if (im) ctx.drawImage(im, 260, 140, 560, 520);
                else { ctx.fillStyle = '#1e293b'; ctx.fillRect(260, 140, 560, 520); }

                ctx.textAlign = 'left';
                ctx.fillStyle = '#f26b7a';
                ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
                ctx.fillText('Top Artists', 120, 735);
                ctx.fillText('Top Songs', 560, 735);

                const topS = ['Safer With You', 'Du Fehlst Mir', 'Sky High', 'Light Me Up', 'Nie wieder'];
                ARTISTS.forEach((a, i) => {
                    const y = 785 + i * 44;
                    ctx.fillStyle = '#f26b7a';
                    ctx.font = '900 30px "Plus Jakarta Sans", sans-serif';
                    ctx.fillText(`${i + 1}  ${a.name}`, 120, y, 400);
                    ctx.fillText(`${i + 1}  ${topS[i]}`, 560, y, 420);
                });

                ctx.fillStyle = '#cbd5e1';
                ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
                ctx.fillText('Minutes Listened', 120, 1055);
                ctx.fillText('Top Genre', 560, 1055);
                ctx.fillStyle = '#f26b7a';
                ctx.font = '900 56px "Plus Jakarta Sans", sans-serif';
                ctx.fillText('307,149', 120, 1122);
                ctx.fillText('Electropop', 560, 1122);
                drawBrandFooter(ctx, W, H, '#f26b7a');
            };
            paintPoster();
            loadImg(vdsisCov, () => paintPoster());
            return;
        }

        // Remaining authentic Wrapped templates
        const specs = {
            listening_time: { kicker: 'GAMINGPIGS 2026 WRAPPED', big: '307.149', sub: 'MINUTEN GEHÖRT (≈ 213 TAGE)', line3: '🌍 Top 0.01% weltweit · 99,99% outperformt', line4: '4.392 Songs · 342 Genres · 43 Playlists', color: '#f26b7a', cov: null },
            top_song: { kicker: 'GAMINGPIGS TOP SONG 2026', big: 'Safer With You', sub: 'LUCA CASELLA', line3: 'Total Plays: 2,997', line4: '#2 Du Fehlst Mir (2.304) · #3 Sky High (2.286)', color: '#f26b7a', cov: ARTISTS[1].cover },
            top_genres: { kicker: 'GAMINGPIGS TOP GENRES', big: '1. Electropop', sub: '2. EDM · 3. German Pop', line3: '4. A Cappella · 5. Pop Rock', line4: 'Aus 342 gehörten Genres in 2026', color: '#c4e854', cov: null },
            sound_status: { kicker: 'GAMINGPIGS SOUND STATUS', big: 'Open Relationship', sub: '89% REPEAT-LISTENS', line3: 'Warum nur ein Sound?', line4: 'Gamingpig feiert die volle Bandbreite.', color: '#c7ccff', cov: null },
            listening_place: { kicker: 'GAMINGPIGS LISTENING PLACE', big: 'Luxus-Dusche', sub: 'MIT GUTER AKUSTIK 🚿✨', line3: 'Overrated (Gus Jeffers) · Light Me Up (Luca Casella)', line4: 'Dramatische Hooks & Mitsing-Refrains', color: '#f472b6', cov: ARTISTS[4].cover },
            listening_age: { kicker: 'LISTENING AGE & AUDIO TWIN', big: '26', sub: 'GAMINGPIGS MUSIK-ALTER (LATE 2010S)', line3: '🏔️ Audio Twin: Dietikon, Schweiz', line4: '👑 Gus Jeffers #1 Global · 💎 VDSIS #4 Global', color: '#a5b4fc', cov: null },
            playlists: { kicker: 'GAMINGPIGS TOP PLAYLISTS 2026', big: '43 Playlists', sub: '1. Schlafmusik · 2. Top Favoriten', line3: '3. Luca Casella (5.290×) · 4. Oscar Stembridge', line4: '5. This Is Sunni Holden', color: '#facc15', cov: null }
        };
        const sp = specs[tpl.kind] || specs.listening_time;
        const paintSpec = () => {
            drawBaseGrain(ctx, W, H, '#16141d', '#0b0a10');
            drawThermalRibbon(ctx, W - 70, 140, 390, 260, -0.35 + (curVariant % 4) * 0.15, ['#a855f7', '#38bdf8', '#84cc16', '#fb923c', '#f43f5e']);
            drawThermalRibbon(ctx, 110, H - 150, 340, 220, 0.3, ['#f43f5e', '#84cc16', '#38bdf8', '#a855f7']);

            ctx.textAlign = 'center';
            ctx.fillStyle = sp.color;
            ctx.font = '800 26px "JetBrains Mono", monospace';
            ctx.fillText(sp.kicker, W / 2, 140);

            if (sp.cov && imgCache[sp.cov]) {
                ctx.drawImage(imgCache[sp.cov], (W - 360) / 2, 210, 360, 360);
            }
            const baseY = sp.cov ? 680 : 480;
            ctx.fillStyle = sp.color;
            ctx.font = '900 84px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(sp.big, W / 2, baseY, W - 120);

            ctx.fillStyle = '#ffffff';
            ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(sp.sub, W / 2, baseY + 80, W - 120);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(sp.line3, W / 2, baseY + 170, W - 120);
            ctx.fillStyle = '#94a3b8';
            ctx.fillText(sp.line4, W / 2, baseY + 230, W - 120);

            drawBrandFooter(ctx, W, H, sp.color);
        };
        paintSpec();
        if (sp.cov) loadImg(sp.cov, () => paintSpec());
    }

    function ensureStudioModal() {
        let ov = document.getElementById('wrapped-studio-overlay');
        if (ov) return ov;
        ov = document.createElement('div');
        ov.id = 'wrapped-studio-overlay';
        ov.style.cssText = 'position:fixed;inset:0;z-index:100020;background:rgba(5,7,14,0.92);backdrop-filter:blur(14px);display:none;align-items:center;justify-content:center;padding:14px;';
        ov.innerHTML = `
            <div style="width:min(460px,100%);max-height:94dvh;overflow-y:auto;background:#0f172a;border:1px solid rgba(255,255,255,0.16);border-radius:26px;padding:18px;box-shadow:0 28px 80px rgba(0,0,0,0.85);color:#f8fafc;">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                    <div>
                        <div style="font-size:16px;font-weight:900;">🎁 Wrapped 2026 Sharecard Studio</div>
                        <div style="font-size:11px;color:#94a3b8;">Blaue Trading-Cards (Vorne &amp; Hinten) &amp; Wrapped-Poster</div>
                    </div>
                    <button type="button" id="wsc-close" style="width:32px;height:32px;border-radius:999px;background:rgba(255,255,255,0.1);color:#fff;border:none;font-weight:900;cursor:pointer;">✕</button>
                </div>
                <select id="wsc-card-sel" style="width:100%;margin-bottom:10px;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:9px 11px;font-size:12.5px;font-weight:700;">
                    ${TEMPLATES.map((c, i) => `<option value="${i}">${c.label}</option>`).join('')}
                </select>
                <div style="display:flex;justify-content:center;margin-bottom:12px;">
                    <canvas id="wsc-canvas" width="1080" height="1350" style="width:min(285px,72vw);height:auto;border-radius:18px;border:1px solid rgba(255,255,255,0.2);box-shadow:0 18px 46px rgba(0,0,0,0.65);"></canvas>
                </div>
                <button type="button" id="wsc-flip-btn" style="width:100%;margin-bottom:8px;padding:9px 12px;border-radius:12px;border:1px solid rgba(99,102,241,0.55);background:rgba(99,102,241,0.22);color:#e0e7ff;font-size:12px;font-weight:800;cursor:pointer;">🔀 Karte umdrehen (Vorne ↔ Rückseite)</button>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                    <button type="button" id="wsc-next-btn" style="padding:10px 12px;border-radius:14px;border:1px solid rgba(168,85,247,0.5);background:linear-gradient(135deg,rgba(139,92,246,0.28),rgba(56,189,248,0.25));color:#fff;font-size:12px;font-weight:800;cursor:pointer;">🎲 Nächste Karte</button>
                    <button type="button" id="wsc-dl-btn" style="padding:10px 12px;border-radius:14px;border:none;background:#1db954;color:#051409;font-size:12px;font-weight:900;cursor:pointer;">⬇️ PNG speichern</button>
                </div>
                <button type="button" id="wsc-share-btn" style="width:100%;padding:10px 12px;border-radius:14px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);color:#fff;font-size:12px;font-weight:800;cursor:pointer;">📤 Sharecard direkt teilen</button>
            </div>`;
        document.body.appendChild(ov);

        ov.addEventListener('click', (e) => { if (e.target === ov) ov.style.display = 'none'; });
        document.getElementById('wsc-close').onclick = () => { ov.style.display = 'none'; };
        document.getElementById('wsc-card-sel').onchange = (e) => { curIdx = Number(e.target.value); cardSide = 'front'; renderStudioCard(); };
        document.getElementById('wsc-flip-btn').onclick = () => { cardSide = cardSide === 'front' ? 'back' : 'front'; renderStudioCard(); };
        document.getElementById('wsc-next-btn').onclick = () => {
            curVariant += 1;
            if (TEMPLATES[curIdx].kind === 'artist_card' && cardSide === 'front') {
                cardSide = 'back';
            } else {
                cardSide = 'front';
                curIdx = (curIdx + 1) % TEMPLATES.length;
                document.getElementById('wsc-card-sel').value = String(curIdx);
            }
            renderStudioCard();
        };
        document.getElementById('wsc-dl-btn').onclick = () => {
            const c = document.getElementById('wsc-canvas');
            const a = document.createElement('a');
            const t = TEMPLATES[curIdx];
            a.download = `gamingpig-wrapped-2026-${t.id}${t.kind === 'artist_card' ? '-' + cardSide : ''}.png`;
            a.href = c.toDataURL('image/png');
            a.click();
        };
        document.getElementById('wsc-share-btn').onclick = () => {
            const c = document.getElementById('wsc-canvas');
            c.toBlob(async (blob) => {
                if (blob && navigator.share && navigator.canShare) {
                    const file = new File([blob], `gamingpig-wrapped-${TEMPLATES[curIdx].id}.png`, { type: 'image/png' });
                    if (navigator.canShare({ files: [file] })) {
                        try { await navigator.share({ title: 'Gamingpig Spotify Wrapped 2026', files: [file] }); return; } catch (_) {}
                    }
                }
                document.getElementById('wsc-dl-btn').click();
            }, 'image/png');
        };
        return ov;
    }

    window.openWrappedSharecardStudio = function (initialCardId) {
        if (typeof window.closeSharecardPicker === 'function') window.closeSharecardPicker();
        const ov = ensureStudioModal();
        if (initialCardId) {
            const idx = TEMPLATES.findIndex(c => c.id === initialCardId);
            if (idx >= 0) curIdx = idx;
        }
        document.getElementById('wsc-card-sel').value = String(curIdx);
        ov.style.display = 'flex';
        renderStudioCard();
    };
})();
