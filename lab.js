// Runs the cursor effects: small live demos in the lab, and one of choice over the whole page.
// design.html has the cursor but no lab, so everything that belongs to the lab checks for it first.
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
let chosen = null, kept = null, pageRaf = 0, pageLast = 0, until = 0, blue = false, paper = false;
function choose(i, save) {
  chosen = i; page.m = {}; page.past = []; page.lens = null; lens(null); over.getContext('2d').clearRect(0, 0, over.width, over.height);
  for (const b of document.querySelectorAll('#cells button')) b.setAttribute('aria-pressed', +b.dataset.i === i);
  for (const b of $('few').children) b.setAttribute('aria-pressed', b.dataset.i === String(i));
  $('now').textContent = i === null ? 'Normal' : cursors[i].name;
  document.documentElement.classList.remove('bare');
  if (lab) $('plain').disabled = i === null;
  if (lab) $('using').textContent = i === null ? 'You’re using the normal cursor.' : `You’re using ${cursors[i].name.toLowerCase()}.`;
  if (save) kept = i;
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
  blue = !!e.target.closest?.('#contact,footer'); paper = !!e.target.closest?.('.sheet'); pt.x = e.clientX; pt.y = e.clientY; pt.down = e.buttons > 0; wakePage();
};
for (const n of ['pointermove', 'pointerdown', 'pointerup']) addEventListener(n, track, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { over.style.opacity = 0; });
addEventListener('scroll', () => { if (page.el && chosen !== null) wakePage(); }, { passive: true });
new ResizeObserver(() => { page.w = over.clientWidth; page.h = over.clientHeight; }).observe(over);
// An open project or the resume sits in the browser's top layer, so the effect joins it and goes back on top each time
const raise = () => { try { if (over.matches(':popover-open')) over.hidePopover(); over.showPopover(); } catch {} };
for (const id of ['project', 'reader']) new MutationObserver(raise).observe($(id), { attributes: true, attributeFilter: ['open'] });
raise();

/* The question: a small card under the menu. Pointing at a name tries it, clicking keeps it. */
const few = ['Crosshair', 'Dot and ring', 'Pixel trail', 'Comet tail', 'Gooey follow', 'Ink brush', 'Sparkles', 'Text ring'].map(n => cursors.findIndex(c => c.name === n));
$('few').innerHTML = [...few, null].map(i => `<button type="button" data-i="${i}">${i === null ? 'Normal cursor' : cursors[i].name}</button>`).join('');
const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
const saved = read('cursor-choice'), start = cursors.findIndex(c => c.page && c.name === (saved || (calm.matches ? '' : 'Crosshair')));
choose(start < 0 ? null : start);
kept = chosen; let closing;
const pick = b => b.dataset.i === 'null' ? null : +b.dataset.i;
function ask(open) {
  clearTimeout(closing); $('ask').classList.toggle('on', open); $('ask').inert = !open; $('change').setAttribute('aria-expanded', open);
  if (!open) { if (chosen !== kept) choose(kept); try { localStorage.setItem('cursor-asked', '1'); } catch {} } else kept = chosen;
}
$('change').onclick = () => ask(!$('ask').classList.contains('on'));
$('few').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && pick(b) !== chosen) choose(pick(b)); });
$('few').addEventListener('pointerleave', () => { if (chosen !== kept) choose(kept); });
$('few').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { kept = pick(b); choose(kept, true); ask(false); } });
$('all').onclick = $('noask').onclick = () => ask(false);
$('ask').addEventListener('pointerenter', () => clearTimeout(closing));
$('ask').addEventListener('focusin', () => clearTimeout(closing));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('ask').classList.contains('on')) { const back = $('ask').contains(document.activeElement); ask(false); if (back) $('change').focus(); } });
addEventListener('pointerdown', e => { if ($('ask').classList.contains('on') && !e.target.closest('#ask,#change')) ask(false); });
// Ask once, a moment after the visitor starts moving, and leave quietly if ignored
if (mouse.matches && !saved && !read('cursor-asked')) addEventListener('pointermove', () => setTimeout(() => {
  if ($('project').open || $('ask').classList.contains('on') || read('cursor-choice')) return;
  ask(true); closing = setTimeout(() => ask(false), 12000);
}, 2500), { once: true });

const theme = () => { C = colours(document.body); if (!playing) cells.forEach(poster); };
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });

/* Two effects used where they help: magnetic buttons, and a View label beside the cursor on projects and design pieces */
if (mouse.matches && !calm.matches) {
  for (const b of document.querySelectorAll('.words1 .btn,header .btn,#knock,form .btn')) {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(), t = b.style.translate.split(' ').map(parseFloat); b.style.translate = `${(e.clientX - r.left + (t[0] || 0) - r.width / 2) * .25}px ${(e.clientY - r.top + (t[1] || 0) - r.height / 2) * .35}px`; });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  }
  const tag = $('view');
  const hide = () => tag.classList.remove('on');
  for (const el of document.querySelectorAll('#grid,.wall')) {
    el.addEventListener('pointermove', e => { tag.classList.toggle('on', !!e.target.closest('.cover,.piece img')); tag.style.translate = `${e.clientX}px ${e.clientY}px`; });
    el.addEventListener('pointerleave', hide); el.addEventListener('click', hide);
  }
  addEventListener('scroll', hide, { passive: true });
}

/* The lab starts folded to one row; the visitor can open all of it */
if (lab) {
const more = document.createElement('button');
more.id = 'more'; more.type = 'button'; more.className = 'btn'; more.setAttribute('aria-controls', 'cells'); $('cells').after(more);
function fold(open, jump) {
  lab.classList.toggle('open', open); more.setAttribute('aria-expanded', open);
  more.textContent = open ? 'Show fewer cursors' : `Show all ${cursors.length} cursors`;
  if (!open && jump) lab.scrollIntoView({ block: 'start', behavior: 'instant' });
  run();
}
more.onclick = () => fold(!lab.classList.contains('open'), true);
$('all').addEventListener('click', () => fold(true));
fold(false);
}
