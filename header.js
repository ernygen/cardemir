// Site header, shared by every page: marks where you are, shows the wordmark once the big logo
// has scrolled away, and opens the menu on small screens.
(() => {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const links = [...document.querySelectorAll('.site-nav a')];
    const heroLogo = document.querySelector('.logo-container');
    const page = location.pathname.split('/').pop() || 'index.html';

    links.forEach(a => {
        if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
    });

    // Home page only: About and Contact are sections there.
    const spied = heroLogo ? links.filter(a => a.hash).map(a => [a, document.querySelector(a.hash)]) : [];
    const mark = () => {
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        const current = atEnd ? spied.at(-1) : spied.filter(([, s]) => s.getBoundingClientRect().top < innerHeight * 0.4).pop();
        spied.forEach(pair => {
            if (pair === current) pair[0].setAttribute('aria-current', 'true');
            else pair[0].removeAttribute('aria-current');
        });
        header.classList.toggle('past-logo', !heroLogo || heroLogo.getBoundingClientRect().bottom < 60);
    };
    addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    addEventListener('resize', mark);
    mark();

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
