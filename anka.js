// The shirt rail: pick one and it hangs in the middle, with the light of the room in its colour.
(() => {
    const locker = document.querySelector('.locker'), rail = locker.querySelector('.rail');
    const shirt = locker.querySelector('.locker-shirt'), role = locker.querySelector('.locker-role');
    const name = locker.querySelector('.locker-name'), text = locker.querySelector('.locker-text');
    const buttons = [...rail.querySelectorAll('button')];

    const hang = (b, fromUser) => {
        const id = b.dataset.kit, title = b.querySelector('b').textContent;
        locker.dataset.kit = id;
        shirt.src = `images/kits/${id}-shirt.webp`;
        shirt.alt = name.textContent = title;
        role.dataset.i18n = 'kits.' + b.dataset.role;
        role.classList.toggle('role-gk', b.dataset.role === 'gk');
        text.dataset.i18n = 'kits.' + id;
        [role, text].forEach(el => { el.textContent = t(el.dataset.i18n); });
        buttons.forEach(o => o.setAttribute('aria-pressed', String(o === b)));
        if (fromUser) history.replaceState(null, '', '#' + id);
    };
    buttons.forEach(b => b.addEventListener('click', () => hang(b, true)));
    rail.addEventListener('keydown', e => {
        const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        const i = buttons.indexOf(document.activeElement);
        if (!d || i < 0) return;
        e.preventDefault();
        buttons[(i + d + buttons.length) % buttons.length].focus();
    });
    const linked = buttons.find(b => b.dataset.kit === location.hash.slice(1));
    if (linked) hang(linked);
})();
