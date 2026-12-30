# Cardemir design language

For AI assistants and developers who build something in the Cardemir style.
Version 1.3, December 2026. Owner: Eren Aygen. Matches Brand Guidelines 1.3.

**How to use this file:** read the rules, paste the CSS from section 9, start from the HTML in section 10, follow the steps in section 11, then go through the checklist in section 13. When a rule and your own taste disagree, the rule wins. When this file does not cover something, ask Eren instead of inventing a new style.

Live example: https://ernygen.github.io/cardemir/
Assets (logos and fonts) load from that address, so the CSS works anywhere. For a finished project, copy them into the project.

---

## 1. The idea

*Demir* is Turkish for iron. **CAR changes, DEMIR stays.** The second half of the logo is always iron grey. The first half always takes the colour of the field: red in F1, white on dark and maroon on light in Sport (its crest has a star between the wings of the phoenix: do not leave it out), yellow in Design.

The look: dark, quiet, precise, cut from iron. One accent colour at a time, straight cuts instead of round corners, and a painted hand, Cardy, where a person's name is shown large.

## 2. Pick the field first

Every page or product belongs to one field. The logo and the accent always change together.

| Field | Use it for | Logo file | Accent |
|---|---|---|---|
| Main | Home page, anything that spans fields | `cardemir.svg` | `#8fd3c7` mint |
| Code | Websites, tools, repositories, games | `code.svg` | `#8fd3c7` mint |
| F1 | F1 projects, liveries, community racing | `f1.svg` | `#e10600` red, second colour `#3f7dff` blue |
| Sport | Football kits and all other sports | `sport.svg` | `#ffffff` white, with maroon `#7a0c14` and green `#0c4424` |
| Design | Brand, graphics, interfaces | `design.svg` | `#ffd23f` yellow |
| Art | Drawing, lettering, handmade work | `art.svg` | `#ffd23f` yellow |

Logos are at `https://ernygen.github.io/cardemir/images/brand/<file>`. The small C tile is at `https://ernygen.github.io/cardemir/images/cardemir-tile.svg`.

Not sure? Use Main. Never show two accents on one page, except on a page that lists the fields.

## 3. Colour

| Name | Hex | Role |
|---|---|---|
| Ink | `#0a0c0b` | Page background |
| Text | `#eef4f1` | Reading text and large names on ink |
| Iron | `#b9c3c9` | Secondary text, menu, DEMIR in the logo |
| Mint | `#8fd3c7` | Main accent |
| Border | `rgba(143, 211, 199, 0.18)` | Thin lines around panels and cards |
| Form border | `#6f8a84` | Borders of input fields, 5.2:1 on ink. Not for text |
| Small red | `#ff4a3d` | Small red text on ink, 5.8:1. On white only for large text, 3.3:1 |
| Soft red | `#ff8a80` | Errors and decreases on ink, 8.5:1. Never on white |
| Blue | `#3f7dff` | Increases in every field, and the second colour of F1. 5.2:1 on ink |
| Panel | `rgba(10, 14, 13, 0.82)` | Panel background |

- Dark is the default. Only make a light version when asked: white background, dark mint `#0f5e52` for mint, dark iron `#434c52` for iron, and the light version of the logo from Eren.
- The accent is for titles, short lines, the active menu item and the main button. Not for paragraphs.
- `#e10600` is too dark for small text on ink (3.9:1). Use it for lines and large titles, and `#ff4a3d` for small labels.
- Maroon and green are too dark for any text on ink. Use them as fills and stripes.
- Text on a mint, yellow or white button is ink. Text on a red button is white.

## 4. Type

| Role | Font | Size | Notes |
|---|---|---|---|
| Page title | Cardemir | 40 px | Accent colour, sentence case |
| Section title | Cardemir | 28 px | |
| Titles on a phone | Cardemir Condensed | 32 and 26 px | At 480 px wide and below |
| Card titles | Bahnschrift, then Barlow, 600 | 19 px | |
| Reading text | Bahnschrift, then Barlow, 400 | 16 px, line height 1.5 | Lines up to 68 characters, from the left |
| Numbers, tables, tags | Cardemir Timing | 20 px | Every digit, plus and minus has the same width |
| Tags in the Code field | Cardemir Pixel | 18 px | Only in Code. Only 18, 36, 54 px |
| Large names of people | Cardy | 56 px, on a phone 42 px | The whole name, in the text colour. Never below 40 px |
| Names in text and tables | Bahnschrift, then Barlow | Size of the text around it | No special font |
| "Eren Aygen" in the footer | Aygen Hand | 29 px | Nowhere else |
| Icons | Cardemir Symbols | 24 px and up | See section 8 |
| Display words | Cardy | 40 px and up | Design and Art, and large names of people in every field |

