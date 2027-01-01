// Graphic design: the section on the home page, the full view with its zoom, and the sticker board.
// Everything comes from `designs` in content.js. While that list is empty, the section and its menu link stay hidden.
import { designs } from './content.js';
import { logos, beside } from './logos.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const link = (g, p) => `#design-${g.id}${p ? '/' + p.file : ''}`;
const img = (p, small) => `<img src="img/design/${esc(p.file)}${small ? '-s' : ''}.webp" width="${p.size[0]}" height="${p.size[1]}" alt="${esc(p.alt)}" loading="lazy" decoding="async">`;
const ratio = p => (p.size[0] / p.size[1]).toFixed(4);

// file, name, width and height of the picture, then [width in % of the board, middle x %, middle y %, angle] on wide and on small screens
const STICKERS = [
  ['survived', 'I survived Champadevi’s stairs, but not your smile', 563, 214, [27, 16, 17, -4], [52, 29, 10, -4]],
  ['forward-upward', 'Forward and upward', 449, 447, [19, 88, 26, 6], [36, 79, 14, 6]],
  ['pay-it-forward', 'Pay it forward. Every step creates opportunity', 461, 459, [19, 42, 27, 4], [37, 22, 32, -5]],
  ['be-the-change', 'Be the change', 492, 133, [23, 65, 13, -4], [46, 73, 31, 5]],
  ['great-hike', 'This hike is great, but the view just got better when you showed up', 529, 351, [24, 15, 66, 3], [45, 74, 48, 4]],
  ['hike-for-a-reason', 'Hike for a reason', 565, 218, [27, 65, 42, 4], [50, 29, 52, -4]],
  ['forward-steps', 'Forward steps, brighter future', 529, 352, [24, 40, 76, -4], [44, 25, 69, 4]],
  ['not-gonna-lie', 'Not gonna lie, this trail is mid, but you’re peak', 462, 460, [19, 64, 77, -6], [37, 77, 70, -5]],
  ['hiking-scrolling', 'Hiking is greater than scrolling', 549, 81, [26, 86, 74, -5], [58, 42, 91, -3]],
];

/* ---------- The rows ---------- */
const who = g => esc([g.for, g.year].filter(Boolean).join(', ').replace('., ', '. '));
const words = g => [g.title, g.for, g.short].join(' ');
const notes = g => g.pieces.filter(p => p.note).map(p => `<p class="fine">${esc(p.note)}</p>`).join('');
$('dgroups').innerHTML = designs.map((g, i) => `<article class="dgroup${i % 2 ? ' flip' : ''}">
    <a class="card look" href="${link(g)}" style="--r:${ratio(g.pieces[0])}">${img(g.pieces[0], true)}</a>
    <div class="dtext">${beside(`<p class="cat">${who(g)}</p>`, logos(g.org, words(g)))}<h3>${esc(g.title)}</h3><p>${esc(g.short)}</p>
      ${g.pieces.length > 1 ? `<ul class="thumbs">${g.pieces.slice(1).map(p => `<li><a href="${link(g, p)}">${img(p, true)}</a></li>`).join('')}</ul>` : ''}${notes(g)}
      <a class="btn" href="${link(g)}">View the work<span class="sr">: ${esc(g.title)}</span></a></div>
  </article>${g.stickers ? board() : ''}`).join('');
if (designs.length) { $('design').hidden = false; $('nav').querySelector('[href="#design"]').hidden = false; }

