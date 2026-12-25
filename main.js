import { background, constellation } from 'asciify-engine/kit';

/**
 * Asciify Constellation Background Integration
 * Drawn behind #hero's content; follows light and dark, pauses off screen,
 * holds a still frame under reduced motion. cursor: false turns the pointer off.
 */

let bg = null;

export function initAsciify() {
  // If already mounted, return existing handle
  if (bg) return bg;

  const hero = document.querySelector('#hero');
  const copy = document.querySelector('#hero .copy');

  if (!hero) {
    console.warn('[Asciify] #hero element not found.');
    return null;
  }

  try {
    bg = background(hero, {
      preset: constellation,
      clear: copy || undefined,
      palette: '#8fd3c7',
      charset: " CARDEMIR",
      cursor: false,
      cellSize: 11,
      speed: 1,
      opacity: 1,
      mark: 'glyph',
    });

    // Make handle available for inspectability & tests
    window.__asciifyBg = bg;
    return bg;
  } catch (error) {
    console.warn('[Asciify] Initialization failed gracefully:', error);
    return null;
  }
}

export function destroyAsciify() {
  if (bg) {
    bg.destroy();
    bg = null;
    window.__asciifyBg = null;
  }
}

// Lifecycle Management
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAsciify, { once: true });
  } else {
    initAsciify();
  }

  // Only draw while somebody can see it: not in a hidden tab, not once the visitor has clicked over to
  // another window (a game on the next screen needs the graphics card), and not while the hands cover it.
  let away = false, covered = false;
  const sync = () => {
    if (!bg) return;
    if (document.hidden || away || covered) bg.pause();
    else bg.play();
  };
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('blur', () => { away = true; sync(); });
  window.addEventListener('focus', () => { away = false; sync(); });
  document.addEventListener('handscover', e => {
    if (covered === e.detail) return;
    covered = e.detail;
    sync();
  });

  // Respect prefers-reduced-motion dynamically if preference changes
  if (typeof window !== 'undefined' && window.matchMedia) {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', (e) => {
      bg?.update({ reducedMotion: e.matches });
    });
  }

  // Clean up on page unmount / unload
  window.addEventListener('pagehide', destroyAsciify, { once: true });
  window.addEventListener('beforeunload', destroyAsciify, { once: true });
}
