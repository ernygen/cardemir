// Garage: one car on the stage, its angles underneath, every other car in the strip below.
(() => {
    const CARS = [
        {"id": "azerbaijan", "name": "Williams Azerbaijan GP", "team": "Williams", "color": "#5b74ff", "shots": ["front", "side", "nose", "body", "game"], "race": "aze", "series": "F1CC", "season": "2025"},
        {"id": "singapore", "name": "Williams Singapore GP", "team": "Williams", "color": "#ff4b4b", "shots": ["front", "side", "other", "nose", "body"], "race": "sin", "series": "F1CC", "season": "2025"},
        {"id": "first-livery", "name": "Williams British GP", "team": "Williams", "color": "#4d7dff", "shots": ["front", "side", "other", "nose", "body"], "race": "gbr", "series": "F1CC", "season": "2025"},
        {"id": "mercedes-dutch", "name": "Mercedes Dutch GP", "team": "Mercedes", "color": "#58b4ff", "shots": ["front", "side", "nose", "body"], "race": "ned", "series": "F1CC", "base": "merc"},
        {"id": "williams-first", "name": "Williams, first version", "team": "Williams", "color": "#3f7dff", "shots": ["front", "side", "nose", "body"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "williams-2026", "name": "Williams", "team": "Williams", "color": "#3f7dff", "shots": ["front", "side", "nose", "body"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "williams-v2", "name": "Williams v2", "team": "Williams", "color": "#3f93ff", "shots": ["front", "side", "nose", "body"], "race": "full", "series": "F1CC", "season": "2026", "with": "lcskpmn"},
        {"id": "silverstone", "name": "Williams British GP", "team": "Williams", "color": "#ffd23f", "shots": ["front", "side", "nose", "body"], "race": "gbr", "series": "F1CC", "season": "2026", "base": "fw14"},
        {"id": "haas-2026", "name": "Haas", "team": "Haas", "color": "#ff4338", "shots": ["front", "side", "nose", "body"], "race": "full", "series": "F1CC", "season": "2026"},
        {"id": "haas-night", "name": "Haas Night", "team": "Haas", "color": "#ff4338", "shots": ["front", "side", "nose", "body"], "series": "F1CC", "season": "2026"},
        {"id": "las-vegas", "name": "Haas Las Vegas GP", "team": "Haas", "color": "#ff4338", "shots": ["front", "side", "nose", "body"], "race": "lve", "series": "F1CC", "season": "2026"},
        {"id": "haas-australia", "name": "Haas Australian GP", "team": "Haas", "color": "#5b74ff", "shots": ["front", "side", "other", "nose", "body"], "race": "aus", "series": "F1CC", "season": "2026"},
        {"id": "haas-womens-day", "name": "Haas Women’s Day", "team": "Haas", "color": "#ee6fe6", "shots": ["front", "side", "nose", "body"], "series": "BTG", "with": "thated"},
        {"id": "red-bull-test", "name": "Red Bull Test Concept", "team": "Red Bull", "color": "#7f8fff", "shots": ["front", "side", "nose", "body"], "series": "BTG", "base": "game", "link": "https://www.overtake.gg/downloads/red-bull-concept-livery-inspired-by-2018-testing.86232/"},
        {"id": "racing-bulls", "name": "Racing Bulls Summer Edition", "team": "Racing Bulls", "color": "#ffdc2e", "shots": ["front", "side", "nose", "body"], "series": "BTG", "base": "game"},
        {"id": "red-bull-suzuka", "name": "Red Bull Suzuka", "team": "Red Bull", "color": "#ffa6cb", "shots": ["front", "side", "nose", "body"], "race": "jpn", "series": "BTG", "base": "wiechuz"},
    ];
    const src = (car, shot, small) => `images/liveries/${car.id}-${shot}${small ? '-s' : ''}.webp`;
    const $ = s => document.querySelector(s);
    const garage = $('.garage'), photo = $('.stage-photo'), shots = $('.shots'), strip = $('.cars');
    let visible = CARS, car, shot;

    const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

    const showShot = name => {
        shot = name;
        photo.src = src(car, name);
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
                el('img', { src: src(car, s, true), alt: '', width: 256, height: 144 }), el('span', { textContent: t('gar.' + s) }));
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
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowLeft') pick(step(-1));
        if (e.key === 'ArrowRight') pick(step(1));
    });
    // Swipe the photo to go through the angles of the same car.
    let x0 = null;
    const stage = $('.stage');
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) < 40) return;
        const i = car.shots.indexOf(shot) + (dx < 0 ? 1 : -1);
        showShot(car.shots[(i + car.shots.length) % car.shots.length]);
    }, { passive: true });

    document.addEventListener('langchange', draw);
    addEventListener('hashchange', () => { const c = CARS.find(c => '#' + c.id === location.hash); if (c && c !== car) pick(c); });
    drawStrip();
    pick(CARS.find(c => '#' + c.id === location.hash) || CARS[0], false);
})();
