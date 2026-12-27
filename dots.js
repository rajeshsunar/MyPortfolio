// The quiet background: a faint grid of dots that slides away from the pointer or a finger.
const GAP = 28, SIZE = 1.1, REACH = 120, PUSH = 20; // spacing, dot radius, how far it reacts, how far dots move
const cv = document.getElementById('dots'), g = cv.getContext('2d'), blue = document.getElementById('contact');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let w = 0, h = 0, ink = '', raf = 0, last = 0;
const to = { x: 0, y: 0, k: 0 }, p = { x: 0, y: 0, k: 0 }; // where the pointer is, and the softer point that follows it

function draw() {
  g.clearRect(0, 0, w, h);
  // Dots over the blue sections are drawn white
  const edge = blue.getBoundingClientRect().top, light = new Path2D(), dark = new Path2D();
  const x0 = (w % GAP) / 2, y0 = (h % GAP) / 2;
  for (let y = y0; y < h + 1; y += GAP) for (let x = x0; x < w + 1; x += GAP) {
    let X = x, Y = y;
    if (p.k > .004) {
      const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy);
      if (d < REACH && d > .01) { const f = (1 - d / REACH) ** 2 * PUSH * p.k / d * Math.min(1, d / 10); X += dx * f; Y += dy * f; }
    }
    const path = Y > edge ? light : dark;
    path.moveTo(X + SIZE, Y); path.arc(X, Y, SIZE, 0, 7);
  }
  g.fillStyle = ink; g.fill(dark);
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(light);
}
function frame(now) {
  raf = 0;
  const dt = Math.min(.05, (now - last) / 1000), a = 1 - Math.exp(-9 * dt), b = 1 - Math.exp(-(to.k ? 7 : 3) * dt); last = now;
  p.x += (to.x - p.x) * a; p.y += (to.y - p.y) * a; p.k += (to.k - p.k) * b;
  draw();
  if (Math.abs(to.x - p.x) + Math.abs(to.y - p.y) > .2 && p.k > .004 || Math.abs(to.k - p.k) > .004) wake();
}
function wake() { if (!raf) { if (performance.now() - last > 100) last = performance.now() - 16; raf = requestAnimationFrame(frame); } }
function push(x, y) {
  if (calm.matches) return;
  if (p.k < .02) { p.x = x; p.y = y; }
  to.x = x; to.y = y; to.k = 1; wake();
}
const rest = () => { to.k = 0; wake(); };

addEventListener('pointermove', e => { if (e.pointerType !== 'touch') push(e.clientX, e.clientY); }, { passive: true });
document.documentElement.addEventListener('pointerleave', rest);
for (const n of ['touchstart', 'touchmove']) addEventListener(n, e => push(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
for (const n of ['touchend', 'touchcancel']) addEventListener(n, rest, { passive: true });

let onBlue = false; // redraw on scroll only while the blue edge is on screen
addEventListener('scroll', () => { const now = blue.getBoundingClientRect().top < h; if (now || onBlue) wake(); onBlue = now; }, { passive: true });
const paint = () => { ink = getComputedStyle(cv).color; draw(); };
new ResizeObserver(() => {
  const r = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight;
  cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); paint();
}).observe(cv);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