/* ---------- Full view. Each group has its own link, #design-maakre, and each piece #design-maakre/file-name ---------- */
const box = $('works'), zoom = $('zoom');
let shown = null, direct = null; // direct: opened from a shared link, so there is nothing to go back to
function wanted() {
  let h; try { h = decodeURIComponent(location.hash); } catch { return null; }
  const [id, file] = h.replace('#design-', '').split('/');
  const g = h.startsWith('#design-') && designs.find(g => g.id === id);
  return g ? { g, p: g.pieces.find(p => p.file === file) } : null;
}
const part = (name, text) => text ? `<h3>${name}</h3><p>${esc(text)}</p>` : '';
function route() {
  const want = wanted();
  if (zoom.open) zoom.close();
  if (!want) { if (box.open) box.close(); return; }
  const { g, p } = want;
  if (shown !== g) {
    stop(); shown = g;
    $('wbody').innerHTML = `<div class="wtext"><h2 id="wtitle" tabindex="-1">${esc(g.title)}</h2>${beside(`<p>${who(g)}${g.for || g.year ? '. ' : ''}Made with ${esc(g.tools)}.</p>`, logos(g.org, words(g), true))}
      ${part('The brief', g.brief)}${part('What I did', g.did)}${part('The result', g.result)}</div>
      <div class="wpics">${g.pieces.map((p, i) => `<figure class="wpic" data-i="${i}" style="--r:${ratio(p)};--w:${p.size[0]}px;${p.size[0] * 1.8 < p.size[1] ? '--grow:1.35' : ''}">
        ${p.video ? `<video src="img/design/${esc(p.video)}" poster="img/design/${esc(p.file)}.webp" width="${p.size[0]}" height="${p.size[1]}" aria-label="${esc(p.alt)}" controls playsinline preload="none"></video>`
          : `<button type="button" aria-label="${esc(p.type)}: see it at full size">${img(p)}</button>`}
        <figcaption>${esc(p.type)}${p.note ? `. ${esc(p.note)}` : ''}</figcaption></figure>`).join('')}</div>`;
    const next = designs[(designs.indexOf(g) + 1) % designs.length];
    $('wnext').hidden = designs.length < 2; $('wnext').setAttribute('aria-label', `Next: ${next.title}`);
    $('wnext').onclick = () => { history.replaceState(null, '', link(next)); route(); }; // Back then leaves the full view, not every group one by one
  }
  if (!box.open) { direct = document.activeElement === document.body ? g : null; box.showModal(); }
  box.scrollTop = 0;
  const at = p && $('wbody').querySelector(`[data-i="${g.pieces.indexOf(p)}"]`);
  if (at) { at.scrollIntoView({ behavior: 'instant' }); at.querySelector('button,video').focus({ preventScroll: true }); } else $('wtitle').focus({ preventScroll: true });
}
const stop = () => $('wbody').querySelectorAll('video').forEach(v => v.pause());
$('wshut').onclick = () => box.close();
box.addEventListener('close', () => {
  stop(); if (wanted()) history.replaceState(null, '', '#design');
  if (direct) { const a = $('dgroups').querySelector(`.dtext>[href="${link(shown)}"]`); a.scrollIntoView({ block: 'center', behavior: 'instant' }); a.focus({ preventScroll: true }); direct = null; }
});
$('wbody').addEventListener('click', e => { const b = e.target.closest('.wpic button'); if (b) look(shown.pieces[b.parentElement.dataset.i], b, e); });
addEventListener('hashchange', route);

