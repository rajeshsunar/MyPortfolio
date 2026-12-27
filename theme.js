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
  document.addEventListener('click', e => {
    if (!e.target.closest?.('#theme')) return;
    root.dataset.mode = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme-choice', root.dataset.mode); } catch {}
  });
  new MutationObserver(changed).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
  dark.addEventListener('change', changed);
  document.addEventListener('DOMContentLoaded', label);
}
