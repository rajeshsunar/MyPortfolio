// The hero: clear liquid that washes the portrait from teal to orange, and words that react to the mouse.
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover:hover) and (pointer:fine)');
const me = $('me'), cv = $('liquid'), pics = [...me.querySelectorAll('img')]; // 0 teal, 1 orange from the side, 2 orange from the front

/* ---------- Settings ---------- */
const SIZE = .15;  // width of the brush, as a part of the photo height
const STAY = 1.1;  // seconds before the liquid starts to pull back
const SIDE = 120, TOP = 60; // how far the liquid can run past the photo

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0,1); }`;
const NOISE = `
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }`;
// r: how much liquid. g and b: ripples on its surface, now and one step ago
const SIM = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D s; uniform vec2 px; uniform float asp, t, r, push, keep; uniform vec4 seg;
${NOISE}
void main(){
  vec4 c = texture(s,v);
  vec2 x = vec2(px.x,0), y = vec2(0,px.y), q = vec2(v.x*asp, v.y);
  float around = (texture(s,v+x).g+texture(s,v-x).g+texture(s,v+y).g+texture(s,v-y).g)*.25;
  float h = (2.*c.g - c.b + .9*(around-c.g))*.978;
  float e = .02, n = noise(q*5.+t*.25);
  vec2 flow = vec2(noise(q*5.+vec2(0,e)+t*.25)-n, n-noise(q*5.+vec2(e,0)+t*.25))/e*.0011; flow.y += .0006;
  vec2 b = v - flow;
  float m = mix(texture(s,b).r, (texture(s,b+x*1.5).r+texture(s,b-x*1.5).r+texture(s,b+y*1.5).r+texture(s,b-y*1.5).r)*.25, .22)*keep;
  if(r>0.){
    vec2 A = seg.xy, D = seg.zw-A; float d = length(q-A-D*clamp(dot(q-A,D)/max(dot(D,D),1e-6),0.,1.));
    m = max(m, smoothstep(r, r*.35, d)); h += push*exp(-d*d/(r*r*.12));
  }
  o = vec4(m, clamp(h,-1.,1.), c.g, 1);
}`;
const SHOW = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D s, A, B; uniform vec2 px, scale, shift; uniform float asp, t;
${NOISE}
float level(vec2 u){ return texture(s,u).r + (noise(vec2(u.x*asp,u.y)*7.+t*.35)-.5)*.34; }
vec4 pic(sampler2D i, vec2 u, vec2 off){
  vec4 a = texture(i,u+off*.88), g = texture(i,u+off), b = texture(i,u+off*1.12); // colours bend by different amounts, like in water
  return vec4(a.r,g.g,b.b,max(g.a,max(a.a,b.a)));
}
void main(){
  vec2 q = vec2(v.x,1.-v.y), u = q*scale+shift, x = vec2(px.x,0), y = vec2(0,px.y);
  float e = level(q);
  vec2 body = vec2(smoothstep(.3,.95,level(q+x))-smoothstep(.3,.95,level(q-x)), smoothstep(.3,.95,level(q+y))-smoothstep(.3,.95,level(q-y)));
  vec2 wave = vec2(texture(s,q+x).g-texture(s,q-x).g, texture(s,q+y).g-texture(s,q-y).g);
  float wet = smoothstep(.4,.47,e);
  vec2 bend = body*.38 + wave*.22;
  vec4 c = mix(pic(A,u,wave*.3), pic(B,u,-bend), wet);
  vec3 N = normalize(vec3(-(body*9.+wave*8.),1));
  float shine = pow(max(dot(reflect(-normalize(vec3(-.55,-.75,.6)),N),vec3(0,0,1)),0.),26.)*.85;
  float back = pow(max(dot(reflect(-normalize(vec3(.6,.8,.7)),N),vec3(0,0,1)),0.),30.)*.35;
  float inside = smoothstep(0.,.14,q.x)*smoothstep(0.,.14,1.-q.x)*smoothstep(0.,.08,q.y); // nothing shows at the canvas edge
  float rim = (1.-smoothstep(0.,.07,abs(e-.45)))*.3*smoothstep(.01,.05,length(body))*inside;
  c = mix(c, vec4(.36,.5,.95,1)*max(c.a,.45), rim);
  float light = (shine+back)*inside; c.rgb += light; c.a = min(1.,max(c.a,light));
  o = c;
}`;

let gl, sim, show, tex = [], buf = [], W = 0, H = 0, sw = 0, sh = 0;
let base = 0, over = 1, inside = false, flood = null, stroke = null, raf = 0, last = 0, active = 0, clock = 0, reset = false, left = 0;
const p = { x: 0, y: 0, tx: 0, ty: 0 }; let kick = 0;

function program(frag) {
  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); }
  gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error('link');
  const at = {}; for (let i = 0; i < gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(pr, i).name; at[n] = gl.getUniformLocation(pr, n); }
  return { pr, at };
}
function target() {
  const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, sw, sh, 0, gl.RGBA, gl.HALF_FLOAT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('no float textures');
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  return { t, f };
}
async function start() {
  gl = cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw Error('no webgl');
  await Promise.all(pics.map(i => i.decode()));
  sim = program(SIM); show = program(SHOW);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  tex = pics.map(i => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
  });
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  size(); new ResizeObserver(size).observe(me);
  me.classList.add('wet');
}
function size() {
  W = me.clientWidth; H = me.clientHeight; const w = W + SIDE * 2, h = H + TOP;
  if (!W || W > 1400 || H > 2200) return; // the stylesheet is not there yet
  const d = Math.min(devicePixelRatio, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d);
  for (const b of buf) { gl.deleteTexture(b.t); gl.deleteFramebuffer(b.f); }
  sh = 360; sw = Math.round(sh * w / h); buf = [target(), target()]; draw();
}
function draw() {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(show.pr); const u = show.at, w = W + SIDE * 2, h = H + TOP;
  [buf[0].t, tex[base], tex[over]].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
  gl.uniform1i(u.s, 0); gl.uniform1i(u.A, 1); gl.uniform1i(u.B, 2); gl.uniform2f(u.px, 1 / sw, 1 / sh); gl.uniform2f(u.scale, w / W, h / H); gl.uniform2f(u.shift, -SIDE / W, -TOP / H); gl.uniform1f(u.asp, w / h); gl.uniform1f(u.t, clock);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function step(dt, now) {
  clock += dt; const h = H + TOP, at = (x, y) => [(x + SIDE) / h, (y + TOP) / h], ox = p.x, oy = p.y;
  let r = 0, push = 0;
  if (stroke) { // the greeting: one wave across the jacket
    const k = (stroke.k += dt / 1.1); p.tx = W * (.05 + k * .9); p.ty = H * (.36 + Math.sin(k * 6) * .1); if (k >= 1) { stroke = null; left = now; }
  }
  if (inside || stroke) {
    p.x += (p.tx - p.x) * .3; p.y += (p.ty - p.y) * .3; r = SIZE * (stroke ? .8 : 1);
    push = Math.min(.035, Math.hypot(p.x - ox, p.y - oy) / h * 1.2);
  }
  let seg = [...at(ox, oy), ...at(p.x, p.y)];
  if (flood) { flood.r = Math.min(1.9, flood.r + dt * (.35 + flood.r * 2.2)); r = flood.r; seg = [...at(flood.x, flood.y), ...at(flood.x, flood.y)]; push = 0; }
  if (kick) { push -= kick; kick = 0; }
  gl.bindFramebuffer(gl.FRAMEBUFFER, buf[1].f); gl.viewport(0, 0, sw, sh); gl.useProgram(sim.pr); const u = sim.at;
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, buf[0].t); gl.uniform1i(u.s, 0); gl.uniform2f(u.px, 1 / sw, 1 / sh); gl.uniform1f(u.asp, sw / sh); gl.uniform1f(u.t, clock);
  gl.uniform1f(u.r, reset ? 0 : r); gl.uniform1f(u.push, push); gl.uniform1f(u.keep, reset ? 0 : inside || flood || now - left < 250 ? 1 - dt / (STAY * 1.4) : 1 - dt / (STAY * .75)); gl.uniform4f(u.seg, ...seg); reset = false;
  gl.drawArrays(gl.TRIANGLES, 0, 3); buf.reverse();
  if (flood?.turn && flood.r >= 1.9) { base = over; flood = null; reset = true; } // a tap leaves the new picture in place
}
function frame(now) {
  raf = 0; let n = Math.max(1, Math.min(3, Math.round((now - last) / 16.7))); last = now;
  while (n--) step(1 / 60, now);
  draw();
  if (inside || flood || stroke) active = now;
  if (now - active < 3500 && !document.hidden) wake();
}
function wake() { if (!raf && gl && buf.length) raf = requestAnimationFrame(frame); }
const spot = e => { const r = me.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

function flow(landed) {
  me.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = spot(e); stroke = null; base = 0; over = x < W / 2 ? 1 : 2; inside = true; p.x = p.tx = x; p.y = p.ty = y; last = performance.now(); wake();
  });
  me.addEventListener('pointermove', e => { if (inside) [p.tx, p.ty] = spot(e); });
  me.addEventListener('pointerleave', () => { if (inside) { inside = false; left = performance.now(); } });
  me.addEventListener('click', e => {
    const [x, y] = e.detail ? spot(e) : [W / 2, H * .3];
    if (e.pointerType === 'mouse' && e.detail) { kick = .5; return; } // a drop falls into the liquid
    if (flood) return;
    stroke = null; over = (base + 1) % 3; flood = { x, y, r: .02, turn: true }; last = performance.now(); wake();
  });
  // Pointing at a button washes the whole portrait
  document.querySelectorAll('.words1 .btn').forEach((b, i) => {
    const on = () => { if (flood?.turn || !mouse.matches) return; stroke = null; base = 0; over = i ? 1 : 2; flood = { x: W * 1.05, y: H * (.45 + i * .1), r: .04 }; last = performance.now(); wake(); };
    const off = () => { if (flood && !flood.turn) { flood = null; left = 0; } };
    b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off); b.addEventListener('focus', on); b.addEventListener('blur', off);
  });
  // The greeting, soon after the opening has landed him
  const greet = () => { if (!inside && !flood && scrollY < 200 && base === 0) { over = 1; stroke = { k: 0 }; p.x = p.tx = W * .05; p.y = p.ty = H * .36; last = performance.now(); wake(); } };
  setTimeout(greet, landed ? 300 : 900);
}
function plain() { // no 3D graphics or reduced motion: the pictures simply change
  let n = 0; me.addEventListener('click', () => { n = (n + 1) % 3; me.dataset.show = n; });
  if (calm.matches) return;
  me.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') me.dataset.show = spot(e)[0] < me.clientWidth / 2 ? 1 : 2; });
  me.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') me.dataset.show = 0; });
}
if (calm.matches) plain();
else {
  // The liquid is heavy to set up, so it waits for the opening to finish
  Promise.resolve(self.opening).then(landed => start().then(() => flow(landed), () => { me.classList.remove('wet'); plain(); }));
  cv.addEventListener('webglcontextlost', () => { me.classList.remove('wet'); gl = null; plain(); });
}

/* ---------- Words ---------- */
if (mouse.matches && !calm.matches) document.fonts.ready.then(() => {
  const hero = $('hero'), h1 = hero.querySelector('h1'), text = hero.querySelector('.words1 p'), said = h1.textContent;
  h1.innerHTML = `<span class="sr"></span><span aria-hidden="true">${said.split(' ').map(w => `<span class="wd">${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ')}</span>`;
  h1.firstChild.textContent = said;
  text.innerHTML = text.textContent.split(' ').map(w => `<span>${w}</span>`).join(' '); text.classList.add('lit');
  const letters = [...h1.querySelectorAll('i')], words = [...text.children], em = parseFloat(getComputedStyle(h1).fontSize);
  for (const [l, w] of letters.map(l => [l, l.getBoundingClientRect().width])) l.style.width = w / em + 'em'; // letters get bolder without moving their neighbours
  h1.classList.add('cut');
  const all = [...letters.map(el => ({ el, big: true, k: 0 })), ...words.map(el => ({ el, k: 0 }))];
  let spots = null, m = null, run = 0;
  const measure = () => { for (const o of all) o.el.style.transform = ''; const a = h1.getBoundingClientRect(); spots = { y: a.top + scrollY, w: innerWidth }; for (const o of all) { const r = o.el.getBoundingClientRect(); o.x = r.left + r.width / 2; o.y = r.top + r.height / 2 + scrollY; } };
  function tick() {
    run = 0; let moving = false;
    for (const o of all) {
      const dx = m ? o.x - m.x : 0, dy = m ? o.y - m.y : 0, d = Math.hypot(dx, dy), near = m ? Math.max(0, 1 - d / (o.big ? 170 : 130)) : 0, k = near * near * (3 - 2 * near);
      if (Math.abs(k - o.k) < .003 && k === 0 && o.k === 0) continue;
      o.k += (k - o.k) * .16; if (o.k < .003 && !k) o.k = 0; if (Math.abs(k - o.k) > .003) moving = true;
      if (o.big) { if (m && d) { o.ux = dx / d; o.uy = dy / d; } o.el.style.fontWeight = Math.round(500 + 200 * o.k); o.el.style.transform = o.k ? `translate(${(o.ux || 0) * o.k * 9}px,${(o.uy || 0) * o.k * 9 - o.k * 5}px)` : ''; }
      else o.el.style.setProperty('--n', o.k.toFixed(3));
    }
    if (moving) go();
  }
  const go = () => { if (!run) run = requestAnimationFrame(tick); };
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; if (!spots || spots.w !== innerWidth) measure();
    m = { x: e.clientX, y: e.clientY + scrollY }; go();
    hero.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3));
  });
  hero.addEventListener('pointerleave', () => { m = null; hero.style.setProperty('--px', 0); go(); });
  for (const b of hero.querySelectorAll('.btn')) b.addEventListener('pointerenter', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); });
});
