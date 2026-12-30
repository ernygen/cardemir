// Site header, shared by every page: marks the page you are on, gives the header a background once the
// big logo has scrolled away, and opens the menu on small screens.
(() => {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const links = [...document.querySelectorAll('.site-nav a')];
    const heroLogo = document.querySelector('.logo-container');
    const page = location.pathname.split('/').pop() || 'index.html';

    links.forEach(a => {
        if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
    });

    const mark = () => {
        header.classList.toggle('past-logo', !heroLogo || heroLogo.getBoundingClientRect().bottom < 60);
    };
    addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    addEventListener('resize', mark);
    mark();

    // From page to page DEMIR stays, and what stands before it rolls over to the mark of the new page.
    // DEMIR itself melts from one lettering into the other (demir.js).
    const site = header.querySelector('.site-mark'), word = site.querySelector('.mark-word');
    // The home page has the whole name in a box.
    const shown = () => heroLogo ? { name: 'boxed' } : {
        name: word.getAttribute('src').match(/([a-z0-9]+)\.svg/)[1], kind: word.className,
        width: word.getAttribute('width'), height: word.getAttribute('height'),
    };
    const melt = (from, to, scale, time) => {
        const A = DEMIR_SHAPES[from], B = DEMIR_SHAPES[to], ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg'), path = svg.appendChild(document.createElementNS(ns, 'path'));
        svg.setAttribute('class', 'ghost melt');
        svg.setAttribute('viewBox', '0 -20 150 40');
        svg.style.width = 150 * scale + 'px';
        path.setAttribute('fill-rule', 'evenodd');
        site.append(svg);
        const draw = t => path.setAttribute('d', A.map((ring, r) => 'M' + ring.map((v, i) => (v + (B[r][i] - v) * t).toFixed(2)).join(' ') + 'Z').join(''));
        let start;
        draw(0);
        const step = now => {
            start ??= now;
            const t = Math.min(1, (now - start) / time);
            draw(t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
            if (t < 1 && svg.isConnected) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const swap = async () => {
        let last;
        try { last = JSON.parse(sessionStorage.getItem('mark') ?? '""'); sessionStorage.removeItem('mark'); } catch { }
        const root = document.documentElement, now = shown();
        const done = () => {
            // Straight to the real logo, without its own fade.
            site.style.setProperty('--fade', '0s');
            root.classList.remove('swap');
            site.offsetWidth;
            site.querySelectorAll('.ghost').forEach(g => g.remove());
            site.style.removeProperty('--fade');
        };
        if (last === undefined || last === '' || last?.name === now?.name || last && !(last.name in DEMIR_SHAPES) && last.name !== 'boxed' || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
        const ghost = (src, kind, width, height) => {
            const img = Object.assign(new Image(width, height), { src, className: `ghost ${kind}`, alt: '' });
            img.style.opacity = 0;
            site.append(img);
            return img;
        };
        const parts = m => m && m.name !== 'boxed' && ['front', 'demir'].map(p => ghost(`images/brand/mark/${m.name}-${p}.svg`, m.kind, m.width, m.height));
        const old = parts(last), next = parts(now);
        const boxed = [last, now].some(m => m?.name === 'boxed');
        const tile = boxed ? ghost('images/brand/boxed.svg', '', 152, 32) : ghost('images/cardemir-tile.svg', '', 32, 32);
        try { await Promise.all([...site.querySelectorAll('.ghost')].map(i => i.decode())); } catch { return done(); }

        const at = (x, y = 0) => `translate(${x}px, calc(-50% + ${y}px))`;
        const play = (img, frames, duration, delay = 0) => img.animate(frames, { duration, delay, easing: 'ease-in-out', fill: 'both' });
        const TIME = 460;
        const [leave, enter] = [old || [tile], next || [tile]];
        play(leave[0], [{ transform: at(0), opacity: 1 }, { transform: at(0, -16), opacity: 0 }], TIME * 0.5);
        if (old && next) melt(last.name, now.name, next[1].offsetWidth / next[1].width, TIME);
        else play((old || next)[1], [{ opacity: 0 }, { opacity: 1 }], TIME).effect.updateTiming({ direction: old ? 'reverse' : 'normal' });
        play(enter[0], [{ transform: at(0, 16), opacity: 0 }, { transform: at(0), opacity: 1 }], TIME * 0.6, TIME * 0.4).finished.then(done, done);
    };
    swap();
    addEventListener('pagehide', () => { try { sessionStorage.setItem('mark', JSON.stringify(shown())); } catch { } });

    // Easy reading: titles, numbers and the footer switch to Aygen Easy, and text gets more room.
    const easy = document.createElement('button');
    easy.type = 'button';
    easy.className = 'easy-toggle';
    easy.textContent = 'Aa';
    const nameEasy = () => {
        easy.title = t('nav.easy');
        easy.setAttribute('aria-label', t('nav.easy'));
    };
    const setEasy = on => {
        document.documentElement.classList.toggle('easy', on);
        easy.setAttribute('aria-pressed', String(on));
    };
    easy.addEventListener('click', () => {
        const on = !document.documentElement.classList.contains('easy');
        setEasy(on);
        try { localStorage.setItem('easy', on ? '1' : '0'); } catch { }
    });
    document.addEventListener('langchange', nameEasy);
    header.querySelector('.lang-switch').before(easy);
    setEasy(document.documentElement.classList.contains('easy'));
    nameEasy();

    const setMenu = open => {
        header.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
    links.forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
})();
