// Runs the cursor effects: small live demos on playground.html, and one of choice over every page.
// Only the playground has the lab, so everything that belongs to it checks for it first.
import { cursors, arrow } from './cursors.js';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');
const vars = { text: '--text', bg: '--bg', acc: '--acc', soft: '--soft', field: '--field', dim: '--dim', wash: '--wash', onAcc: '--bg' };
function colours(host) {
  const s = document.createElement('i'), C = {}; host.append(s);
  for (const k in vars) { s.style.color = `var(${vars[k]})`; C[k] = getComputedStyle(s).color; }
  s.remove(); return C;
}
let C = colours(document.body);
const CBlue = colours($('contact')), CPaper = colours(document.querySelector('.sheet') || document.body); // the paper stays white in dark mode

const fresh = () => ({ x: 0, y: 0, vx: 0, vy: 0, t: 0, dt: 0, w: 0, h: 0, down: false, click: false, m: {}, past: [], C, at });
function at(ago) {
  const p = this.past, want = this.t - ago;
  for (let i = p.length - 1; i > 0; i--) if (p[i - 1].t <= want) { const a = p[i - 1], b = p[i], k = (want - a.t) / (b.t - a.t || 1); return k >= 1 ? b : { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; }
  return p[0] || this;
}
function advance(s, x, y, down, dt) {
  s.dt = dt; s.t += dt; s.vx = (x - s.x) / dt; s.vy = (y - s.y) / dt; s.x = x; s.y = y;
  s.click = down && !s.down; s.down = down;
  s.past.push({ x, y, t: s.t }); while (s.past.length > 2 && s.past[1].t < s.t - 1.2) s.past.shift();
}
function paint(cv, s, fx, demo) {
  const g = cv.getContext('2d'), r = Math.min(devicePixelRatio, 2);
  if (cv.width !== Math.round(s.w * r) || cv.height !== Math.round(s.h * r)) { cv.width = Math.round(s.w * r); cv.height = Math.round(s.h * r); }
  g.setTransform(r, 0, 0, r, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, s.w, s.h);
  s.bare = fx.bare; g.save(); if (!demo && fx.over) fx.over(g, s); else fx.draw(g, s); g.restore();
  if (demo && !s.bare) arrow(g, s.x, s.y);
}

/* The lab */
const lab = $('lab');
if (lab) $('cells').innerHTML = cursors.map((c, i) => `<li><canvas aria-hidden="true"></canvas>${c.page ? `<button type="button" data-i="${i}" aria-pressed="false"><span>${c.name}</span></button>` : `<p>${c.name}</p>`}</li>`).join('');
const cells = [...(lab ? $('cells').children : [])].map((li, i) => {
  const cell = { fx: cursors[i], cv: li.firstChild, s: fresh(), seen: false, ptr: null, go: i * .73 };
  const put = e => { const r = cell.cv.getBoundingClientRect(); cell.ptr = { x: e.clientX - r.left, y: e.clientY - r.top, down: e.buttons > 0 }; run(); };
  const off = () => { cell.ptr = null; };
  for (const n of ['pointerdown', 'pointermove', 'pointerup']) cell.cv.addEventListener(n, put);
  cell.cv.addEventListener('pointerleave', off); cell.cv.addEventListener('pointercancel', off);
  return cell;
});
const wander = (t, w, h) => [w * (.5 + .32 * Math.sin(t * 1.5)), h * (.48 + .28 * Math.sin(t * 2.2 + 1))];
let playing = !calm.matches, raf = 0, last = 0;
function drawCell(c, dt) {
  const s = c.s; s.C = C;
  let x, y, down;
  if (c.ptr) ({ x, y, down } = c.ptr); else { if (playing) c.go += dt; [x, y, down] = (c.fx.path || wander)(c.go, s.w, s.h); }
  if (!s.past.length) { s.x = x; s.y = y; }
  advance(s, x, y, !!down, dt); paint(c.cv, s, c.fx, true);
}
function loop(now) {
  raf = 0; const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now;
  let any = false;
  for (const c of cells) if (c.seen && c.s.w && (playing || c.ptr)) { drawCell(c, dt); any = true; }
  if (any) raf = requestAnimationFrame(loop);
}
function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
const poster = c => { if (!c.s.w) return; c.s.m = {}; c.s.past = []; const p = playing; playing = true; for (let i = 0; i < 40; i++) drawCell(c, .016); playing = p; };
const eye = new IntersectionObserver(es => { for (const e of es) cells.find(c => c.cv === e.target).seen = e.isIntersecting; run(); });
const size = new ResizeObserver(es => { for (const e of es) { const c = cells.find(c => c.cv === e.target); c.s.w = e.contentRect.width; c.s.h = e.contentRect.height; if (!playing) poster(c); } run(); });
for (const c of cells) { eye.observe(c.cv); size.observe(c.cv); }
const label = () => { $('play').textContent = playing ? 'Pause demos' : 'Play demos'; };
if (lab) { $('play').onclick = () => { playing = !playing; label(); run(); }; label(); }
document.fonts.ready.then(() => { if (!playing) cells.forEach(poster); });

// The small link or button under the pointer, measured every frame because buttons move and pages scroll
function box() {
  const r = page.el?.getBoundingClientRect(); if (!r || r.width > 420 || r.height > 90) return null;
  const near = pt.x > r.left - 8 && pt.x < r.right + 8 && pt.y > r.top - 8 && pt.y < r.bottom + 8;
  return near ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height } : null;
}
function lens(o) {
  over.style.backdropFilter = o ? 'invert(1) grayscale(1)' : ''; over.style.clipPath = o ? `circle(${o.r}px at ${o.x}px ${o.y}px)` : '';
}

