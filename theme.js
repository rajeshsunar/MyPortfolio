// Light and dark mode. Runs first and on its own, so nothing else on the page can break it.
// The visitor's choice goes in data-mode. data-theme belongs to whatever site is showing this page.
{
  const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.mode || root.dataset.theme || (dark.matches ? 'dark' : 'light');
  try { const saved = localStorage.getItem('theme-choice'); if (saved === 'dark' || saved === 'light') root.dataset.mode = saved; } catch {}
  const label = () => {
    const b = document.getElementById('theme'), next = current() === 'dark' ? 'light' : 'dark';
    if (b) b.textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
  };
  // Colours must change at once: a fading colour can get stuck on its old value
  let t;
  const changed = () => { root.classList.add('switching'); clearTimeout(t); t = setTimeout(() => root.classList.remove('switching'), 80); label(); };
  const swap = () => {
    root.dataset.mode = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme-choice', root.dataset.mode); } catch {}
  };
  // The new colours spread from the button like ink on paper. Without support, or with reduced motion, they just change.
  const INK = 850; // ms
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let latest;
  function ink(button) {
    const b = button.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    root.classList.add('inking');
    let view; try { view = latest = document.startViewTransition(swap); } catch { root.classList.remove('inking'); return swap(); }
    view.ready.then(() => root.animate({ clipPath: blot(x, y) }, { duration: INK, easing: 'linear', fill: 'both', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    view.finished.catch(() => {}).then(() => { if (view === latest) root.classList.remove('inking'); });
  }
  // One outline per step. Every direction runs at its own speed, so the edge gets lobes and fingers, different each time
  function blot(x, y) {
    const POINTS = 200, STEPS = 14, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const waves = [[3, .3], [5, .25], [9, .2], [16, .15], [29, .1]].map(([n, size]) => ({ n, size, at: Math.random() * 7, drift: (Math.random() - .5) * 1.6 }));
    return Array.from({ length: STEPS + 1 }, (_, s) => {
      const t = s / STEPS, grow = t * t * (1.9 - .9 * t);
      return `polygon(${Array.from({ length: POINTS }, (_, i) => {
        const a = i / POINTS * Math.PI * 2, rough = waves.reduce((v, w) => v + w.size * Math.sin(a * w.n + w.at + w.drift * t), 0); // -1 to 1
        const r = far * 1.5 * grow * (.84 + .16 * rough) + 4 * Math.min(1, t * 9); // the slowest direction still ends past the corner
        return `${(x + Math.cos(a) * r).toFixed(1)}px ${(y + Math.sin(a) * r).toFixed(1)}px`;
      }).join()})`;
    });
  }
  document.addEventListener('click', e => {
    const button = e.target.closest?.('#theme'); if (!button) return;
    if (document.startViewTransition && !calm.matches) ink(button); else swap();
  });
  new MutationObserver(changed).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
  dark.addEventListener('change', changed);
  document.addEventListener('DOMContentLoaded', label);
}
