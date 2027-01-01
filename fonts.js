// Font bench: one line of text, shown in every typeface and every style of it.
(() => {
    const FONTS = {
        cardemir: {
            color: '#8fd3c7', styles: [['Regular', 'Cardemir'], ['Light', 'Cardemir Light'], ['Black', 'Cardemir Black'], ['Italic', 'Cardemir Italic'], ['Condensed', 'Cardemir Condensed'], ['Outline', 'Cardemir Outline'], ['Timing', 'Cardemir Timing']],
            glyphs: "A À Á Â Ã Ä Å Ā Ă Ą Æ B C Ç Ć Č D Ď Đ E È É Ê Ë Ē Ė Ę Ě F G Ğ Ģ H I Ì Í Î Ï İ Ī Į J K Ķ L Ĺ Ļ Ľ Ł M N Ñ Ń Ņ Ň O Ò Ó Ô Õ Ö Ő Ø P Q R Ŕ Ř S Ş Š Ś Ș T Ť Ț U Ù Ú Û Ü Ū Ů Ű Ų V W X Y Ý Z Ź Ż Ž a à á â ã ä å ā ă ą æ b c ç ć č d ď đ e è é ê ë ē ė ę ě f g ğ ģ h i ı ì í î ï ī į j k ķ l ĺ ļ ľ ł m n ñ ń ņ ň o ò ó ô õ ö ő ø p q r ŕ ř s ş š ś ș t ť ț u ù ú û ü ū ů ű ų v w x y ý z ź ż ž 0 1 2 3 4 5 6 7 8 9 ! \" # % & ' ( ) * + , - . / : ; < = > ? @ [ \\ ] _ { | } © ° ± · × ß ÿ Œ œ – — ‘ ’ “ ” • … € ← → − ▲ ▼",
        },
        pixel: { color: '#8fd3c7', step: 18, styles: [['Regular', 'Cardemir Pixel']], glyphs: "A Â Ä À Á Ã Å Ā Ă Ą B C Ç Ć Č D Ď Đ E È É Ë Ê Ē Ė Ę Ě F G Ğ Ģ H I Î Ï İ Í Ī Į J K Ķ L Ĺ Ļ Ľ Ł M N Ñ Ń Ņ Ň O Ö Ó Ô Õ Ő P Q R Ŕ Ř S Ş Ś Š Ș T Ť Ț U Û Ü Ù Ú Ū Ů Ű Ų V W X Y Ý Z Ź Ż Ž a â ä à á ã å ā ă ą b c ç ć č d ď đ e è é ê ë ē ė ę ě f g ğ ģ h i ı î ï í ī į j k ķ l ĺ ļ ľ ł m n ñ ń ņ ň o ö ó ô õ ő p q r ŕ ř s ş ś š ș t ť ț u û ü ù ú ū ů ű ų v w x y ý z ź ż ž 0 1 2 3 4 5 6 7 8 9 ! \" # % & ' ( ) * + , - . / : ; < = > ? @ [ \\ ] _ { | } © ° · × – — ‘ ’ “ ” • … € ← →" },
        cardy: { color: '#ffd23f', styles: [['Regular', 'Cardy']], drip: 'Cardy Akan', glyphs: "A À Á Â Ã Ä Å Ā Ă Ą Æ B C Ç Č Ć D Ď Đ E È É Ê Ë Ē Ė Ę Ě F G Ğ Ģ H I İ Ì Í Î Ï Ī Į J K Ķ L Ĺ Ļ Ľ Ł M N Ñ Ń Ņ Ň O Ö Ò Ó Ô Õ Ő Ø Œ P Q R Ŕ Ř S Ş Š Ś Ș T Ť Ț U Ü Ù Ú Û Ū Ů Ű Ų V W X Y Ý Z Ž Ź Ż a à á â ã ä å ā ă ą æ b c ç č ć d ď đ e é è ê ë ē ė ę ě f g ğ ģ h i ì í î ï ī į ı j k ķ l ĺ ļ ľ ł m n ñ ń ņ ň o ö ò ó ô õ ő ø œ p q r ŕ ř s ş ß š ś ș t ť ț u ü ù ú û ū ů ű ų v w x y ý ÿ z ž ź ż 0 1 2 3 4 5 6 7 8 9 ! \" # % & ' ( ) + , - . / : ; = ? @ _ – — ‘ ’ “ ” €" },
        hand: { color: '#eef4f1', scale: 1.25, styles: [['Hand', 'Aygen Hand Bench'], ['Print', 'Aygen Print']], glyphs: "A Á B C Ç D E É F G Ğ H I Í İ J K L M N O Ó Ö P Q R S Ş Š T U Ü V W X Y Z a á â ã ä b c ç č d e è é ê ë f g ğ h i ı í î ï j k l m n ñ o ó ô õ ö ø p q r s ş š t u ú û ü v w x y z ž 0 1 2 3 4 5 6 7 8 9 ! \" # % & ' ( ) + , - . / : ; = ? @ _ ~ · – — ‘ ’ “ ” … €" },
    };
    const $ = s => document.querySelector(s);
    const input = $('.bench-text'), size = $('.bench-size'), sizeOut = $('.bench-px');
    let color = '', light = false;

    const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
    // Pixel letters only stay sharp on whole multiples of 18 px.
    const fit = (font, px) => font.step ? Math.max(font.step, Math.round(px / font.step) * font.step) : px * (font.scale || 1);

    const rows = Object.entries(FONTS).map(([id, font]) => {
        const row = document.getElementById('font-' + id);
        const big = row.querySelector('.specimen'), name = row.querySelector('h3').textContent;
        const missing = row.querySelector('.missing'), drip = row.querySelector('.drip');
        const has = new Set(font.glyphs.replaceAll(' ', ''));
        let style = 0, dripping = false;

        const buttons = font.styles.length > 1 ? font.styles.map(([label, family], i) => {
            const text = el('span', { className: 'style-text' });
            text.style.fontFamily = `'${family}'`;
            const b = el('button', { type: 'button', onclick: () => { style = i; draw(); } }, el('small', { textContent: label }), text);
            b.text = text;
            return b;
        }) : [];
        row.querySelector('.styles')?.replaceChildren(...buttons);

        row.querySelector('.glyphs').replaceChildren(...font.glyphs.split(' ').map(g => el('button', {
            type: 'button', textContent: g,
            onclick: () => {
                const at = input.selectionStart ?? input.value.length;
                input.setRangeText(g, at, input.selectionEnd ?? at, 'end');
                drawAll();
            },
        })));

        drip?.addEventListener('click', () => { dripping = !dripping; draw(); });

        const draw = () => {
            const text = input.value.trim() || name;
            const family = dripping ? font.drip : font.styles[style][1];
            const px = Math.max(fit(font, +size.value), dripping ? 84 : 0); // the drips disappear below 80 px
            big.textContent = text;
            big.style.fontFamily = `'${family}'`;
            big.style.fontSize = px + 'px';
            big.style.color = color || (light ? '#0a0c0b' : font.color);
            big.classList.toggle('light', light);
            row.querySelector('.glyphs').style.fontFamily = `'${family}'`;
            drip?.setAttribute('aria-pressed', String(dripping));
            buttons.forEach((b, i) => {
                b.text.textContent = text;
                b.setAttribute('aria-pressed', String(i === style));
            });
            const lost = [...new Set(text)].filter(c => c !== ' ' && !has.has(c));
            missing.hidden = !lost.length;
            missing.textContent = lost.length ? `${t('fonts.missing')} ${lost.join(' ')}` : '';
        };
        return draw;
    });
    const drawAll = () => {
        sizeOut.textContent = size.value + ' px';
        rows.forEach(draw => draw());
    };

    input.addEventListener('input', drawAll);
    size.addEventListener('input', drawAll);
    document.querySelectorAll('[data-sample]').forEach(b => b.addEventListener('click', () => {
        const key = b.dataset.sample;
        input.value = key === 'name' ? '' : key === 'numbers' ? '0123456789' : t('fonts.sample.' + key);
        drawAll();
    }));
    document.querySelectorAll('.bench-colors button').forEach(b => b.addEventListener('click', () => {
        color = b.dataset.color;
        document.querySelectorAll('.bench-colors button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        drawAll();
    }));
    $('.bench-light').addEventListener('click', e => {
        light = !light;
        e.currentTarget.setAttribute('aria-pressed', String(light));
        drawAll();
    });
    document.addEventListener('langchange', drawAll);
    if (innerWidth < 720) size.value = 54;
    drawAll();
})();