/* One effect over the whole page. The real pointer hides only for effects that replace it. */
const over = $('trail'), page = fresh(), pt = { x: 0, y: 0, down: false };
let chosen = null, pageRaf = 0, pageLast = 0, until = 0, blue = false, paper = false;
function choose(i, save) {
  chosen = i; page.m = {}; page.past = []; page.lens = null; lens(null); over.getContext('2d').clearRect(0, 0, over.width, over.height);
  for (const b of document.querySelectorAll('#cells button')) b.setAttribute('aria-pressed', +b.dataset.i === i);
  document.documentElement.classList.remove('bare');
  if (lab) $('plain').disabled = i === null;
  if (lab) $('using').textContent = i === null ? 'You’re using the normal cursor.' : `You’re using ${cursors[i].name.toLowerCase()}.`;
  if (save) try { localStorage.setItem('cursor-choice', i === null ? 'none' : cursors[i].name); } catch {}
}
lab?.addEventListener('click', e => { const b = e.target.closest('#cells button'); if (b && mouse.matches) choose(+b.dataset.i === chosen ? null : +b.dataset.i, true); });
if (lab) $('plain').onclick = () => choose(null, true);
function pageLoop(now) {
  pageRaf = 0;
  const dt = Math.min(.05, Math.max(.001, (now - pageLast) / 1000)); pageLast = now;
  if (chosen === null || !page.w) return;
  if (!page.past.length) { page.x = pt.x; page.y = pt.y; }
  page.C = blue ? CBlue : paper ? CPaper : C; page.box = box(); advance(page, pt.x, pt.y, pt.down, dt); paint(over, page, cursors[chosen], false); if (page.lens) lens(page.lens);
  if (now < until) pageRaf = requestAnimationFrame(pageLoop);
}
const wakePage = () => { until = performance.now() + 2000; if (!pageRaf) { pageLast = performance.now(); pageRaf = requestAnimationFrame(pageLoop); } };
const track = e => {
  if (e.pointerType !== 'mouse' || chosen === null) return;
  // Demos have their own cursor, so the page effect steps aside there
  const demo = !!e.target.closest?.('#cells canvas,#me');
  over.style.opacity = +!demo; page.el = e.target.closest?.('a,button,summary,label'); page.hot = !!page.el;
  document.documentElement.classList.toggle('bare', !!cursors[chosen].bare && !demo);
  blue = !!e.target.closest?.('#contact,footer'); paper = !!e.target.closest?.('.sheet,#sheet9'); pt.x = e.clientX; pt.y = e.clientY; pt.down = e.buttons > 0; wakePage();
};
for (const n of ['pointermove', 'pointerdown', 'pointerup']) addEventListener(n, track, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { over.style.opacity = 0; });
addEventListener('scroll', () => { if (page.el && chosen !== null) wakePage(); }, { passive: true });
new ResizeObserver(() => { page.w = over.clientWidth; page.h = over.clientHeight; }).observe(over);
// An open project or the resume sits in the browser's top layer, so the effect joins it and goes back on top each time
const raise = () => { try { if (over.matches(':popover-open')) over.hidePopover(); over.showPopover(); } catch {} };
for (const box of document.querySelectorAll('dialog')) new MutationObserver(raise).observe(box, { attributes: true, attributeFilter: ['open'] });
$('proof')?.addEventListener('toggle', e => { if (e.newState === 'open') raise(); }); // the same for the list behind a skill
raise();

/* The cursor kept from the last visit, or Line trail. It is changed or turned off on the playground */
let saved; try { saved = localStorage.getItem('cursor-choice'); } catch {}
const start = cursors.findIndex(c => c.page && c.name === (saved || (calm.matches ? '' : 'Line trail')));
choose(start < 0 ? null : start);

const theme = () => { C = colours(document.body); if (!playing) cells.forEach(poster); };
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });

/* Blue ink spreads over a skill from where the mouse comes in, like on the hero buttons */
document.getElementById('skillset')?.addEventListener('pointerover', e => {
  const li = e.target.closest('.tag'); if (!li || li.contains(e.relatedTarget)) return;
  const r = li.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  li.style.setProperty('--x', x + 'px'); li.style.setProperty('--y', y + 'px'); li.style.setProperty('--reach', Math.ceil(Math.hypot(Math.max(x, r.width - x), r.height)) + 4 + 'px'); // just far enough to fill this tag
});

/* Two effects used where they help: magnetic buttons, and a View label beside the cursor on projects and design pieces */
if (mouse.matches && !calm.matches) {
  for (const b of document.querySelectorAll('.words1 .btn,header .btn,#knock,form .btn')) {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(), t = b.style.translate.split(' ').map(parseFloat); b.style.translate = `${(e.clientX - r.left + (t[0] || 0) - r.width / 2) * .25}px ${(e.clientY - r.top + (t[1] || 0) - r.height / 2) * .35}px`; });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  }
  const tag = $('view');
  const hide = () => tag.classList.remove('on');
  for (const el of document.querySelectorAll('#grid,#dgroups')) {
    el.addEventListener('pointermove', e => { tag.classList.toggle('on', !!e.target.closest('.cover,.look')); tag.style.translate = `${e.clientX}px ${e.clientY}px`; });
    el.addEventListener('pointerleave', hide); el.addEventListener('click', hide);
  }
  addEventListener('scroll', hide, { passive: true });
}
