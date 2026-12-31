import { kinds, projects, designs, skills, hobbies, timeline, services } from './content.js';
import { shapes, blockSvg } from './shapes.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const names = Object.keys(kinds);
let filter = 'all', scene;

/* A marker that slides to the current item, or the one being pointed at */
function marker(list, current) {
  const place = el => {
    if (!el) return list.style.setProperty('--o', 0);
    for (const [k, v] of [['--l', el.offsetLeft], ['--t', el.offsetTop], ['--w0', el.offsetWidth], ['--h', el.offsetHeight]]) list.style.setProperty(k, v + 'px');
    list.style.setProperty('--o', 1);
  };
  const rest = () => place(current());
  list.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') place(e.target.closest('a,button') || current()); });
  list.addEventListener('pointerleave', rest); new ResizeObserver(rest).observe(list);
  return rest;
}

/* Projects */
// One set of buttons filters the projects and rebuilds the blocks
$('switch').innerHTML = ['all', ...names].map(k => `<button type="button" data-k="${k}">${k === 'all' ? 'All work' : esc(kinds[k].name)}</button>`).join('');
const pickMark = marker($('switch'), () => $('switch').querySelector('[aria-pressed=true]'));
const shape = () => filter === 'all' ? 'dev' : filter;
const kindYear = p => [kinds[p.kind].name, p.year].filter(Boolean).map(esc).join(', ');
function drawProjects() {
  for (const b of $('switch').children) b.setAttribute('aria-pressed', b.dataset.k === filter);
  pickMark(); $('say').textContent = filter === 'all' ? 'Pick a kind of work and the blocks rebuild.' : kinds[filter].line;
  $('grid').innerHTML = projects.filter(p => filter === 'all' || p.kind === filter).map(p => `
    <a class="card" href="#${p.id}" style="view-transition-name:p-${p.id}">
      <span class="cover">${blockSvg(p.art)}</span>
      <b>${esc(p.title)}</b><small>${kindYear(p)}</small><span>${esc(p.short)}</span>
    </a>`).join('');
}
function setFilter(k) {
  if (k === filter) return;
  filter = k;
  if (scene) scene.show(shape()); else $('flat').innerHTML = blockSvg(shapes[shape()]);
  if (document.startViewTransition && !calm.matches) document.startViewTransition(drawProjects); else drawProjects();
}
$('flat').innerHTML = blockSvg(shapes.dev);
// The 3D library loads only when the visitor gets close to it
const near = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  near.disconnect();
  import('./scene.js').then(({ startScene }) => {
    scene = startScene($('stage'), $('slot'), shape(), loose => { $('knock').textContent = loose ? 'Put it back' : 'Knock it down'; });
    $('flat').remove(); $('knock').hidden = calm.matches;
    $('knock').onclick = () => scene.toggle();
  }).catch(() => {}); // no 3D here: the flat blocks stay and the buttons still work
}, { rootMargin: '250px' });
near.observe($('model'));
$('switch').onclick = e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.k); };
drawProjects();

/* Menu marker follows the section on screen */
let here = '';
const navMark = marker($('nav'), () => $('nav').querySelector('[aria-current]'));
const spy = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) here = e.target.id;
  for (const l of $('nav').children) l.hash === '#' + here ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
  navMark();
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

/* One project, opened from its link so it can be shared */
const box = $('project');
function route() {
  const p = projects.find(p => p.id === location.hash.slice(1));
  if (!p) { if (box.open) box.close(); return; }
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const links = (p.links || []).map(l => `<a class="btn full" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}<span class="sr"> (opens in a new tab)</span></a>`);
  if (designs.some(d => d.group === p.gallery)) links.push(`<a class="btn full" href="design.html#${p.gallery}">See the designs</a>`);
  $('detail').innerHTML = `<div class="cover">${blockSvg(p.art)}</div>
    <div class="words"><h2 id="ptitle" tabindex="-1">${esc(p.title)}</h2><p>${kindYear(p)}. Made with ${esc(p.tools)}.</p>
    <h3>The problem</h3><p>${esc(p.problem)}</p><h3>What I did</h3><p>${esc(p.did)}</p><h3>How it turned out</h3><p>${esc(p.result)}</p>
    ${links.length ? `<div class="row links">${links.join('')}</div>` : ''}
    <a class="btn" href="#${next.id}">Next: ${esc(next.title)}</a></div>`;
  if (!box.open) box.showModal();
  box.scrollTop = 0; $('ptitle').focus({ preventScroll: true });
}
box.addEventListener('close', () => { if (projects.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', '#projects'); });
box.addEventListener('click', e => { if (e.target === box || e.target.closest('#shut')) box.close(); });
addEventListener('hashchange', route); route();

/* About */
$('skills').innerHTML = Object.entries({ ...skills, Hobbies: hobbies }).filter(([, list]) => list.length).map(([name, list]) => `<div><dt>${esc(name)}</dt><dd>${list.map(esc).join(', ')}</dd></div>`).join('');
$('time').innerHTML = timeline.map(t => `<li><b>${esc(t.year)}</b><div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join('');
/* Services */
$('jobs').innerHTML = services.map((s, i) => `<details name="job"${i ? '' : ' open'}><summary>${esc(s.title)}</summary><p>${esc(s.text)}</p><p>${esc(s.get)}</p></details>`).join('');

/* Contact */
const checks = {
  name: v => v.trim() ? '' : 'Enter your name.',
  email: v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter an email like name@example.com.',
  message: v => v.trim().length > 9 ? '' : 'Write at least 10 characters so I know what you need.',
};
const check = id => { const m = checks[id]($(id).value); $(id + '-e').textContent = m; $(id).setAttribute('aria-invalid', !!m); return !m; };
for (const id in checks) $(id).addEventListener('input', () => { if ($(id).getAttribute('aria-invalid') === 'true') check(id); });
const SEND_TO = 'https://formspree.io/f/xwlbajer';
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget, button = form.querySelector('button');
  if (button.disabled) return;
  const bad = Object.keys(checks).filter(id => !check(id));
  if (bad.length) { $('sent').textContent = ''; return $(bad[0]).focus(); }
  button.disabled = true;
  $('sent').textContent = 'Sending...';
  try {
    const res = await fetch(SEND_TO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: $('name').value, email: $('email').value, message: $('message').value })
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    $('sent').textContent = 'Thanks! Your message was sent. I’ll reply by email.';
  } catch {
    $('sent').textContent = 'Sorry, that didn’t send. Please try again or message me on LinkedIn.';
  }
  button.disabled = false;
});