- Aygen Hand is Eren's handwriting. Only for "Eren Aygen" in the footer, never all capitals, never for other names, titles, paragraphs or buttons. Do not add `letter-spacing`: the spacing is built into the font, and `letter-spacing` breaks it.
- Cardy draws its own underline under the last word of a line, when that word has four or more letters and ends in y: "Pierre Gasly" gets one, "Johnny Herbert" does not. To switch it off: `font-variant-ligatures: no-contextual;`.
- One display font per field. The one exception: large names of people are in Cardy in every field. Cardy Akan and Aygen Print are for special work only.
- Reading first: Cardemir, Cardy and Aygen Hand are for titles, names, numbers and labels, never for paragraphs. Paragraphs are left-aligned, 16 px or larger, line height 1.5, without italics or long runs of capitals. This helps every reader, and readers with dyslexia most.
- Bahnschrift comes with Windows and may not be hosted. Never add it as a web font. Barlow takes over where it is missing.
- Do not bring in other fonts. No Inter, no Roboto, no system serif.

## 5. Shape

- **Cut corners, always top left and bottom right**, at 45 degrees. Never all four, never the other two.
- Cut sizes: panel 26 px, card or picture 16 px, button 9 px, tag 6 px.
- No round corners. No pills, no circles around icons. The only exception is an app icon that the phone rounds itself: deliver that one as a full square.
- Lines under titles are short: 60 px wide, 2 px high, accent colour. In Sport: 72 px wide, 3 px high, maroon, white and green.
- The line under the active menu item is 3 px high with slanted ends.

## 6. Layout

- **Fixed header, 60 px:** field logo left, menu in the middle, language switch right. The menu folds behind a button at the width where it no longer fits: 960 px for up to six items, wider for more.
- **Home page:** main logo in a panel, a strip with the five field marks, three highlights, about, contact. Keep it short, the rest has its own page.
- **Field page:** one panel, title, one sentence of introduction, then the work in a grid. Three columns, two or one on a phone.
- Content width 992 px. A gallery with one large picture may use up to 1480 px.
- Footer: the handwritten Cardemir, a dash, and "Eren Aygen" in Aygen Hand.
- Paragraphs start on the left. Only a title, and one sentence of introduction under it, may be centred.
- Dutch, English and Turkish are all first class. Set `lang` correctly, because Turkish needs its own capital İ. Do not use `text-transform: uppercase`.

## 7. Motion and tone

- Fades and slides of 0.2 to 0.3 seconds. Nothing bounces or loops.
- A moving background belongs on a home page only. Cap it at 30 frames per second, and stop it when the tab is hidden, the window loses focus or it is out of view.
- Respect `prefers-reduced-motion`.
- Write short, plain sentences. No slogans, no exclamation marks, no emoji in the interface.

## 8. Data and symbols

**A person on top:** the name large in Cardy (`.name`), the team or role under it in the reading font, the numbers beside it in Cardemir Timing.

**Tables:** words left, numbers right. First place gets a box filled with the accent colour. A wide table scrolls inside its own frame, the page never scrolls sideways.

**Up and down:** increase is `#3f7dff`, decrease is `#ff8a80`, always with ▲ ▼ or + −, never by colour alone. These two colours are allowed in every field. They are the one exception to "one accent per page".

**Data keeps its own colours.** Colours of teams and products are data and need not match the brand.

**Charts:** thin horizontal lines only. When two lines share a colour, the second one is dashed.

**Symbols:** use Cardemir Symbols instead of emoji. Type the letter, get the symbol: `a` car, `b` flag, `c` Cardemir C, `d` down, `e` mail, `f` football, `g` controller, `k` helmet, `l` tyre, `n` new window, `o` code, `p` spray can, `r` play, `s` stopwatch, `u` trophy, `y` lightning. Always put a word next to it, or give it a label for screen readers. The `c` is the brand mark and is missing from the public font: use the logo file.