/* ---------- One picture at full size: drag, pinch, wheel or keys ---------- */
const stage = $('zstage'), fingers = new Map();
let pic, W, H, vw, vh, fit, k, x, y;
function draw() {
  k = clamp(k, Math.min(fit, 1), Math.max(3, fit * 3));
  const w = W * k, h = H * k;
  x = w <= vw ? (vw - w) / 2 : clamp(x, vw - w, 0); y = h <= vh ? (vh - h) / 2 : clamp(y, vh - h, 0);
  pic.style.transform = `translate(${x}px,${y}px) scale(${k})`;
}
function scaleTo(to, cx = vw / 2, cy = vh / 2) { const old = k; k = clamp(to, Math.min(fit, 1), Math.max(3, fit * 3)); x = cx - (cx - x) * k / old; y = cy - (cy - y) * k / old; draw(); }
function size() { vw = stage.clientWidth; vh = stage.clientHeight; fit = Math.min(vw / W, vh / H); }
function look(p, from, e) {
  [W, H] = p.size; $('zname').textContent = p.type;
  stage.innerHTML = img(p).replace(' loading="lazy"', ''); pic = stage.firstChild; pic.style.cssText = `width:${W}px;height:${H}px`;
  zoom.showModal(); size(); k = Math.max(1, fit);
  // Starts at the spot that was clicked
  const r = from.getBoundingClientRect(), key = !e.clientX && !e.clientY;
  x = vw / 2 - (key ? .5 : (e.clientX - r.left) / r.width) * W * k; y = vh / 2 - (key ? 0 : (e.clientY - r.top) / r.height) * H * k;
  draw(); stage.focus({ preventScroll: true });
}
$('zshut').onclick = () => zoom.close();
$('zin').onclick = () => scaleTo(k * 1.4); $('zout').onclick = () => scaleTo(k / 1.4);
zoom.addEventListener('close', () => fingers.clear());
zoom.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); zoom.close(); } }); // otherwise some browsers close both layers at once
addEventListener('resize', () => { if (zoom.open) { size(); draw(); } });
stage.addEventListener('wheel', e => { e.preventDefault(); const r = stage.getBoundingClientRect(); scaleTo(k * Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
stage.addEventListener('pointerdown', e => { if (e.button) return; stage.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); });
stage.addEventListener('pointermove', e => {
  const old = fingers.get(e.pointerId); if (!old) return;
  const now = [e.clientX, e.clientY], other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
  if (other) { // two fingers: the point between them stays under them
    const r = stage.getBoundingClientRect(), far = a => Math.hypot(a[0] - other[0], a[1] - other[1]) || 1;
    x += (now[0] - old[0]) / 2; y += (now[1] - old[1]) / 2;
    scaleTo(k * far(now) / far(old), (now[0] + other[0]) / 2 - r.left, (now[1] + other[1]) / 2 - r.top);
  } else { x += now[0] - old[0]; y += now[1] - old[1]; draw(); }
  fingers.set(e.pointerId, now);
});
for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, e => fingers.delete(e.pointerId));
stage.addEventListener('keydown', e => {
  const move = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
  if (move) { x += move[0]; y += move[1]; draw(); } else if (e.key === '+' || e.key === '=') scaleTo(k * 1.4); else if (e.key === '-') scaleTo(k / 1.4); else return;
  e.preventDefault();
});

/* ---------- The sticker board. No loop: things move only on an event ---------- */
function board() {
  return `<div class="stickers"><div id="sheet9" role="group" aria-label="Sticker board">${STICKERS.map(([file, name, w, h], i) =>
    `<button type="button" class="stk" data-i="${i}" aria-label="Sticker: ${esc(name)}" aria-describedby="shint"><img src="img/design/sticker-${file}.webp" width="${w}" height="${h}" alt="" draggable="false" loading="lazy" decoding="async"></button>`).join('')}</div>
    <div class="row"><p id="shint">Drag them around.<span class="sr"> Or move the one in focus with the arrow keys.</span></p><button class="btn" id="tidy" type="button">Tidy up</button></div></div>`;
}
if ($('sheet9')) {
  const area = $('sheet9'), all = [...area.children].map((el, i) => ({ el, i })); let small, top = all.length, held = null, still;
  const place = s => {
    const bw = area.clientWidth, bh = area.clientHeight, [, , pw, ph] = STICKERS[s.i], [part, , , a] = s.home, w = bw * part / 100, h = w * ph / pw;
    const t = (Math.abs(a) + 9) * Math.PI / 180, rw = (w * Math.cos(t) + h * Math.sin(t)) / 2 * 1.07, rh = (w * Math.sin(t) + h * Math.cos(t)) / 2 * 1.07; // room it takes when it is lifted and turned
    s.x = clamp(s.x, rw / bw, 1 - rw / bw); s.y = clamp(s.y, rh / bh, 1 - rh / bh);
    s.el.style.width = w + 'px'; s.el.style.setProperty('--a', a); s.el.style.translate = `${(s.x * bw - w / 2).toFixed(1)}px ${(s.y * bh - h / 2).toFixed(1)}px`;
  };
  const home = s => { s.home = STICKERS[s.i][small ? 5 : 4]; s.x = s.home[1] / 100; s.y = s.home[2] / 100; };
  const front = s => { s.el.style.zIndex = ++top; };
  new ResizeObserver(() => { const now = area.clientWidth < 560; if (now !== small) { small = now; all.forEach(home); } all.forEach(place); }).observe(area);
  const of = e => all.find(s => s.el === e.target.closest('.stk'));
  area.addEventListener('pointerdown', e => {
    const s = of(e); if (!s || held || e.button) return;
    held = { s, id: e.pointerId, px: e.clientX, py: e.clientY }; s.el.setPointerCapture(e.pointerId); s.el.classList.add('held'); front(s);
  });
  area.addEventListener('pointermove', e => {
    if (held?.id !== e.pointerId) return; const { s } = held, dx = e.clientX - held.px, dy = e.clientY - held.py;
    s.x += dx / area.clientWidth; s.y += dy / area.clientHeight; held.px = e.clientX; held.py = e.clientY; place(s);
    if (!calm.matches) { s.el.style.setProperty('--turn', clamp(dx * .9, -9, 9).toFixed(1) + 'deg'); clearTimeout(still); still = setTimeout(() => s.el.style.removeProperty('--turn'), 90); }
  });
  const drop = e => {
    if (held?.id !== e.pointerId) return; const { el } = held.s; held = null; el.classList.remove('held'); el.style.removeProperty('--turn');
    if (!calm.matches) el.animate([{ scale: 1.07 }, { scale: .955, offset: .45 }, { scale: 1 }], { duration: 260, easing: 'ease-out' });
  };
  area.addEventListener('pointerup', drop); area.addEventListener('pointercancel', drop); area.addEventListener('lostpointercapture', drop);
  area.addEventListener('keydown', e => {
    const s = of(e), by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!s || !by) return;
    e.preventDefault(); const n = e.shiftKey ? 48 : 12; s.x += by[0] * n / area.clientWidth; s.y += by[1] * n / area.clientHeight; front(s); place(s);
  });
  $('tidy').onclick = () => { area.classList.add('tidy'); for (const s of all) { home(s); place(s); s.el.style.zIndex = ''; } top = all.length; setTimeout(() => area.classList.remove('tidy'), 600); };
}
route();
