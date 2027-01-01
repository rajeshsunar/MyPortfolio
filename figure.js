import { tools } from './tools.js';
// The falling figure: one fall through the whole page. He drops out of the hero, swings down the experience line,
// finds his way between the text and cards of every section, and lands on the ground line at the end.
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const STEP = 20; // the path is stored as one x position every 20px

const main = document.querySelector('main'), drop = $('drop'), track = $('track'), fig = $('fig'), who = fig.firstElementChild, body = who.firstElementChild, poses = [...body.children];
const ground = $('ground'), land = $('land'), rider = $('rider'), wheels = [...ground.querySelectorAll('.wheel')], entries = [...$('time').children], line = $('line');
let half = 0, bits = [];
let path = [], nodes = [], hidden = [], cards = [], H = 1, E = 1, f = 0, gx = 0;

/* ---------- The path ---------- */
function measure() {
  const m = main.getBoundingClientRect(), top = drop.getBoundingClientRect().top, w = m.width, wide = innerWidth > 900, lane = innerWidth <= 760;
  const box = el => { const r = el.getBoundingClientRect(); return { l: r.left - m.left, r: r.right - m.left, t: r.top - top, b: r.bottom - top }; };
  E = drop.offsetHeight; H = Math.max(E + 10, box(ground).b); half = w / 2; gx = half + rx;
  track.style.top = top - m.top + 'px'; track.style.height = H + 'px'; f = fig.offsetWidth;

  // Experience: always on the side away from the card
  const list = box($('time')), W = list.r - list.l;
  nodes = entries.map((c, i) => { const r = box(c); return { y: r.t + 36, x: list.l + W * (lane ? .82 : r.l > w * .4 ? .38 : .62) }; });
  const way = [{ y: 0, x: lane ? nodes[0].x : w / 2 }, ...nodes, { y: E, x: lane ? nodes[0].x : w / 2 }];
  path = [];
  for (let y = 0, i = 0; y <= E; y += STEP) { while (i < way.length - 2 && y > way[i + 1].y) i++; const a = way[i], b = way[i + 1]; path.push(mix(a.x, b.x, (1 - Math.cos(clamp((y - a.y) / (b.y - a.y), 0, 1) * Math.PI)) / 2)); }
  drawLine(w);

  // Everywhere else: look for the way down that stays clear of text and cards. Small screens have no room, so he passes behind.
  const goal = Math.ceil(H / STEP) + 1;
  const solid = wide ? route(goal, w, box) : []; while (path.length < goal) path.push(wide ? path.at(-1) : gx);
  hidden = wide ? [] : [[E, box(ground).t]];
  cards = wide ? [...document.querySelectorAll('.card')].map(el => ({ el, ...box(el), side: box(el).l < w / 2 ? -1 : 1 })) : [];
  place(w, wide, lane, solid);
  was = null; wake();
}
function route(goal, w, box) {
  const text = el => { const g = document.createRange(); g.selectNodeContents(el); const r = g.getBoundingClientRect(), m = main.getBoundingClientRect(), t = drop.getBoundingClientRect().top; return { l: r.left - m.left, r: r.right - m.left, t: r.top - t, b: r.bottom - t }; };
  const solid = [];
  for (const s of document.querySelectorAll('#experience ~ section')) {
    s.querySelectorAll('h2,p,dl,ul,#switch,.row').forEach(el => { if (!el.closest('.card,.panel,form,#jobs,.feat,.skill,.dtext,.stickers') && el.textContent.trim()) solid.push({ ...text(el), k: 1 }); });
    s.querySelectorAll('.card,.panel,#jobs,form,#knock,.feat>*,.skill,.dtext,.stickers').forEach(el => { if (!el.parentElement.closest('.panel')) solid.push({ ...box(el), k: 1 }); });
  }
  solid.push({ ...box($('slot')), k: .12 }); // brushing past the 3D blocks is fine
  const first = path.length, rows = Math.ceil((goal - first) / 2), lo = f / 2 + 12, hi = w - f / 2 - 12, N = Math.ceil((hi - lo) / 9), move = (hi - lo) / (N - 1), at = i => mix(lo, hi, i / (N - 1)), half = f / 2 + 6;
  let cost = Array.from({ length: N }, (_, i) => Math.abs(at(i) - path.at(-1)) * .3); const from = [];
  for (let j = 0; j < rows; j++) {
    const y = (first + j * 2) * STEP, near = solid.filter(s => s.t < y + half && s.b > y - half), like = w * (.5 + .27 * Math.sin(y / 380)), next = [], back = [];
    for (let i = 0; i < N; i++) {
      const x = at(i); let c = Math.abs(x - like) / w * 9; // free space: swing from side to side
      for (const s of near) c += Math.max(0, Math.min(x + half, s.r) - Math.max(x - half, s.l)) * s.k * 2;
      let best = Infinity, b = 0; for (let k = Math.max(0, i - 8); k <= Math.min(N - 1, i + 8); k++) { const v = cost[k] + ((k - i) * move / 26) ** 2; if (v < best) { best = v; b = k; } }
      next.push(best + c); back.push(b);
    }
    cost = next; from.push(back);
  }
  let i = cost.indexOf(Math.min(...cost)); const xs = []; for (let j = rows - 1; j >= 0; j--) { xs[j] = at(i); i = from[j][i]; }
  const raw = xs.flatMap((x, j) => [x, (x + (xs[j + 1] ?? x)) / 2]), start = path.length; path.push(...raw);
  for (let n = 0; n < 6; n++) { const c = path.slice(); for (let j = start; j < path.length - 1; j++) path[j] = (c[j - 1] + c[j] * 2 + c[j + 1]) / 4; }
  return solid;
}
// Tools float right beside his way: one at each stop of the line, the rest where the page has free space
function place(w, wide, lane, solid) {
  const size = bits[0]?.el.offsetWidth || 54, off = f * .42, spots = nodes.map((n, i) => lane ? { x: n.x + f * .3, y: n.y + 95 } : { x: n.x + (entries[i].classList.contains('left') ? 1 : -1) * off, y: n.y + 6 });
  if (wide) for (let y = E + 60, prev = -1e4; y < H - innerHeight * .8 && spots.length < bits.length; y += 20) {
    if (y - prev < 420) continue;
    const side = [1, -1].find(s => { const x = xAt(y) + s * off, m = size / 2 + 46; return x > size && x < w - size && !solid.some(q => q.l < x + m && q.r > x - m && q.t < y + m && q.b > y - m); });
    if (side) { spots.push({ x: xAt(y) + side * off, y }); prev = y; }
  }
  bits.forEach((b, i) => { b.home = spots[i]; b.el.hidden = !spots[i]; b.max = w - size / 2 - 4; b.min = size / 2 + 4; });
}
function float(dt, x, y, solid) {
  let busy = false;
  for (const b of bits) {
    if (!b.home) continue;
    let X = b.home.x + b.x, Y = b.home.y + b.y;
    const near = (px, py, r, kick) => {
      const dx = X - px, dy = Y - py, d = Math.hypot(dx, dy) || 1; if (d >= r) return;
      const ux = dx / d, uy = dy / d, along = b.vx * ux + b.vy * uy; if (along < kick) { b.vx += ux * (kick - along); b.vy += uy * (kick - along); b.spin += (ux * 2 - uy) * kick * .9; }
      b.x += ux * (r - d) * .35; b.y += uy * (r - d) * .35;
    };
    if (solid) near(x, y, f * .42 + b.el.offsetWidth * .45, 170 + Math.min(260, Math.abs(rate) * .25));
    if (hand) near(hand.x, hand.y - track.getBoundingClientRect().top, 52, 200);
    b.vx += (-b.x * 9 - b.vx * 1.9) * dt; b.vy += (-b.y * 9 - b.vy * 1.9) * dt; b.spin += (-b.r * 7 - b.spin * 1.6) * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.spin * dt;
    X = clamp(b.home.x + b.x, b.min, b.max); b.x = X - b.home.x; Y = b.home.y + b.y;
    b.el.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) rotate(${b.r.toFixed(1)}deg)`;
    if (Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.spin) > 1.5 || Math.abs(b.x) + Math.abs(b.y) + Math.abs(b.r) > 1) busy = true;
  }
  return busy;
}
/* The skateboard: waits on the ground, rolls when he lands on it, then follows the pointer along the line */
let rx = 0, rv = 0, call = null, spun = 0;
function roll(dt) {
  const room = Math.max(0, ground.offsetWidth / 2 - rider.offsetWidth / 2), old = rx, v0 = rv;
  if (landed && call !== null) { rv += ((clamp(call, -room, room) - rx) * 7 - rv * 4.2) * dt; rv = clamp(rv, -700, 700); }
  else if (landed) rv *= Math.exp(-1.25 * dt); else { rv = 0; rx *= Math.exp(-5 * dt); if (Math.abs(rx) < .3) rx = 0; }
  rx += rv * dt; if (Math.abs(rx) > room) { rx = Math.sign(rx) * room; rv *= -.35; }
  gx = half + rx; spun += (rx - old) / (rider.offsetWidth * .035) * 57.3;
  rider.style.transform = `translateX(${rx.toFixed(1)}px)`; for (const w of wheels) w.style.transform = `rotate(${spun.toFixed(0)}deg)`;
  land.style.transform = landed ? `skewX(${clamp((rv - v0) / Math.max(dt, .008) * .006, -7, 7).toFixed(2)}deg)` : '';
  return Math.abs(rx - old) > .02 || Math.abs(rv) > 2;
}
const xAt = y => { const i = clamp(y / STEP, 0, path.length - 1), a = Math.floor(i); return mix(path[a], path[Math.min(a + 1, path.length - 1)], i - a); };
function drawLine(w) {
  const list = $('time').getBoundingClientRect(), left = main.getBoundingClientRect().left, d = path.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${i * STEP}`).join('');
  line.setAttribute('viewBox', `0 0 ${w} ${E}`); line.style.width = w + 'px'; line.style.height = E + 'px'; line.style.left = left - drop.getBoundingClientRect().left + 'px';
  for (const p of line.querySelectorAll('path')) p.setAttribute('d', d); $('cut').setAttribute('width', w);
  // The square sits on the line, the branch reaches from there to the card
  entries.forEach((c, i) => { const r = c.getBoundingClientRect(), x = nodes[i].x + left, right = x > r.left + r.width / 2; c.classList.toggle('left', right); c.style.setProperty('--gap', Math.round(right ? x - r.right : r.left - x) + 'px'); });
}

