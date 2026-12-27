import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { shapes, tone } from './shapes.js';

const DEPTH = 3, FLOOR = -7.4, LEN = .75, WAIT = .55;
const rnd = () => Math.random() - .5;
const NONE = new THREE.Quaternion();

// stage: element the canvas fills. slot: element the model is framed in.
export function startScene(stage, slot, first, onLoose) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  const el = renderer.domElement;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 1, 200);
  scene.add(new THREE.HemisphereLight('#ffffff', '#c9c9cc', 1.9));
  const sun = new THREE.DirectionalLight('#ffffff', 2.4);
  sun.position.set(-9, 20, 13); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.blurSamples = 14; sun.shadow.bias = -.0006;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 18, bottom: -18, near: 1, far: 60 });
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ color: '#000', opacity: .2 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; floor.receiveShadow = true;
  scene.add(floor);

  // The shapes as lists of positions, one entry per block
  const sets = {};
  for (const k in shapes) {
    const rows = shapes[k], w = rows[0].length, h = rows.length; sets[k] = [];
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (c !== '.') for (let z = 0; z < DEPTH; z++) sets[k].push({ p: new THREE.Vector3(x - (w - 1) / 2, (h - 1) / 2 - y, z - 1), c });
    }));
  }
  const N = Math.max(...Object.values(sets).map(s => s.length));
  const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(.95, .95, .95, 2, .07), new THREE.MeshStandardMaterial({ roughness: .7 }), N);
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  scene.add(mesh);

  // Colours come from the page's CSS so they follow its theme
  const paint = {};
  function readColours() {
    const s = document.createElement('i'); stage.append(s);
    for (const c in tone) { s.style.color = `var(${tone[c]})`; paint[c] = new THREE.Color(getComputedStyle(s).color); }
    s.remove();
  }
  readColours();

  const blocks = Array.from({ length: N }, () => ({
    pos: new THREE.Vector3(rnd() * 30, 12 + Math.random() * 14, rnd() * 12), from: new THREE.Vector3(), to: new THREE.Vector3(),
    q: new THREE.Quaternion(), q0: new THREE.Quaternion(), vel: new THREE.Vector3(), turn: new THREE.Vector3(),
    size: 0, s0: 0, s1: 1, col: paint.b.clone(), c0: new THREE.Color(), c1: new THREE.Color(),
    push: new THREE.Vector3(), spin: rnd() * 5, wait: 0, arc: new THREE.Vector3(),
  }));
  const pose = new THREE.Object3D(), inv = new THREE.Matrix4(), qi = new THREE.Quaternion();
  let t0 = -1, moving = false, loose = false, kind;

  function assemble() {
    const set = sets[kind];
    if (loose) { inv.copy(pose.matrixWorld).invert(); qi.copy(pose.quaternion).invert(); }
    blocks.forEach((b, i) => {
      const cell = set[i % set.length];
      if (loose) { b.pos.applyMatrix4(inv); b.q.premultiply(qi); b.push.set(0, 0, 0); }
      b.from.copy(b.pos); b.q0.copy(b.q); b.to.copy(cell.p); b.s0 = b.size; b.s1 = i < set.length ? 1 : 0;
      b.c0.copy(b.col); b.c1.copy(paint[cell.c]);
      b.wait = (cell.p.x + 10) / 20 * WAIT; b.arc.set(rnd() * 5, rnd() * 5 + (loose ? 4 : 0), 2 + Math.random() * 4);
    });
    if (loose) { loose = false; onLoose(false); }
    t0 = performance.now(); moving = true; wake();
  }
  function show(k) { if (k !== kind) { kind = k; assemble(); } }

  // Knocking the model down: gravity, a floor, and blocks that push each other
  function knock(at) {
    if (loose || moving || still.matches) return;
    blocks.forEach(b => {
      b.pos.add(b.push).applyMatrix4(pose.matrixWorld); b.q.copy(pose.quaternion);
      const d = p.copy(b.pos).sub(at), far = Math.max(1, d.length());
      b.vel.copy(d).multiplyScalar(16 / (far * far)).add(want.set(rnd() * 5, 2 + Math.random() * 4, -3 / far + rnd() * 5));
      b.turn.set(rnd() * 8, rnd() * 8, rnd() * 8);
    });
    loose = true; last = performance.now(); onLoose(true); wake();
  }
  const cellsNow = new Map();
  let minX = -12, maxX = 12;
  function step(dt) {
    let fastest = 0;
    cellsNow.clear();
    for (const b of blocks) {
      if (b.size < .5) continue;
      b.vel.y -= 34 * dt; b.pos.addScaledVector(b.vel, dt);
      if (b.pos.y < FLOOR + .5) {
        b.pos.y = FLOOR + .5; b.vel.y = b.vel.y < -3 ? b.vel.y * -.38 : 0;
        b.vel.x *= .9; b.vel.z *= .9; b.turn.multiplyScalar(.8);
        flat(b, dt);
      }
      if (b.pos.x < minX || b.pos.x > maxX) { b.pos.x = Math.min(maxX, Math.max(minX, b.pos.x)); b.vel.x *= -.4; }
      if (Math.abs(b.pos.z) > 6) { b.pos.z = Math.sign(b.pos.z) * 6; b.vel.z *= -.4; }
      const s = b.turn.length();
      if (s > .01) b.q.premultiply(q.setFromAxisAngle(p.copy(b.turn).divideScalar(s), s * dt)).normalize();
      if (touch) {
        const dx = b.pos.x - hit.x, dz = b.pos.z - hit.z, d = Math.hypot(dx, dz);
        if (d < 2.4 && b.pos.y < FLOOR + 5) { const f = (2.4 - d) * 9 / (d + .2); b.vel.x += dx * f * dt * 6; b.vel.z += dz * f * dt * 6; b.vel.y += 26 * dt * (2.4 - d); b.turn.set(dz * 3, 0, -dx * 3); }
      }
      const key = cellKey(b.pos.x, b.pos.y, b.pos.z), list = cellsNow.get(key);
      if (list) list.push(b); else cellsNow.set(key, [b]);
    }
    for (const b of blocks) {
      if (b.size < .5) continue;
      for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++)
        for (const o of cellsNow.get(cellKey(b.pos.x + x, b.pos.y + y, b.pos.z + z)) || []) {
          if (o === b) continue;
          const d = p.copy(b.pos).sub(o.pos), l = d.length();
          if (l < .98 && l > .001) {
            d.multiplyScalar((.98 - l) / l * .3); b.pos.add(d); o.pos.sub(d);
            b.vel.addScaledVector(d, 2.5); o.vel.addScaledVector(d, -2.5);
            b.vel.multiplyScalar(.985);
          }
        }
      if (b.pos.y < FLOOR + .5) b.pos.y = FLOOR + .5;
      fastest = Math.max(fastest, b.vel.length());
    }
    return fastest;
  }
  const cellKey = (x, y, z) => (Math.floor(x) + 64) * 16384 + (Math.floor(y) + 64) * 128 + Math.floor(z) + 64;
  // Blocks on the floor settle onto their nearest flat side
  const e1 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), qf = new THREE.Quaternion();
  function flat(b, dt) {
    let best = 0, ax = 0;
    for (let i = 0; i < 3; i++) { e1.set(+(i === 0), +(i === 1), +(i === 2)).applyQuaternion(b.q); if (Math.abs(e1.y) > Math.abs(best)) { best = e1.y; ax = i; } }
    e1.set(+(ax === 0), +(ax === 1), +(ax === 2)).multiplyScalar(Math.sign(best) || 1).applyQuaternion(b.q);
    qf.setFromUnitVectors(e1, up); q.identity().slerp(qf, Math.min(1, dt * 14)); b.q.premultiply(q);
  }

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), hit = new THREE.Vector3(), front = new THREE.Plane();
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), want = new THREE.Vector3();
  let over = false, touch = false, drag = null, yaw = -.5, pitch = .16, yawT = yaw, pitchT = pitch, last = 0;
  const aim = e => { const r = el.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); over = true; wake(); };
  // Where the pointer meets the model's front, or the floor once it has fallen
  function meet() {
    ray.setFromCamera(ptr, camera);
    if (loose) front.set(up, -FLOOR - .6);
    else front.setFromNormalAndCoplanarPoint(want.set(0, 0, 1).transformDirection(pose.matrixWorld), p.set(0, 0, 1.5).applyMatrix4(pose.matrixWorld));
    return !!ray.ray.intersectPlane(front, hit);
  }
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: yawT, pitch: pitchT, far: 0 }; el.setPointerCapture(e.pointerId); aim(e); });
  el.addEventListener('pointermove', e => {
    aim(e);
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.far = Math.max(drag.far, Math.hypot(dx, dy));
    if (!loose) { yawT = drag.yaw + dx * .009; pitchT = Math.max(-.3, Math.min(.6, drag.pitch + dy * .006)); }
  });
  const drop = e => {
    if (e.type === 'pointerup' && drag && drag.far < 6 && !loose && meet()) {
      const l = p.copy(hit).applyMatrix4(inv.copy(pose.matrixWorld).invert());
      if (Math.abs(l.x) < 11 && Math.abs(l.y) < 8) knock(hit.clone());
    }
    drag = null; if (e.pointerType !== 'mouse') over = false; wake();
  };
  el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
  el.addEventListener('pointerleave', () => { over = false; wake(); });
  slot.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); yawT += e.key === 'ArrowLeft' ? -.3 : .3; wake();
  });

  let raf = 0, visible = true;
  function frame(now) {
    raf = 0;
    let busy = false;
    const k = still.matches ? 1 : .12;
    yaw += (yawT - yaw) * k; pitch += (pitchT - pitch) * k;
    if (Math.abs(yawT - yaw) + Math.abs(pitchT - pitch) > .0005) busy = true;
    pose.rotation.set(pitch, yaw, 0); pose.updateMatrixWorld();
    touch = over && !still.matches && meet();
    if (loose) {
      const dt = Math.min(.034, (now - last) / 1000); last = now;
      if (Math.max(step(dt / 2), step(dt / 2)) > .7 || touch) busy = true;
    } else if (touch) hit.applyMatrix4(inv.copy(pose.matrixWorld).invert());
    const t = (now - t0) / 1000;
    if (moving && (still.matches || t > LEN + WAIT)) moving = false; else if (moving) busy = true;
    blocks.forEach((b, i) => {
      if (loose) m.compose(b.pos, b.q, s.setScalar(Math.max(b.size, .0001)));
      else {
        const u = moving ? Math.max(0, Math.min(1, (t - b.wait) / LEN)) : 1, e = 1 - (1 - u) ** 3, arc = Math.sin(e * Math.PI);
        b.pos.lerpVectors(b.from, b.to, e).addScaledVector(b.arc, arc * .8);
        b.q.copy(b.q0).slerp(NONE, e);
        b.size = b.s0 + (b.s1 - b.s0) * e; b.col.lerpColors(b.c0, b.c1, e);
        want.set(0, 0, 0);
        if (touch && !drag) {
          const dx = b.to.x - hit.x, dy = b.to.y - hit.y, d = Math.hypot(dx, dy);
          if (d < 3) { const f = (1 - d / 3) ** 2; want.set(dx / (d + .3) * f * 1.4, dy / (d + .3) * f * 1.4, (b.to.z + 1.6) * f * 1.8); }
        }
        b.push.lerp(want, k);
        if (b.push.distanceToSquared(want) > .00002) busy = true;
        q.setFromEuler(eu.set(arc * b.spin + b.push.y * .35, arc * b.spin - b.push.x * .35, 0)).multiply(b.q);
        m.compose(p.copy(b.pos).add(b.push), q, s.setScalar(Math.max(b.size, .0001))).premultiply(pose.matrixWorld);
      }
      mesh.setMatrixAt(i, m); mesh.setColorAt(i, b.col);
    });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
    if (busy) wake();
  }
  // Draws only while something changes, which saves battery.
  function wake() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  const fit = () => {
    const W = stage.clientWidth, H = stage.clientHeight, a = stage.getBoundingClientRect(), r = slot.getBoundingClientRect();
    if (!r.width || !r.height || !W) return;
    renderer.setSize(W, H, false);
    const half = Math.tan(14 * Math.PI / 180); camera.aspect = r.width / r.height;
    camera.position.set(0, 4, Math.max(9 / half, 12.2 / (half * camera.aspect))); camera.lookAt(0, -.8, 0);
    // Frame the model in the slot while drawing over the whole stage
    camera.setViewOffset(r.width, r.height, a.left - r.left, a.top - r.top, W, H);
    camera.updateMatrixWorld();
    maxX = half * camera.aspect * camera.position.z * .92; minX = -maxX;
    wake();
  };
  const theme = () => {
    readColours(); const set = sets[kind];
    blocks.forEach((b, i) => { b.c1.copy(paint[set[i % set.length].c]); b.col.copy(b.c1); }); wake();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
  stage.append(el);
  show(first);
  const size = new ResizeObserver(fit); size.observe(stage); size.observe(slot);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); wake(); } }).observe(stage);
  return { show, toggle: () => loose ? assemble() : knock(want.set(-2, -1, 3).clone()) };
}
