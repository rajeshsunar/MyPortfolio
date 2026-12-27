// The opening, once per visit, about a second and a half: blocks stack up into the shape of the portrait, then flip over into the photo.
// It runs in the head, before anything is painted. It is the only thing that hides the portrait, so if it fails the page is simply there.
// self.opening tells hero.js when it is over: true after a full opening, false when there was none or it was skipped.
self.opening = (() => {
  const WAIT = 1800; // ms: how long a slow photo may keep us waiting
  let seen = true;
  try { seen = !!sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch {} // no storage, no opening: it would play on every page load
  const root = document.documentElement;
  if (seen || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve(false);
  root.classList.add('opening');

  return new Promise(done => {
    const skips = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];
    let over = false, box;
    const end = played => {
      if (over) return; over = true;
      clearTimeout(late); root.classList.remove('opening'); for (const n of skips) removeEventListener(n, skip);
      done(played);
    };
    const skip = () => { end(false); box?.remove(); };
    const late = setTimeout(skip, WAIT);
    for (const n of skips) addEventListener(n, skip, { passive: true });

    // The head runs before the body exists, so look again every frame
    (function find() {
      if (over) return;
      const me = document.getElementById('me'), photo = me?.querySelector('img');
      if (!photo) return requestAnimationFrame(find);
      photo.decode().then(() => requestAnimationFrame(() => over || (scrollY > 40 ? skip() : build(me, photo))), skip);
    })();

    function build(me, photo) {
      clearTimeout(late);
      const COLS = 16, W = me.offsetWidth, H = me.offsetHeight, size = W / COLS, rows = Math.ceil(H / size), above = Math.min(110, W * .28), d = Math.min(devicePixelRatio, 2);
      const cv = box = document.createElement('canvas'), g = cv.getContext('2d');
      cv.id = 'build'; cv.setAttribute('aria-hidden', 'true'); cv.width = Math.round(W * d); cv.height = Math.round((H + above) * d);
      cv.style.cssText = `left:${me.offsetLeft}px;top:${me.offsetTop - above}px;width:${W}px;height:${H + above}px`; me.parentElement.append(cv);
      // The photo made very small gives one colour per block, and that picks one of four tones
      const tiny = document.createElement('canvas'), t = tiny.getContext('2d', { willReadFrequently: true }), N = 4; tiny.width = COLS * N; tiny.height = rows * N;
      t.imageSmoothingQuality = 'high'; t.drawImage(photo, 0, 0, COLS * N, H / size * N);
      const px = t.getImageData(0, 0, COLS * N, rows * N).data, probe = getComputedStyle(cv);
      const [ink, blue, mid, pale] = ['--ink', '--mark', '--mid', '--pale'].map(n => { cv.style.color = `var(${n})`; return probe.color; });
      const cells = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) {
        let r = 0, G = 0, b = 0, a = 0;
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = ((y * N + j) * COLS * N + x * N + i) * 4, k = px[o + 3]; r += px[o] * k; G += px[o + 1] * k; b += px[o + 2] * k; a += k; }
        if (!a) continue; r /= a; G /= a; b /= a; const light = (r * .3 + G * .59 + b * .11) / 255;
        cells.push({ x, y, solid: a / (N * N) > 115, tone: b > r + 45 ? blue : light < .17 ? ink : light < .52 ? mid : pale,
          come: (1 - y / rows) * 430 + Math.random() * 130, turn: 720 + y / rows * 330 + Math.random() * 130 });
      }
      const COME = 260, TURN = 230, last = 720 + 330 + 130 + TURN, X = x => Math.round(x * size * d), Y = y => Math.round((above + y * size) * d), sx = photo.naturalWidth / (W * d), sy = photo.naturalHeight / (H * d), top = Y(0);
      let t0;
      requestAnimationFrame(function paint(now) {
        if (over) return; t0 ??= now; const ms = now - t0;
        if (ms >= last) { end(true); cv.remove(); return; }
        g.clearRect(0, 0, cv.width, cv.height);
        for (const c of cells) {
          const x = X(c.x), y = Y(c.y), w = X(c.x + 1) - x, h = Math.min(Y(c.y + 1), cv.height) - y, k = Math.min(1, (ms - c.turn) / TURN); if (h <= 0) continue;
          const patch = (w2, a) => { g.globalAlpha = a; g.drawImage(photo, x * sx, (y - top) * sy, w * sx, h * sy, x + (w - w2) / 2, y, w2, h); };
          if (!c.solid) { if (k > 0) patch(w, k); continue; } // the soft edge of the photo just fades in
          if (k >= .5) { patch(k === 1 ? w : w * Math.sin((k - .5) * Math.PI), 1); continue; }
          const q = (ms - c.come) / COME; if (q <= 0) continue;
          const e = 1 - (1 - Math.min(1, q)) ** 3, w2 = w * .94 * (k > 0 ? Math.cos(k * Math.PI) : 1);
          g.globalAlpha = Math.min(1, q * 3); g.fillStyle = c.tone; g.beginPath(); g.roundRect(x + (w - w2) / 2, y + h * .03 - (1 - e) * above * d * .9, w2, h * .94, w * .08); g.fill();
        }
        requestAnimationFrame(paint);
      });
    }
  });
})();