/* ---------- Every frame ---------- */
let was = null, rate = 0, hand = null, tilt = 0, pose = -1, raf = 0, last = 0, fallen = 0, speed = 0, landed = false;
function frame(now) {
  raf = 0; const dt = Math.min(.034, (now - last) / 1000); last = now;
  const top = track.getBoundingClientRect().top, floor = H - f / 2, seen = top + H; // seen: where the ground is on screen
  const held = fig.getBoundingClientRect().top - top + f / 2; // position: sticky keeps him mid-screen, so scrolling never shakes him
  let y0 = held;
  const z = hidden.at(-1); if (z && y0 > z[0] + f / 2) y0 = clamp(y0, z[1] - f / 2, floor); // waits just above the ground strip
  // Close to the end he lets go and drops
  const go = landed ? seen < innerHeight + 24 : seen < innerHeight - 4;
  if (go) { speed += 2600 * dt; fallen = Math.min(floor - y0, fallen + speed * dt); }
  else { speed = 0; fallen *= Math.exp(-9 * dt); if (fallen < .5) fallen = 0; }
  const y = y0 + fallen, k = floor > y0 ? fallen / (floor - y0) : 1, x = mix(xAt(y), gx, k);

  if (go && !landed && y >= floor - 1) hit(); else if (!go && landed) { landed = false; ground.classList.remove('landed'); }
  who.style.visibility = landed ? 'hidden' : '';

  $('cut').setAttribute('height', clamp(y, 0, E));
  let n = 0; entries.forEach((c, i) => { const on = y >= nodes[i].y; c.classList.toggle('on', on); n += on; });
  for (const c of cards) c.el.style.setProperty('--by', y > c.t - 40 && y < c.b + 40 ? c.side : 0); // cards lean away as he passes
  const next = fallen > 20 || y > H - innerHeight * .75 ? 3 : (y > E ? n + 1 + Math.floor((y - E) / 340) : n) % 3;
  if (next !== pose) { pose = next; poses.forEach((im, i) => im.classList.toggle('on', i === pose)); }

  const rolling = roll(dt);
  const v = was === null ? 0 : (y - was) / Math.max(dt, .008); was = y; rate = v;
  tilt += (clamp(v / 100, -14, 14) - tilt) * (1 - Math.exp(-7 * dt));
  const lean = clamp((xAt(y + 40) - xAt(y - 40)) / 80, -1, 1) * -14;
  who.style.transform = `translate(${x - f / 2}px,${y - held}px)`;
  body.style.transform = `rotate(${Math.sin(y / 170) * 6 * (1 - k) + lean * (1 - k) + tilt * (1 - k)}deg)`;
  // On phones he goes behind the sections between the line and the ground
  let cut = 'none';
  for (const [a, b] of hidden) { const t = y - f / 2, e = y + f / 2; if (e <= a || t >= b) continue; cut = t < a && (e < b || a - t > e - b) ? `inset(-30% -30% ${e - a}px)` : e > b ? `inset(${b - t}px -30% -30%)` : 'inset(100%)'; }
  who.style.clipPath = cut;
  const floating = float(dt, x, y, !landed && cut === 'none');
  if (Math.abs(tilt) > .05 || fallen && !landed || rolling || floating) wake();
}
function wake() { if (!raf && nodes.length) { if (performance.now() - last > 80) last = performance.now() - 16; raf = requestAnimationFrame(frame); } } // nothing moves before the first measure

