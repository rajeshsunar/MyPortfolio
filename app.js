import { kinds, projects, designs, skills, proof, hobbies, timeline, services } from './content.js';
import { shapes, blockSvg } from './shapes.js';
import { logos, beside } from './logos.js';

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

/* Featured projects */
const out = l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}<span class="sr"> (opens in a new tab)</span></a>`;
const cover = ({ img, size, alt, flow, todo }) => img ? `<img src="img/work/${esc(img)}.webp" width="${size[0]}" height="${size[1]}" alt="${esc(alt)}" loading="lazy" decoding="async">`
  : flow ? `<ol class="flow">${flow.map(f => `<li><b>${esc(f)}</b></li>`).join('')}</ol>` : `<p class="gap">${esc(todo)}</p>`;
const row = ([k, v]) => v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '';
$('featured').innerHTML = projects.filter(p => p.featured).sort((a, b) => !!a.draft - !!b.draft).map(p => `<article class="feat">
    <div class="shot2">${cover(p.cover)}</div>
    <div class="info"><p class="cat">${[p.category, p.year].filter(Boolean).map(esc).join(', ')}</p><h3>${esc(p.title)}</h3>
      ${p.draft ? `<p class="draft">Draft: details to be added</p><p>${esc(p.short)}</p>` : ''}
      <dl>${[['Problem', !p.draft && p.problem], ['My part', p.did], ['Outcome', p.result], [p.toolsName || 'Built with', p.tools]].map(row).join('')}</dl>
      <div class="row"><a class="btn full" href="case-study.html?p=${p.id}">Case study<span class="sr">: ${esc(p.title)}</span></a>${(p.links || []).map(out).join('')}</div></div>
  </article>`).join('');

/* More projects */
const rest = projects.filter(p => !p.featured);
// One set of buttons filters the projects and rebuilds the blocks
$('switch').innerHTML = ['all', ...names].map(k => `<button type="button" data-k="${k}">${k === 'all' ? 'All work' : esc(kinds[k].name)}</button>`).join('');
const pickMark = marker($('switch'), () => $('switch').querySelector('[aria-pressed=true]'));
const shape = () => filter === 'all' ? 'dev' : filter;
const kindYear = p => [kinds[p.kind].name, p.year].filter(Boolean).map(esc).join(', ');
function drawProjects() {
  for (const b of $('switch').children) b.setAttribute('aria-pressed', b.dataset.k === filter);
  $('todesign').hidden = filter !== 'design' || !designs.length;
  pickMark(); $('say').textContent = filter === 'all' ? 'Pick a kind of work and the blocks rebuild.' : kinds[filter].line;
  $('grid').innerHTML = rest.filter(p => filter === 'all' || p.kind === filter).map(p => `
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
  if (p.study) links.unshift(`<a class="btn full" href="case-study.html?p=${p.id}">Read the case study</a>`);
  if (designs.some(d => d.id === p.gallery)) links.push(`<a class="btn full" href="#design-${p.gallery}">See the designs</a>`);
  $('detail').innerHTML = `<div class="cover">${blockSvg(p.art)}</div>
    <div class="words"><h2 id="ptitle" tabindex="-1">${esc(p.title)}</h2>${beside(`<p>${kindYear(p)}.${p.tools ? ` ${p.toolsName ? esc(p.toolsName) + ':' : 'Made with'} ${esc(p.tools)}.` : ''}</p>`, logos(p.org, [p.title, p.problem, p.did, p.result].join(' '), true))}
    <h3>The problem</h3><p>${esc(p.problem)}</p><h3>What I did</h3><p>${esc(p.did)}</p><h3>How it turned out</h3><p>${esc(p.result)}</p>
    ${links.length ? `<div class="row links">${links.join('')}</div>` : ''}
    <a class="btn" href="#${next.id}">Next: ${esc(next.title)}</a></div>`;
  if (!box.open) box.showModal();
  box.scrollTop = 0; $('ptitle').focus({ preventScroll: true });
}
box.addEventListener('close', () => { if (projects.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', '#projects'); });
box.addEventListener('click', e => { if (e.target === box || e.target.closest('#shut')) box.close(); });
addEventListener('hashchange', route); route();

/* Skills */
const LEVELS = [['used', 'Used in projects and jobs'], ['basic', 'From courses, or the basics'], ['learning', 'Learning now']];
// A skill with proof is a button that lists where it was used. Without proof it is a plain tag
const shown = t => (proof[t] || []).map(([id, why]) => ({ why, p: projects.find(p => p.id === id && !p.draft), d: designs.find(d => d.id === id) })).filter(x => x.p || x.d);
const tag = t => { const n = shown(t).length; return `<li>${n ? `<button type="button" class="tag" popovertarget="proof" data-skill="${esc(t)}">${esc(t)}<small aria-hidden="true">${n}</small><span class="sr">, shown in ${n} ${n > 1 ? 'projects' : 'project'}</span></button>` : `<span class="tag">${esc(t)}</span>`}</li>`; };
$('skillset').innerHTML = Object.entries(skills).map(([name, g]) => `<div class="skill"><h3>${esc(name)}</h3><dl>${LEVELS.filter(([k]) => g[k]?.length).map(([k, label]) => `<div class="${k}"><dt>${label}</dt><dd><ul>${g[k].map(tag).join('')}</ul></dd></div>`).join('')}</dl></div>`).join('');

const note = $('proof'); let from;
$('skillset').addEventListener('click', e => { // fills the list just before the browser opens it
  const b = e.target.closest('button'); if (!b) return;
  if (b !== from && note.matches(':popover-open')) note.hidePopover(); // another skill: the browser then opens it again here
  from = b;
  note.innerHTML = `<p id="proofname"><b>${esc(b.dataset.skill)}</b></p><ul>${shown(b.dataset.skill).map(({ why, p, d }) => `<li><a href="${d ? `#design-${d.id}` : p.study ? `case-study.html?p=${p.id}` : `#${p.id}`}">${esc((p || d).title)}</a><span>${esc(why)}</span></li>`).join('')}</ul>`;
});
note.addEventListener('toggle', e => {
  const open = e.newState === 'open'; note.classList.toggle('on', open); if (!open) return;
  const r = from.getBoundingClientRect(), w = note.offsetWidth, h = note.offsetHeight, above = r.bottom + h + 20 > innerHeight && r.top - h - 8 > 64;
  note.style.left = Math.max(12, Math.min(r.left, document.documentElement.clientWidth - w - 12)) + scrollX + 'px'; note.style.top = (above ? r.top - h - 8 : r.bottom + 8) + scrollY + 'px';
  const over = r.bottom + h + 20 - innerHeight; if (!above && over > 0) scrollBy(0, Math.min(over, r.top - 72)); // a long list on a short screen
});
note.addEventListener('click', e => { if (e.target.closest('a')) note.hidePopover(); });
addEventListener('scroll', () => { if (note.classList.contains('on')) { const r = from.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight) note.hidePopover(); } }, { passive: true });

/* About and experience */
if (hobbies.length) { $('hobbies').textContent = `Outside of work: ${hobbies.join(', ')}.`; $('hobbies').hidden = false; }
$('time').innerHTML = timeline.map(t => `<li>${beside(`<b>${esc(t.year)}</b>`, logos(t.org, t.title + ' ' + t.text))}<div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${t.study ? `<a href="case-study.html?p=${t.study}">Read the case study<span class="sr">: ${esc(t.title)}</span></a>` : ''}</div></li>`).join('');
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
  button.textContent = 'Sending…'; $('sent').textContent = '';
  try {
    const res = await fetch(SEND_TO, {
      method: 'POST', signal: AbortSignal.timeout(20000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: $('name').value, email: $('email').value, message: $('message').value, _gotcha: $('gotcha').value })
    });
    if (!res.ok) throw new Error(res.status === 429 ? 'Too many messages were sent just now. Please wait a minute.' : 'Sorry, that didn’t send.');
    form.reset();
    $('sent').textContent = 'Thanks! Your message was sent. I’ll reply by email.';
  } catch (err) {
    const why = navigator.onLine === false ? 'You seem to be offline.' : err.name === 'TimeoutError' ? 'That took too long, so I can’t tell if it was sent.' : err.name === 'Error' ? err.message : 'Sorry, that didn’t send.';
    $('sent').textContent = `${why} Your text is still here, so you can try again or message me on LinkedIn.`;
  }
  button.disabled = false; button.textContent = 'Send message';
});