```html
<span class="symbol" aria-hidden="true">u</span> Trophies
<span class="symbol" role="img" aria-label="Fastest lap">s</span>
```

## 9. Ready CSS

```css
/* Cardemir design language 1.3 */
@font-face { font-family: 'Aygen Hand'; src: url('https://ernygen.github.io/cardemir/fonts/AygenHand-Regular.woff2?v=1.3') format('woff2'); font-display: swap; size-adjust: 150%; ascent-override: 66%; descent-override: 34%; }
@font-face { font-family: 'Cardemir Pixel'; src: url('https://ernygen.github.io/cardemir/fonts/CardemirPixel-Regular.woff2?v=1.3') format('woff2'); font-display: swap; }
@font-face { font-family: 'Cardemir'; src: url('https://ernygen.github.io/cardemir/fonts/Cardemir-Regular.woff2?v=1.3') format('woff2'); font-display: swap; }
@font-face { font-family: 'Cardemir Symbols'; src: url('https://ernygen.github.io/cardemir/fonts/Cardemir-Symbols.woff2?v=1.4') format('woff2'); font-display: block; }
@font-face { font-family: 'Cardemir Condensed'; src: url('https://ernygen.github.io/cardemir/fonts/Cardemir-Condensed.woff2?v=1.3') format('woff2'); font-display: swap; }
@font-face { font-family: 'Cardemir Timing'; src: url('https://ernygen.github.io/cardemir/fonts/Cardemir-Timing.woff2?v=1.3') format('woff2'); font-display: swap; }
@font-face { font-family: 'Cardy'; src: url('https://ernygen.github.io/cardemir/fonts/Cardy-Regular.woff2?v=1.3') format('woff2'); font-display: swap; }
@font-face { font-family: 'Barlow'; font-weight: 400; src: url('https://ernygen.github.io/cardemir/fonts/barlow-latin-400-normal.woff2?v=1.3') format('woff2'); font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC; }
@font-face { font-family: 'Barlow'; font-weight: 400; src: url('https://ernygen.github.io/cardemir/fonts/barlow-latin-ext-400-normal.woff2?v=1.3') format('woff2'); font-display: swap; unicode-range: U+0100-0130, U+0132-0151, U+0154-02AF; }
@font-face { font-family: 'Barlow'; font-weight: 600; src: url('https://ernygen.github.io/cardemir/fonts/barlow-latin-600-normal.woff2?v=1.3') format('woff2'); font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC; }
@font-face { font-family: 'Barlow'; font-weight: 600; src: url('https://ernygen.github.io/cardemir/fonts/barlow-latin-ext-600-normal.woff2?v=1.3') format('woff2'); font-display: swap; unicode-range: U+0100-0130, U+0132-0151, U+0154-02AF; }

:root {
    --ink: #0a0c0b;
    --text: #eef4f1;
    --iron: #b9c3c9;
    --mint: #8fd3c7;
    --panel: rgba(10, 14, 13, 0.82);
    --border: rgba(143, 211, 199, 0.18);
    --font-title: 'Cardemir', sans-serif;
    --font-hand: 'Aygen Hand', cursive;
    --font-num: 'Cardemir Timing', Bahnschrift, 'Barlow', sans-serif;
    --up: #3f7dff;
    --down: #ff8a80;
    --font-body: Bahnschrift, 'Barlow', sans-serif;
    --font-pixel: 'Cardemir Pixel', Bahnschrift, 'Barlow', sans-serif;
}

/* The field sets the accent: <body data-field="f1"> */
body { --accent: var(--mint); --accent-small: var(--accent); --on-accent: var(--ink); }
body[data-field="f1"] { --accent: #e10600; --accent-small: #ff4a3d; --on-accent: #ffffff; }
body[data-field="sport"] { --accent: #ffffff; --title-line: linear-gradient(90deg, #7a0c14 33.3%, #ffffff 33.3% 66.6%, #0c4424 66.6%); }
body[data-field="design"],
body[data-field="art"] { --accent: #ffd23f; }

*, *::before, *::after { box-sizing: border-box; }

body {
    margin: 0;
    padding: 84px 16px 40px;
    background: var(--ink);
    color: var(--text);
    font: 400 1rem/1.5 var(--font-body);
}

h1, h2, h3, p { margin: 0; }
img { max-width: 100%; }
a { color: var(--accent-small); }
:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }

/* Cut corners: top left and bottom right */
.panel, .card, .card > img, .button, .tags li { border-radius: var(--cut) 0; corner-shape: bevel; }
@supports not (corner-shape: bevel) {
    .panel, .card, .card > img, .button, .tags li {
        border-radius: 0;
        clip-path: polygon(var(--cut) 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%, 0 var(--cut));
    }
}

/* Header */
.header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 18px;
    height: 60px;
    padding: 0 20px;
    background: rgba(10, 12, 11, 0.96);
    border-bottom: 1px solid var(--border);
}
.header .logo { flex: none; width: 142px; }
.header .logo img { display: block; width: 100%; max-height: 44px; object-fit: contain; object-position: left; }
.menu { display: flex; gap: 4px; margin: 0 auto; }
.menu a {
    position: relative;
    padding: 19px 11px;
    color: var(--iron);
    line-height: 22px;
    text-decoration: none;
    white-space: nowrap;
}
.menu a::after {
    content: '';
    position: absolute;
    inset: auto 11px 11px;
    height: 3px;
    background: var(--accent);
    clip-path: polygon(3px 0, 100% 0, calc(100% - 3px) 100%, 0 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s ease;
}
.menu a:hover, .menu a[aria-current] { color: var(--text); }
.menu a:hover::after, .menu a[aria-current]::after { transform: none; }
.menu-button { display: none; }
/* Up to six menu items. With more, raise 960px to the width where the menu stops fitting. */
@media (max-width: 960px) {
    .menu-button { display: block; margin-left: auto; padding: 10px 0 10px 16px; border: 0; background: none; color: var(--text); font: inherit; cursor: pointer; }
    .menu { position: absolute; inset: 100% 0 auto; display: none; margin: 0; padding: 6px 20px 18px; background: var(--ink); border-bottom: 1px solid var(--border); }
    .header.open .menu { display: grid; }
    .menu a { padding: 11px 0; }
    .menu a::after { inset: auto auto 6px 0; width: 48px; }
}

/* Panel, title, grid, card */
.panel {
    --cut: 26px;
    width: 100%;
    max-width: 992px;
    margin: 0 auto 24px;
    padding: 2.2rem;
    background: var(--panel);
    border: 1px solid var(--border);
}
.title {
    margin-bottom: 14px;
    padding-bottom: 12px;
    color: var(--accent);
    font: 400 2.5rem/1.2 var(--font-title);
    text-align: center;
    background: linear-gradient(var(--accent), var(--accent)) center bottom / 60px 2px no-repeat;
}
body[data-field="sport"] .title { background: var(--title-line) center bottom / 72px 3px no-repeat; }
h2.title { font-size: 1.75rem; }
@media (max-width: 480px) {
    .title { font: 400 2rem/1.2 'Cardemir Condensed', sans-serif; }
    h2.title { font-size: 1.625rem; }
}
/* .intro: one sentence. Longer text goes in .text, from the left. */
.text { max-width: 68ch; margin-bottom: 1em; }
/* Large name of a person. The whole name, in the text colour. */
.name { color: var(--text); font: 400 3.5rem/1.1 'Cardy', sans-serif; }
@media (max-width: 480px) { .name { font-size: 2.6rem; } }
.intro { max-width: 68ch; margin: 0 auto 24px; color: var(--iron); text-align: center; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 16px; }
.card {
    --cut: 16px;
    padding: 18px;
    border: 1px solid var(--border);
    transition: border-color 0.2s ease;
}
.card:hover { border-color: var(--accent); }
.card > img { display: block; width: 100%; aspect-ratio: 16 / 10; margin-bottom: 14px; object-fit: cover; }
.card h3 { font: 600 1.2rem/1.25 var(--font-body); }
.card p { margin-top: 4px; color: var(--iron); }

/* Tags: Cardemir Timing. Only Code uses the pixel font, at 18 px or a multiple */
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 0; padding: 0; list-style: none; }
.tags li {
    --cut: 6px;
    padding: 2px 10px;
    border: 1px solid var(--border);
    color: var(--accent-small);
    font: 400 20px/1.2 var(--font-num);
}
body[data-field="code"] .tags li { font: 400 18px/1.2 var(--font-pixel); }

.symbol { display: inline-block; font: 400 1.5rem/1 'Cardemir Symbols'; vertical-align: -0.15em; }

/* Button */
.button {
    --cut: 9px;
    display: inline-block;
    padding: 10px 20px;
    border: 1px solid var(--accent);
    background: none;
    color: var(--accent-small);
    font: 600 1rem/1.4 var(--font-body);
    text-decoration: none;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
}
.button:hover, .button:focus-visible, .button.primary { background: var(--accent); color: var(--on-accent); }

/* Form */
.field { display: grid; gap: 6px; max-width: 480px; margin: 0 auto 16px; }
.field label { font-weight: 600; }
.field input, .field select, .field textarea { width: 100%; padding: 11px 14px; border: 1px solid #6f8a84; border-radius: 0; background: var(--ink); color: var(--text); font: inherit; }
.field small { color: var(--iron); font-size: 0.875rem; }
.field .error { color: #ff8a80; }

/* Table: words left, numbers right */
.table { overflow-x: auto; }
.table table { width: 100%; border-collapse: collapse; }
.table th { padding: 8px 14px 8px 0; border-bottom: 2px solid var(--accent); font-weight: 600; text-align: left; }
.table td { padding: 10px 14px 10px 0; border-bottom: 1px solid var(--border); }
.table .number { font: 400 20px/1.2 var(--font-num); text-align: right; }
.table .first { --cut: 5px; padding: 2px 8px; background: var(--accent); color: var(--on-accent); clip-path: polygon(var(--cut) 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%, 0 var(--cut)); }
.up { color: var(--up); }
.down { color: var(--down); }

.notice { max-width: 68ch; margin: 24px auto 0; color: var(--iron); font-size: 0.875rem; text-align: center; }
.footer { padding: 16px; color: var(--iron); font: 400 1.8rem/1.4 var(--font-hand); text-align: center; }

@media (max-width: 480px) { .panel { padding: 1.4rem; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

## 10. Starting page

Change `data-field`, the logo file and the active menu item together.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Cardemir | Projects</title>
    <link rel="icon" href="https://ernygen.github.io/cardemir/images/cardemir-tile.svg">
    <link rel="stylesheet" href="cardemir.css">
</head>
<body data-field="code">
<header class="header">
    <a class="logo" href="/" aria-label="Cardemir"><img src="https://ernygen.github.io/cardemir/images/brand/code.svg" alt=""></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav class="menu" id="menu" aria-label="Main">
        <a href="#" aria-current="page">Projects</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
    </nav>
</header>
<main>
    <section class="panel">
        <h1 class="title">Projects</h1>
        <p class="intro">Tools and websites, built from scratch.</p>
        <div class="grid">
            <article class="card">
                <h3>Race calendar</h3>
                <p>Every session in your own time zone.</p>
                <ul class="tags"><li>2026</li><li>JavaScript</li></ul>
            </article>
            <article class="card">
                <h3>Lap timer</h3>
                <p>One button, one clock, a list of laps.</p>
                <ul class="tags"><li>2026</li><li>PHP</li></ul>
            </article>
        </div>
        <p style="margin-top: 24px; text-align: center"><a class="button" href="#">Get in touch</a></p>
    </section>
</main>
<footer class="footer">Eren Aygen</footer>
<script>
    const header = document.querySelector('.header'), button = document.querySelector('.menu-button');
    button.addEventListener('click', () => button.setAttribute('aria-expanded', String(header.classList.toggle('open'))));
</script>
</body>
</html>
```

