// The 36 cursor effects. Each draws one frame on a canvas from the pointer state `s`:
// x y = pointer, vx vy = speed, t dt = time, w h = size, down = pressed, click = pressed this frame,
// hot = over something clickable (page only), m = the effect's own memory, at(n) = where the pointer was n seconds ago, C = theme colours.
const TAU = Math.PI * 2;
const mix = (a, b, k) => a + (b - a) * k;
const ease = (s, rate) => 1 - Math.exp(-rate * s.dt);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const disc = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
const ring = (g, x, y, r, c, w = 1.5) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.stroke(); };
const pill = (g, x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, r); g.fill(); };
const word = (g, str, x, y, size, f, weight = 600, align = 'center') => {
  g.font = `${weight} ${size}px Instrument, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = f; g.fillText(str, x, y);
};
const lag = (s, rate, key = 'p') => { const p = s.m[key] ??= { x: s.x, y: s.y }, k = ease(s, rate); p.x = mix(p.x, s.x, k); p.y = mix(p.y, s.y, k); return p; };
const spring = (s, key, to, stiff = 220, damp = 16) => {
  const p = s.m[key] ??= { v: to, d: 0 }, n = 3, dt = s.dt / n;
  for (let i = 0; i < n; i++) { p.d += ((to - p.v) * stiff - p.d * damp) * dt; p.v += p.d * dt; }
  return p.v;
};
const moved = (s, every) => { s.m.run = (s.m.run || 0) + Math.hypot(s.vx, s.vy) * s.dt; if (s.m.run < every) return false; s.m.run = 0; return true; };
const bits = (g, s, life, draw, gravity = 0) => {
  s.m.bits = (s.m.bits || []).filter(b => (b.age += s.dt) < life);
  for (const b of s.m.bits) { b.vy += gravity * s.dt; b.x += b.vx * s.dt; b.y += b.vy * s.dt; g.save(); g.translate(b.x, b.y); draw(b, 1 - b.age / life); g.restore(); }
};
const add = (s, o) => (s.m.bits ??= []).push({ x: s.x, y: s.y, vx: 0, vy: 0, age: 0, r: Math.random(), ...o });
const lattice = (s, gap, f) => {
  const nx = Math.floor((s.w - 24) / gap), ny = Math.floor((s.h - 20) / gap), x0 = (s.w - nx * gap) / 2, y0 = (s.h - ny * gap) / 2;
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const x = x0 + i * gap, y = y0 + j * gap; f(x, y, Math.hypot(x - s.x, y - s.y)); }
};
const tapered = (g, s, len, size, colour) => {
  for (let i = 40; i >= 0; i--) { const p = s.at(i / 40 * len), k = 1 - i / 40; g.globalAlpha = k * .9; disc(g, p.x, p.y, size * k, colour); }
  g.globalAlpha = 1;
};
export function arrow(g, x, y, fill = '#fff', line = '#141414') {
  g.save(); g.translate(x, y); g.beginPath();
  for (const [a, b] of [[0, 0], [0, 17], [4, 13.4], [6.8, 19.6], [9.6, 18.3], [6.9, 12.3], [12.2, 12.3]]) g.lineTo(a, b);
  g.closePath(); g.lineJoin = 'round'; g.lineWidth = 2.6; g.strokeStyle = line; g.stroke(); g.fillStyle = fill; g.fill(); g.restore();
}
const across = (t, w, h) => [w * (.5 + .36 * Math.sin(t * 1.1)), h * (.5 + .1 * Math.sin(t * 2.3))];
const presses = (t, w, h) => [w * (.5 + .22 * Math.sin(t * .8)), h * (.5 + .16 * Math.sin(t * 1.3)), t % 1.5 < .15];

// page: can follow the pointer over the whole site. bare: replaces the arrow. path: how the demo moves by itself.
// over: what to draw on the whole site when the demo has its own scene. There s.box is the small link or button under the pointer,
// and setting s.lens = { x, y, r } shows the page inverted inside that circle.
export const cursors = [
  { name: 'Dot trail', page: 1, draw(g, s) { for (let i = 1; i < 11; i++) { const p = s.at(i * .045); g.globalAlpha = 1 - i / 11; disc(g, p.x, p.y, 4.5 * (1 - i / 14), s.C.acc); } } },
  { name: 'Line trail', page: 1, draw(g, s) {
    g.strokeStyle = s.C.text; g.lineCap = 'round';
    for (let i = 0; i < 30; i++) { const a = s.at(i * .02), b = s.at((i + 1) * .02); g.lineWidth = 3 * (1 - i / 30); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } } },
  { name: 'Ghost copies', page: 1, draw(g, s) { for (let i = 6; i > 0; i--) { const p = s.at(i * .055); g.globalAlpha = .5 * (1 - i / 7); arrow(g, p.x, p.y, s.C.soft, s.C.bg); } } },
  { name: 'Lag ring', page: 1, draw(g, s) { const p = lag(s, 9); ring(g, p.x, p.y, 17, s.C.text); } },
  { name: 'Dot and ring', page: 1, bare: 1, draw(g, s) { const p = lag(s, 11); ring(g, p.x, p.y, spring(s, 'r', s.hot ? 27 : 17), s.C.text); disc(g, s.x, s.y, 4, s.C.acc); } },
  { name: 'Elastic blob', page: 1, bare: 1, draw(g, s) {
    const x = spring(s, 'x', s.x, 190, 13), y = spring(s, 'y', s.y, 190, 13), vx = s.m.x.d, vy = s.m.y.d, k = Math.min(.55, Math.hypot(vx, vy) / 900);
    g.translate(x, y); g.rotate(Math.atan2(vy, vx)); g.scale(1 + k, 1 - k * .7); disc(g, 0, 0, spring(s, 'r', s.hot ? 20 : 13), s.C.acc); } },
  { name: 'Gooey follow', page: 1, draw(g, s) {
    let to = s; const ps = s.m.ps ??= Array.from({ length: 9 }, () => ({ x: s.x, y: s.y })), k = ease(s, 26);
    for (const p of ps) { p.x = mix(p.x, to.x, k); p.y = mix(p.y, to.y, k); to = p; }
    g.strokeStyle = s.C.acc; g.lineCap = 'round';
    for (let i = 8; i > 0; i--) { g.lineWidth = 24 - i * 2.1; g.beginPath(); g.moveTo(ps[i].x, ps[i].y); g.lineTo(ps[i - 1].x, ps[i - 1].y); g.stroke(); } } },
  { name: 'Comet tail', page: 1, draw(g, s) { tapered(g, s, .55, 7, s.C.acc); } },
  { name: 'Follow chain', page: 1, draw(g, s) {
    const ps = s.m.ps ??= Array.from({ length: 9 }, (_, i) => ({ x: s.x - i * 9, y: s.y })); let to = s;
    ps.forEach((p, i) => { const dx = p.x - to.x, dy = p.y - to.y, d = Math.hypot(dx, dy) || 1; if (d > 10) { p.x = to.x + dx / d * 10; p.y = to.y + dy / d * 10; } disc(g, p.x, p.y, 4.4 - i * .35, s.C.text); to = p; }); } },
  { name: 'Word trail', page: 1, draw(g, s) { [...'hello'].forEach((c, i) => { const p = s.at(.08 + i * .075); word(g, c, p.x + 16 + i * 9, p.y - 6, 17, s.C.text); }); } },
  { name: 'Sparkles', page: 1, draw(g, s) {
    if (moved(s, 13)) add(s, { vx: (Math.random() - .5) * 50, vy: (Math.random() - .5) * 50 });
    bits(g, s, .8, (b, k) => { const r = (4 + b.r * 6) * k; g.rotate(b.age * 2); g.fillStyle = b.r > .5 ? s.C.acc : s.C.text; g.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .3 : r; g.lineTo(Math.cos(i * TAU / 8) * q, Math.sin(i * TAU / 8) * q); } g.fill(); }); } },
  { name: 'Confetti', page: 1, draw(g, s) {
    if (moved(s, 16)) add(s, { vx: (Math.random() - .5) * 130, vy: -60 - Math.random() * 90 });
    bits(g, s, 1, (b, k) => { g.rotate(b.r * 6 + b.age * 7); g.globalAlpha = Math.min(1, k * 2); g.fillStyle = [s.C.acc, s.C.text, s.C.soft][Math.floor(b.r * 3)]; g.fillRect(-3.5, -2, 7, 4); }, 330); } },
  { name: 'Ink brush', page: 1, draw(g, s) {
    g.strokeStyle = s.C.text; g.lineCap = 'round';
    for (let i = 0; i < 44; i++) { const a = s.at(i * .025), b = s.at((i + 1) * .025), v = Math.hypot(a.x - b.x, a.y - b.y); g.globalAlpha = clamp((44 - i) / 14); g.lineWidth = clamp(13 - v * 1.3, 2, 13); if (v < .05 && i) continue; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } } },
  { name: 'Pixel trail', page: 1, draw(g, s) {
    const n = 13, cells = s.m.cells ??= new Map();
    for (let i = 0; i < 4; i++) { const p = s.at(i / 4 * s.dt); cells.set(Math.floor(p.x / n) + ',' + Math.floor(p.y / n), .55); }
    for (const [k, v] of cells) { if (v <= 0) { cells.delete(k); continue; } const [x, y] = k.split(','); g.globalAlpha = clamp(v / .4); g.fillStyle = s.C.acc; g.fillRect(x * n + .5, y * n + .5, n - 1, n - 1); cells.set(k, v - s.dt); } } },
  { name: 'Orbit dots', page: 1, draw(g, s) { const p = lag(s, 16); for (let i = 0; i < 4; i++) { const a = s.t * 3.4 + i * TAU / 4; disc(g, p.x + 6 + Math.cos(a) * 21, p.y + 9 + Math.sin(a) * 21, 3.2, s.C.acc); } } },
  { name: 'Heading arrow', page: 1, bare: 1, draw(g, s) {
    if (Math.hypot(s.vx, s.vy) > 20) { const to = Math.atan2(s.vy, s.vx), a = s.m.a ?? to; s.m.a = a + Math.atan2(Math.sin(to - a), Math.cos(to - a)) * ease(s, 12); }
    g.translate(s.x, s.y); g.rotate(s.m.a || 0); const z = spring(s, 'r', s.hot ? 1.6 : 1); g.scale(z, z); g.fillStyle = s.C.acc; g.beginPath(); for (const [x, y] of [[14, 0], [-9, -9], [-4, 0], [-9, 9]]) g.lineTo(x, y); g.fill(); } },
  { name: 'Crosshair', page: 1, bare: 1, draw(g, s) {
    g.strokeStyle = s.C.soft; g.lineWidth = 1; g.beginPath(); g.moveTo(0, s.y); g.lineTo(s.w, s.y); g.moveTo(s.x, 0); g.lineTo(s.x, s.h); g.stroke();
    ring(g, s.x, s.y, spring(s, 'r', s.hot ? 17 : 7), s.C.text, s.hot ? 2 : 1.5); disc(g, s.x, s.y, 2.5, s.C.acc);
    const right = s.x > s.w - 80, low = s.y < 38; const str = `${Math.round(s.x)}, ${Math.round(s.y)}`, y = s.y + (low ? 24 : -24);
    g.font = '500 13px Instrument, sans-serif'; const w = g.measureText(str).width + 12, x = s.x + (right ? -14 - w / 2 : 14 + w / 2);
    pill(g, x, y, w, 21, 4, s.C.text); word(g, str, x, y, 13, s.C.bg, 500); } },
  { name: 'Spotlight', page: 1, path: across, over(g, s) {
    const p = lag(s, 14), r = spring(s, 'r', s.hot ? 190 : 150), f = g.createRadialGradient(p.x, p.y, r * .75, p.x, p.y, r);
    f.addColorStop(0, '#0000'); f.addColorStop(1, '#0006'); g.fillStyle = f; g.fillRect(0, 0, s.w, s.h); }, draw(g, s) {
    const z = Math.min(54, s.w / 3.4), p = lag(s, 14); word(g, 'hello', s.w / 2, s.h / 2, z, s.C.dim);
    disc(g, p.x, p.y, 32, s.C.wash); g.beginPath(); g.arc(p.x, p.y, 32, 0, TAU); g.clip(); word(g, 'hello', s.w / 2, s.h / 2, z, s.C.text); } },
  { name: 'Invert circle', page: 1, bare: 1, path: across, over(g, s) {
    const p = lag(s, 22); s.lens = { x: p.x, y: p.y, r: Math.max(0, spring(s, 'r', s.hot ? 42 : 28)) }; disc(g, s.x, s.y, 3, s.C.bg); }, draw(g, s) {
    const z = Math.min(46, s.w / 4), p = lag(s, 14); word(g, 'invert', s.w / 2, s.h / 2, z, s.C.text);
    disc(g, p.x, p.y, 30, s.C.text); g.beginPath(); g.arc(p.x, p.y, 30, 0, TAU); g.clip(); word(g, 'invert', s.w / 2, s.h / 2, z, s.C.bg); } },
  { name: 'Magnifier', bare: 1, path: across, draw(g, s) {
    const text = () => ['Some small print that', 'nobody ever reads', 'until they look closer'].forEach((l, i) => word(g, l, s.w / 2, s.h / 2 + (i - 1) * 17, 13, s.C.text, 500));
    text(); g.strokeStyle = s.C.text; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(s.x + 22, s.y + 22); g.lineTo(s.x + 35, s.y + 35); g.stroke();
    disc(g, s.x, s.y, 30, s.C.bg); g.save(); g.beginPath(); g.arc(s.x, s.y, 30, 0, TAU); g.clip(); g.translate(s.x, s.y); g.scale(2, 2); g.translate(-s.x, -s.y); text(); g.restore(); ring(g, s.x, s.y, 30, s.C.text, 2.5); } },
  { name: 'Hover grow', bare: 1, path: across, draw(g, s) {
    const on = Math.abs(s.x - s.w / 2) < 48 && Math.abs(s.y - s.h / 2) < 18, r = spring(s, 'r', on ? 34 : 5); word(g, 'Read more', s.w / 2, s.h / 2, 18, s.C.text);
    disc(g, s.x, s.y, r, s.C.text); g.beginPath(); g.arc(s.x, s.y, Math.max(0, r), 0, TAU); g.clip(); word(g, 'Read more', s.w / 2, s.h / 2, 18, s.C.bg); } },
  { name: 'Magnetic', path: across, draw(g, s) {
    const dx = s.x - s.w / 2, dy = s.y - s.h / 2, on = Math.hypot(dx, dy) < 66, x = s.w / 2 + spring(s, 'x', on ? dx * .45 : 0), y = s.h / 2 + spring(s, 'y', on ? dy * .45 : 0);
    pill(g, x, y, 96, 42, 21, s.C.text); word(g, 'Hover', x, y, 16, s.C.bg); } },
  { name: 'Snap to button', page: 1, bare: 1, path: across, over(g, s) {
    const b = s.box, x = spring(s, 'x', b ? b.x : s.x, 300, 26), y = spring(s, 'y', b ? b.y : s.y, 300, 26), w = Math.max(4, spring(s, 'w', b ? b.w + 12 : 22, 300, 26)), h = Math.max(4, spring(s, 'h', b ? b.h + 12 : 22, 300, 26));
    g.strokeStyle = s.C.acc; g.lineWidth = 2; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, b ? 9 : 11); g.stroke(); disc(g, s.x, s.y, 3, s.C.acc); }, draw(g, s) {
    const cx = s.w / 2, cy = s.h / 2, on = Math.abs(s.x - cx) < 56 && Math.abs(s.y - cy) < 30; pill(g, cx, cy, 92, 42, 6, s.C.field); word(g, 'Snap', cx, cy, 16, s.C.text);
    const x = spring(s, 'x', on ? cx : s.x, 300, 26), y = spring(s, 'y', on ? cy : s.y, 300, 26), w = spring(s, 'w', on ? 104 : 22, 300, 26), h = spring(s, 'h', on ? 54 : 22, 300, 26);
    g.strokeStyle = s.C.acc; g.lineWidth = 2; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, mix(9, 11, +!on)); g.stroke(); } },
  { name: 'View label', path: across, draw(g, s) {
    const cx = s.w / 2, cy = s.h / 2, on = Math.abs(s.x - cx) < 52 && Math.abs(s.y - cy) < 38; pill(g, cx, cy, 104, 76, 4, s.C.field);
    g.fillStyle = s.C.dim; g.beginPath(); for (const [x, y] of [[-52, 38], [-20, 0], [4, 24], [20, 10], [52, 38]]) g.lineTo(cx + x, cy + y); g.fill(); disc(g, cx + 32, cy - 20, 6, s.C.acc);
    const k = clamp(spring(s, 'k', +on), 0, 1.2); s.bare = on; if (k > .05) { g.translate(s.x, s.y); g.scale(k, k); pill(g, 0, 0, 62, 32, 16, s.C.text); word(g, 'View', 0, 0, 15, s.C.bg); } } },
  { name: 'Tooltip', path: across, draw(g, s) {
    const x = s.w / 2, y = s.h / 2 + 12, on = Math.hypot(s.x - x, s.y - y) < 32; g.save(); g.translate(x, y - 14); g.rotate(on ? Math.sin(s.t * 18) * .14 : 0); g.fillStyle = s.C.text;
    g.beginPath(); g.moveTo(-14, 22); g.quadraticCurveTo(-9, 17, -9, 9); g.arc(0, 8, 9, Math.PI, 0); g.quadraticCurveTo(9, 17, 14, 22); g.fill(); disc(g, 0, 25, 3.6, s.C.text); disc(g, 0, -2, 2.4, s.C.text); g.restore();
    const k = clamp(spring(s, 'k', +on), 0, 1.1); if (k > .05) { g.globalAlpha = clamp(k); g.translate(x, y - 38 + (1 - k) * 8); g.scale(k, k); pill(g, 0, 0, 104, 28, 5, s.C.acc); word(g, '3 new alerts', 0, 0, 14, s.C.onAcc); } } },
  { name: 'Text ring', page: 1, draw(g, s) { const p = lag(s, 12), str = 'Kaam Garna Ready hai! '; g.translate(p.x + 5, p.y + 8); g.rotate(s.t * .9); for (const c of str) { g.rotate(TAU / str.length); word(g, c, 0, -30, 13, s.C.text); } } },
  { name: 'Click ripple', page: 1, path: presses, draw(g, s) { if (s.click) add(s); bits(g, s, .8, (b, k) => { g.globalAlpha = k; ring(g, 0, 0, (1 - k * k) * 46, s.C.acc, 2.5); ring(g, 0, 0, (1 - k * k) * 28, s.C.acc, 1.5); }); } },
  { name: 'Click burst', page: 1, path: presses, draw(g, s) {
    if (s.click) for (let i = 0; i < 12; i++) add(s, { a: i * TAU / 12 });
    bits(g, s, .55, (b, k) => { g.rotate(b.a); const e = 1 - k ** 3; g.strokeStyle = s.C.acc; g.lineWidth = 3 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(8 + e * 26, 0); g.lineTo(8 + e * 26 + 11 * k, 0); g.stroke(); }); } },
  { name: 'Hold to fill', page: 1, path: (t, w, h) => [w * .5 + Math.sin(t) * 12, h * .5, t % 2.6 < 1.7], draw(g, s) {
    s.m.f = clamp((s.m.f || 0) + (s.down ? s.dt / 1.3 : -s.dt * 3)); const x = s.x + 5, y = s.y + 8; ring(g, x, y, 25, s.C.field, 5);
    if (s.m.f >= 1) disc(g, x, y, 21, s.C.acc); g.strokeStyle = s.C.acc; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 25, -TAU / 4, -TAU / 4 + TAU * s.m.f); g.stroke(); } },
  { name: 'Drag select', path: (t, w, h) => { const k = clamp((t % 3) / 1.8), e = k * k * (3 - 2 * k); return [w * mix(.14, .8, e), h * mix(.14, .82, e), t % 3 < 2.4]; }, draw(g, s) {
    if (s.down) { s.m.a ??= { x: s.x, y: s.y }; s.m.b = { x: s.x, y: s.y }; } else if (s.m.a) { s.m.old = [s.m.a, s.m.b]; s.m.a = null; }
    const [a, b] = s.m.a ? [s.m.a, s.m.b] : s.m.old || [s, s], x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x), y0 = Math.min(a.y, b.y), y1 = Math.max(a.y, b.y);
    lattice(s, 22, (x, y) => { const on = x > x0 && x < x1 && y > y0 && y < y1; disc(g, x, y, on ? 4 : 2.4, on ? s.C.acc : s.C.soft); });
    if (s.m.a) { g.fillStyle = s.C.wash; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = s.C.acc; g.lineWidth = 1; g.strokeRect(x0, y0, x1 - x0, y1 - y0); } } },
  { name: 'Text select', bare: 1, path: (t, w, h) => [w * (.5 - .34 * Math.cos(t * 1.2)), h / 2], draw(g, s) {
    g.font = '600 24px Instrument, sans-serif'; const w = g.measureText('Select me').width, x = s.w / 2 - w / 2, k = clamp(s.x - x, 0, w); g.fillStyle = s.C.acc; g.fillRect(x, s.h / 2 - 17, k, 34); word(g, 'Select me', s.w / 2, s.h / 2, 24, s.C.text);
    g.save(); g.beginPath(); g.rect(x, 0, k, s.h); g.clip(); word(g, 'Select me', s.w / 2, s.h / 2, 24, s.C.onAcc); g.restore();
    g.strokeStyle = s.C.text; g.lineWidth = 1.8; g.beginPath(); for (const d of [-1, 1]) { g.moveTo(s.x - 5, s.y + 19 * d); g.quadraticCurveTo(s.x, s.y + 19 * d, s.x, s.y + 15 * d); g.quadraticCurveTo(s.x, s.y + 19 * d, s.x + 5, s.y + 19 * d); } g.moveTo(s.x, s.y - 15); g.lineTo(s.x, s.y + 15); g.stroke(); } },
  { name: 'Repel dots', page: 1, over(g, s) {
    lattice(s, 17, (x, y, d) => { if (d > 110) return; const f = Math.max(0, 1 - d / 70) ** 2 * 34 / (d || 1); g.globalAlpha = (1 - d / 110) * .9; disc(g, x + (x - s.x) * f, y + (y - s.y) * f, 1.8, s.C.acc); }); }, draw(g, s) { lattice(s, 17, (x, y, d) => { const f = Math.max(0, 1 - d / 52) ** 2 * 26 / (d || 1); disc(g, x + (x - s.x) * f, y + (y - s.y) * f, 2, s.C.text); }); } },
  { name: 'Grid bulge', draw(g, s) { lattice(s, 17, (x, y, d) => { const k = Math.max(0, 1 - d / 52); disc(g, x, y, 1.8 + k * 6, k > .12 ? s.C.acc : s.C.soft); }); } },
  { name: 'Compass field', draw(g, s) { g.lineCap = 'round'; g.lineWidth = 1.8; lattice(s, 20, (x, y, d) => { const a = Math.atan2(s.y - y, s.x - x), c = Math.cos(a) * 6, e = Math.sin(a) * 6; g.strokeStyle = d < 44 ? s.C.acc : s.C.text; g.beginPath(); g.moveTo(x - c, y - e); g.lineTo(x + c, y + e); g.stroke(); }); } },
  { name: 'Tilt card', draw(g, s) {
    const nx = spring(s, 'x', clamp((s.x / s.w - .5) * 2, -1, 1), 120, 14), ny = spring(s, 'y', clamp((s.y / s.h - .5) * 2, -1, 1), 120, 14), W = 58, H = 38;
    const at = (x, y, z = 0) => { const X = x * Math.cos(nx * .55) + z * Math.sin(nx * .55), Z = -x * Math.sin(nx * .55) - y * Math.sin(ny * .55) + z, Y = y * Math.cos(ny * .55), k = 190 / (190 - Z); return [s.w / 2 + X * k, s.h / 2 + Y * k]; };
    const face = (o, f) => { g.fillStyle = f; g.strokeStyle = f; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath(); for (const [x, y] of [[-W, -H], [W, -H], [W, H], [-W, H]]) { const p = at(x, y); g.lineTo(p[0] + o[0], p[1] + o[1]); } g.closePath(); g.fill(); g.stroke(); };
    face([-nx * 9, 7 - ny * 7], s.C.field); face([0, 0], s.C.text); disc(g, ...at(42, -24, 16), 7, s.C.acc); word(g, 'Card', ...at(-34, 24, 16), 16, s.C.bg); } },
  { name: 'Rubber band', draw(g, s) {
    const ax = 20, ay = 24, d = Math.hypot(s.x - ax, s.y - ay), mx = spring(s, 'x', (ax + s.x) / 2, 160, 7), my = spring(s, 'y', (ay + s.y) / 2 + Math.max(0, 70 - d * .4), 160, 7);
    g.strokeStyle = s.C.text; g.lineWidth = clamp(4 - d / 60, 1.4, 4); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(mx, my, s.x, s.y); g.stroke(); disc(g, ax, ay, 5.5, s.C.acc); } },
];
