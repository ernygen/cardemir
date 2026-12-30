// Garage: one car on the stage, its angles underneath, every other car in the strip below.
(() => {
    // Eren's favourite opens the page; the list itself is newest first.
    const OPENING = 'silverstone';
    const CARS = [
        {"id": "red-bull-suzuka", "name": "Red Bull Suzuka", "team": "Red Bull", "color": "#ffa6cb", "shots": ["front", "spin", "side", "nose"], "race": "jpn", "series": "BTG", "base": "wiechuz"},
        {"id": "racing-bulls", "name": "Racing Bulls Summer Edition", "team": "Racing Bulls", "color": "#ffdc2e", "shots": ["front", "spin", "side", "nose"], "series": "BTG", "base": "game"},
        {"id": "haas-womens-day", "name": "Haas Women’s Day", "team": "Haas", "color": "#ee6fe6", "shots": ["front", "spin", "side", "nose"], "series": "BTG", "with": "thated"},
        {"id": "red-bull-test", "name": "Red Bull Test Concept", "team": "Red Bull", "color": "#7f8fff", "shots": ["front", "spin", "side", "nose"], "series": "BTG", "base": "game", "link": "https://www.overtake.gg/downloads/red-bull-concept-livery-inspired-by-2018-testing.86232/"},
        {"id": "las-vegas", "name": "Haas Las Vegas GP", "team": "Haas", "color": "#ff4338", "shots": ["front", "spin", "side", "nose"], "race": "lve", "series": "F1CC", "season": "2026"},
        {"id": "silverstone", "name": "Williams British GP", "team": "Williams", "color": "#ffd23f", "shots": ["front", "spin", "side", "nose"], "race": "gbr", "series": "F1CC", "season": "2026", "base": "fw14"},
        {"id": "williams-v2", "name": "Williams v2", "team": "Williams", "color": "#3f93ff", "shots": ["front", "spin", "side", "nose"], "race": "full", "series": "F1CC", "season": "2026", "with": "lcskpmn"},
        {"id": "haas-night", "name": "Haas Night", "team": "Haas", "color": "#ff4338", "shots": ["front", "spin", "side", "nose"], "series": "F1CC", "season": "2026"},
        {"id": "williams-2026", "name": "Williams", "team": "Williams", "color": "#3f7dff", "shots": ["front", "spin", "side", "nose"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "haas-australia", "name": "Haas Australian GP", "team": "Haas", "color": "#5b74ff", "shots": ["front", "spin", "side", "other", "nose"], "race": "aus", "series": "F1CC", "season": "2026"},
        {"id": "haas-2026", "name": "Haas", "team": "Haas", "color": "#ff4338", "shots": ["front", "spin", "side", "nose"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "williams-first", "name": "Williams, first version", "team": "Williams", "color": "#3f7dff", "shots": ["front", "spin", "side", "nose"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "mercedes-dutch", "name": "Mercedes Dutch GP", "team": "Mercedes", "color": "#58b4ff", "shots": ["front", "spin", "side", "nose"], "race": "ned", "series": "F1CC", "base": "merc"},
        {"id": "singapore", "name": "Williams Singapore GP", "team": "Williams", "color": "#ff4b4b", "shots": ["front", "spin", "side", "other", "nose"], "race": "sin", "series": "F1CC", "season": "2025"},
        {"id": "azerbaijan", "name": "Williams Azerbaijan GP", "team": "Williams", "color": "#5b74ff", "shots": ["front", "spin", "side", "nose", "game"], "race": "aze", "series": "F1CC", "season": "2025"},
        {"id": "first-livery", "name": "Williams British GP", "team": "Williams", "color": "#4d7dff", "shots": ["front", "spin", "side", "other", "nose"], "race": "gbr", "series": "F1CC", "season": "2025"},
    ];
    // A spin is 36 photos around the car, 10 degrees apart: images/liveries/spin/<id>/00.webp to 35.webp.
    const FRAMES = 36;
    const src = (car, shot, small) => `images/liveries/${car.id}-${shot}${small ? '-s' : ''}.webp`;
    const $ = s => document.querySelector(s);
    const garage = $('.garage'), stage = $('.stage'), photo = $('.stage-photo'), shots = $('.shots'), strip = $('.cars');
    let visible = CARS, car, shot;

    const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

    const turn = $('.turn');
    let frames = [], frame = 0;
    // Show the nearest photo that has arrived, so the car turns while the rest is still loading.
    const showFrame = n => {
        frame = (n % FRAMES + FRAMES) % FRAMES;
        turn.value = frame;
        for (let d = 0; d <= FRAMES / 2; d++) {
            const f = [frame + d, frame - d].map(i => frames[(i + FRAMES) % FRAMES]).find(f => f?.ready);
            if (f) { photo.src = f.src; return; }
        }
    };
    const loadSpin = () => {
        const mine = frames = [];
        // Every sixth photo first, then the ones in between.
        const order = [6, 3, 1].flatMap(s => Array.from({ length: FRAMES / s }, (_, i) => i * s));
        const next = () => {
            const i = order.shift();
            if (mine !== frames || i === undefined) return;
            if (mine[i]) return next();
            const img = mine[i] = new Image();
            img.onload = () => { img.ready = true; if (mine === frames) showFrame(frame); next(); };
            img.onerror = () => { if (mine !== frames) return; if (i === 0) showShot('front'); else next(); };
            img.src = `images/liveries/spin/${car.id}/${String(i).padStart(2, '0')}.webp`;
        };
        for (let i = 0; i < 4; i++) next();
    };

    const showShot = name => {
        shot = name;
        const spin = name === 'spin';
        stage.classList.toggle('spin', spin);
        stage.classList.remove('zoom', 'turned');
        turn.hidden = $('.turn-hint').hidden = !spin;
        frames = [];
        if (spin) { frame = 0; turn.value = 0; loadSpin(); }
        photo.src = src(car, spin ? 'front' : name);
        photo.alt = `${car.name}, ${t('gar.' + name)}`;
        [...shots.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.shot === name)));
    };

    const draw = () => {
        garage.style.setProperty('--team', car.color);
        $('.car-count').textContent = `${String(visible.indexOf(car) + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
        $('.car-team').src = `images/teams/${car.team.toLowerCase().replace(' ', '-')}.webp`;
        $('.car-name').textContent = car.name;
        $('.car-text').textContent = t('liv.' + car.id);
        const rows = [['team', car.team], ['race', car.race && t('gar.' + car.race)], ['series', car.series], ['season', car.season], ['with', car.with], ['base', car.base && t('gar.b.' + car.base)]];
        $('.car-spec').replaceChildren(...rows.filter(r => r[1]).map(([k, v]) => el('div', {}, el('dt', { textContent: t('gar.' + k) }), el('dd', { textContent: v }))));
        const link = $('.car-link');
        link.hidden = !car.link;
        if (car.link) link.href = car.link;
        shots.replaceChildren(...car.shots.map(s => {
            const b = el('button', { type: 'button', onclick: () => showShot(s) },
                el('img', { src: src(car, s === 'spin' ? 'front' : s, true), alt: '', width: 256, height: 144 }), el('span', { textContent: t('gar.' + s) }));
            b.dataset.shot = s;
            return b;
        }));
        [...strip.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.car === car.id)));
        showShot(car.shots.includes(shot) ? shot : 'front');
    };

    const pick = (next, fromUser = true) => {
        car = next;
        shot = 'front';
        draw();
        const b = strip.querySelector('[aria-pressed="true"]');
        strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2, behavior: fromUser ? 'smooth' : 'instant' });
        if (!fromUser) return;
        history.replaceState(null, '', '#' + car.id);
        // The neighbours are the likeliest next cars.
        [1, -1].forEach(d => { new Image().src = src(step(d), 'front'); });
    };
    const step = d => visible[(visible.indexOf(car) + d + visible.length) % visible.length];

    const drawStrip = () => strip.replaceChildren(...visible.map(c => {
        const b = el('button', { type: 'button', title: c.name, onclick: () => pick(c) },
            el('img', { src: src(c, 'front', true), alt: c.name, loading: 'lazy', width: 256, height: 144 }));
        b.style.setProperty('--team', c.color);
        b.dataset.car = c.id;
        return b;
    }));

    document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        visible = CARS.filter(c => f === 'all' || c.series === f || c.team === f);
        drawStrip();
        pick(visible.includes(car) ? car : visible[0]);
    }));
    $('.stage-prev').addEventListener('click', () => pick(step(-1)));
    $('.stage-next').addEventListener('click', () => pick(step(1)));
    document.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.target === turn) return;
        if (e.key === 'ArrowLeft') pick(step(-1));
        if (e.key === 'ArrowRight') pick(step(1));
    });
    // Swipe the photo to go through the angles of the same car.
    let x0 = null;
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
        if (shot === 'spin') return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) < 40) return;
        const i = car.shots.indexOf(shot) + (dx < 0 ? 1 : -1);
        showShot(car.shots[(i + car.shots.length) % car.shots.length]);
    }, { passive: true });

    // Mouse only: the photo comes closer and follows the pointer. On a phone, pinching does the same.
    const zoomOff = () => stage.classList.remove('zoom');
    stage.addEventListener('pointermove', e => {
        if (shot === 'spin' || e.pointerType !== 'mouse' || e.target.closest('button')) return zoomOff();
        const r = stage.getBoundingClientRect();
        photo.style.transformOrigin = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`;
        stage.classList.add('zoom');
    });
    stage.addEventListener('pointerleave', zoomOff);

    // Drag to turn the car: the width of the stage is one full round. A flick lets it roll on and slow down.
    let from = null, speed = 0, roll = 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { cancelAnimationFrame(roll); roll = 0; };
    stage.addEventListener('pointerdown', e => {
        stop();
        if (e.button || e.target.closest('button, input')) return;
        // With the mouse, dragging the front photo starts the turn as well.
        if (shot !== 'spin' && !(shot === 'front' && e.pointerType === 'mouse' && car.shots.includes('spin'))) return;
        from = { x: e.clientX, frame, last: e.clientX, time: e.timeStamp };
        speed = 0;
        stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
        if (!from) return;
        if (shot !== 'spin') {
            if (Math.abs(e.clientX - from.x) < 6) return;
            showShot('spin');
            from.frame = 0;
        }
        const perPixel = FRAMES / stage.clientWidth, dt = e.timeStamp - from.time;
        if (Math.abs(e.clientX - from.x) > 5) stage.classList.add('turned');
        if (dt > 0) speed = 0.6 * speed + 0.4 * (from.last - e.clientX) * perPixel / dt;
        from.last = e.clientX;
        from.time = e.timeStamp;
        showFrame(from.frame - Math.round((e.clientX - from.x) * perPixel));
    });
    stage.addEventListener('pointercancel', () => { from = null; });
    stage.addEventListener('pointerup', e => {
        const held = from && e.timeStamp - from.time > 80;
        if (!from || shot !== 'spin' || held || calm.matches) { from = null; return; }
        from = null;
        let at = frame, then = performance.now(), v = Math.max(-0.06, Math.min(0.06, speed));
        const step = now => {
            const dt = Math.min(40, now - then);
            then = now;
            at += v * dt;
            v *= Math.exp(-dt / 320);
            if (shot !== 'spin' || Math.abs(v) < 0.002) { roll = 0; return; }
            showFrame(Math.round(at));
            roll = requestAnimationFrame(step);
        };
        roll = requestAnimationFrame(step);
    });
    turn.addEventListener('input', () => { stop(); stage.classList.add('turned'); showFrame(+turn.value); });

    document.addEventListener('langchange', draw);
    addEventListener('hashchange', () => { const c = CARS.find(c => '#' + c.id === location.hash); if (c && c !== car) pick(c); });
    drawStrip();
    pick(CARS.find(c => '#' + c.id === location.hash) || CARS.find(c => c.id === OPENING), false);
})();