## 11. How to build a website

**Step 1. Find out what it is.** Look in the request and the files first. Ask only what is still missing, in one message, at most four questions:
1. What is the site for, and who uses it?
2. Which pages does it need?
3. Which languages? Default: Dutch, English and Turkish for a public site, one language for a tool.
4. Is there existing code or a required technology? Default: plain HTML, CSS and JavaScript, or PHP and MySQL when data must be stored.

Do not ask about colours, fonts or style. This file has already decided those.

**Step 2. Choose the field** from section 2 and say in one sentence why. A website or tool about F1 is F1, not Code: the subject wins over the technique.

**Step 3. Plan the pages.** One page has one job. Use these recipes, top to bottom:

| Page | Build it like this |
|---|---|
| Home | Panel with logo, one sentence and one button. Strip of links. Three highlights. About. Contact |
| Overview | Title, one sentence, filters if there are more than 8 items, grid of cards |
| Detail | Title, large picture, short text, tags, facts, link back to the overview |
| Gallery | One large picture, its facts beside it, small pictures to choose from |
| Form | Title, one sentence, one column of fields, one main button |
| Dashboard | Title, the most important number or table first, then the rest. Tables over decoration |
| Sign in | Small panel, two fields, one button, no menu |
| Error or empty | Say what happened and give one button that helps |