function hit() {
  landed = true; ground.classList.add('landed');
  rv = Math.min(400, (ground.offsetWidth - rider.offsetWidth) * .42);
  land.animate([
    { transform: 'translateY(-20px) scale(.94,1.08)', easing: 'cubic-bezier(.5,0,1,.6)' },
    { transform: 'translateY(4px) scale(1.14,.76)', offset: .2, easing: 'cubic-bezier(.2,.7,.3,1)' },
    { transform: 'translateY(-10px) scale(.97,1.06)', offset: .48, easing: 'ease-in-out' },
    { transform: 'translateY(1px) scale(1.03,.97)', offset: .75, easing: 'ease-in-out' }, { transform: 'none' }], 720);
  $('board').animate([{ transform: 'none' }, { transform: 'scaleY(.8)' }, { transform: 'translateY(-4px) rotate(-3deg)' }, { transform: 'none' }], 420);
  // Splash: the blocks from the rest of the site
  const w = land.offsetWidth;
  for (let i = 0; i < 24; i++) {
    const b = document.createElement('i'), side = i % 2 ? 1 : -1, s = 5 + Math.random() * 10, dx = side * (30 + Math.random() * w * 1.1), up = 40 + Math.random() * 130, spin = side * (90 + Math.random() * 260);
    b.style.cssText = `width:${s}px;height:${s}px;background:${['#fff', '#fff', '#8fa3ff', '#141414'][i % 4]}`; $('splash').append(b);
    const at = [0, .2, .4, .6, .8, 1].map(t => ({ transform: `translate(${side * w * .2 + dx * t}px,${-4 * up * t * (1 - t) - s}px) rotate(${spin * t}deg)`, opacity: t < 1 ? 1 : 0 }));
    b.animate(at, { duration: 600 + Math.random() * 500, delay: 60 + Math.random() * 60, fill: 'both' }).finished.then(() => b.remove(), () => b.remove());
  }
}