**Step 4. Build.**
- Write real content. If something is unknown, mark it clearly as `[to fill in]`. Never invent facts, numbers, reviews, partners or people.
- Use `cardemir.css` as it is. Put additions in a separate file and use the variables, not new colour codes.
- Semantic HTML: one `h1`, real buttons and links, a `label` for every field, `alt` text for every picture that means something.
- Design for 390 px and 1280 px. Then check 320 px.
- Pictures in WebP, at the size they are shown, with `width` and `height`, and `loading="lazy"` below the first screen.
- No frameworks, icon packs or libraries unless the project already uses them or clearly needs them.
- Check user input on the server, use prepared statements for the database, and never put passwords or keys in the code.

**Step 5. Look at it.** Open every page in a browser at phone and desktop width, and in every language. Fix what you see, then go through section 13.

**Step 6. Hand it over.** Say what you built, which field you chose, what still says `[to fill in]`, and what you could not test. Do not publish, push or deploy until Eren says so.

**What is fixed, and where you are free**

| Fixed | Free |
|---|---|
| Logo files, colours, fonts, number font | Order of the content and number of pages |
| Cut corners and their sizes | Grid: one to four columns |
| One accent per page | Which picture or number gets the most space |
| Header, short title lines, footer name | New components, built from the same lines, cuts and colours |
| Quiet motion | One special idea per site that fits its subject |

Use that last freedom. A site that only fills in the template is correct but forgettable. The special idea comes from the subject, such as a garage where you step through the cars, not from an effect.

## 12. Do not

**Logo**
- Type it, redraw it or generate it. Use the supplied file.
- Give it a glow, shadow, outline, gradient, rotation or other colours.
- Split or restyle the name in text. It is written "Cardemir".
- Combine the F1 mark with the official Formula 1 logo.
- Show the main logo smaller than 96 px wide. Use the C tile instead.

**Style**
- Round corners, pills, glass effects, neon, purple gradients, drop shadows on text.
- More than one accent on a page.
- Aygen Hand for anything but "Eren Aygen" in the footer.
- Cardy below 40 px, or for names inside text and tables.
- Cardemir Pixel outside the Code field. Inside it, only 18, 36 or 54 px.
- Emoji. Use Cardemir Symbols.
- Soft red for anything but errors and decreases.

**Legal and personal**
- Publish the F1 mark or liveries without this line, in English: *"This project is unofficial and is not associated in any way with the Formula 1 companies. F1, FORMULA ONE and related marks are trade marks of Formula One Licensing B.V."*
- Leave out credit when someone else helped with or made part of the work.
- Reproduce Eren's real signature or initials. "Eren Aygen" in Aygen Hand is fine, it is a font.
- Host Bahnschrift.

## 13. Check before you hand it over

1. Do the logo, the accent and the active menu item belong to the same field?
2. Are the cuts only at the top left and bottom right?
3. Are numbers in Cardemir Timing, and large names in Cardy?
4. Does the page work at 320 px wide without sideways scrolling?
5. Do Turkish letters look right: ğ ş ı İ ç ö ü?
6. Can you reach and see everything with only the Tab key?
7. Is the F1 notice there, if the page shows F1 work?
8. Did you invent a colour, font or shape that is not in this file? Take it out.