if (calm.matches) { // nothing falls: a straight, finished line, and the last picture simply sits there
  ground.classList.add('landed'); track.remove(); for (const c of entries) c.classList.add('on');
  new ResizeObserver(() => {
    const m = main.getBoundingClientRect(), l = $('time').getBoundingClientRect(), x = l.left - m.left + l.width * (innerWidth <= 760 ? .82 : .5);
    E = drop.offsetHeight; nodes = entries.map(() => ({ x })); path = Array(Math.floor(E / STEP) + 1).fill(x); drawLine(m.width); $('cut').setAttribute('height', E);
  }).observe(drop);
} else {
  document.documentElement.classList.add('falling'); // logos rest in grey, and an entry he has reached (.on) shows its colours
  $('tools').innerHTML = tools.map(([, d]) => `<b><span><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span></b>`).join('');
  bits = [...$('tools').children].map(el => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, spin: 0, home: null }));
  // The mouse can push the tools too, and calls the board along the ground
  main.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { hand = { x: e.clientX - main.getBoundingClientRect().left, y: e.clientY }; wake(); } }, { passive: true });
  main.addEventListener('pointerleave', () => { hand = null; });
  ground.addEventListener('pointermove', e => { const r = ground.getBoundingClientRect(); call = e.clientX - r.left - r.width / 2; wake(); });
  ground.addEventListener('pointerleave', () => { call = null; });
  ground.addEventListener('click', e => { // a jump
    if (!landed) return; const r = ground.getBoundingClientRect(); call = e.clientX - r.left - r.width / 2; wake();
    const o = { duration: 620, easing: 'linear' }, up = [{ translate: '0 0', easing: 'cubic-bezier(.2,.7,.4,1)' }, { translate: '0 -58px', offset: .45, easing: 'cubic-bezier(.6,0,.8,.3)' }, { translate: '0 0' }];
    land.animate(up, o); $('board').animate([{ translate: '0 0', rotate: '0deg', easing: 'cubic-bezier(.2,.7,.4,1)' }, { rotate: '-16deg', offset: .2 }, { translate: '0 -56px', rotate: '0deg', offset: .45, easing: 'cubic-bezier(.6,0,.8,.3)' }, { translate: '0 0', rotate: '0deg' }], o);
  });
  addEventListener('scroll', wake, { passive: true }); new ResizeObserver(measure).observe(main); document.fonts.ready.then(measure);

  /* Section titles arrive letter by letter */
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -12% 0px' });
  for (const h of main.querySelectorAll('section:not(#hero) h2')) {
    const said = h.textContent; let n = 0;
    h.innerHTML = `<span class="sr"></span><span aria-hidden="true">${said.split(' ').map(w => `<span class="wd">${[...w].map(c => `<i style="--i:${n++}">${c}</i>`).join('')}</span>`).join(' ')}</span>`;
    h.firstChild.textContent = said; h.classList.add('letters'); io.observe(h);
  }
}
