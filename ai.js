// AI chat, project matcher and scroll reveal.
// Both AI tools ask api/chat.js, which knows only content.js. When it is off, busy or used up, answers.js takes over with simple rules.
import { projects, designs } from './content.js';
import { answer, matchJob } from './answers.js';

const $ = id => document.getElementById(id);
async function server(body) {
  const r = await fetch('api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
  if (r.status === 429) throw { error: 'limit' }; // ours or the Vercel Firewall's, which doesn't answer in our JSON
  const v = await r.json().catch(() => ({}));
  if (!r.ok) throw v; // { error: 'limit' }, 'busy', 'off' and so on
  return v;
}
let on = false; // is the AI available here?

const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- Ask-me chat ---------- */
// Only the question itself is sent. Earlier messages stay on the screen and nowhere else
const log = $('chatlog');
function bubble(who, text) {
  const d = document.createElement('div');
  d.className = 'msg ' + who; d.textContent = text;
  log.append(d); log.scrollTop = log.scrollHeight; return d;
}
let busy = false; // one question at a time, also from the suggestions
async function ask(q) {
  q = q.trim(); if (!q || busy) return;
  busy = true;
  bubble('me', q);
  const out = bubble('bot', 'Thinking…');
  $('chatin').value = ''; $('chatgo').disabled = true;
  let a;
  try {
    if (!on) throw {};
    a = (await server({ question: q })).answer;
  } catch (e) {
    a = answer(q);
    if (e?.error === 'limit') a += ' (You’ve reached the AI limit for now, so this is a simple built-in answer.)';
    else if (on) a += ' (The AI is busy, so this is a simple built-in answer.)';
  }
  out.textContent = a; log.scrollTop = log.scrollHeight;
  $('chatgo').disabled = busy = false;
}
$('chatform').addEventListener('submit', e => { e.preventDefault(); ask($('chatin').value); });
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });

/* ---------- Job matcher ---------- */
const chips = (name, list, how) => list?.length ? `<div class="need ${how}"><b>${name}</b><ul>${list.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
function find(id) { // the title and link of a project or a design group
  const p = projects.find(p => p.id === id), d = designs.find(d => d.id === id);
  return p ? [p.title, p.study ? `case-study.html?p=${id}` : `#${id}`] : [d?.title, `#design-${id}`];
}
function showMatch(v, how) {
  const box = $('mresult'), scored = Number.isFinite(v.score), some = [v.met, v.partly, v.missing].some(l => l?.length);
  const works = (v.matches || []).map(m => [...find(m.id), m.why]).filter(([title]) => title), jobs = v.experience || [];
  box.innerHTML = `<small id="mhow">${esc(how)}</small>
    ${scored ? `<p class="score"><b>${v.score}%</b> estimated match</p><div class="meter" aria-hidden="true"><i style="width:${v.score}%"></i></div>` : ''}
    <p>${esc(v.summary)}</p>
    ${chips('Matches', v.met, 'yes')}${chips('Partly: basics or courses', v.partly, 'partly')}${chips('Not on this portfolio', v.missing, 'no')}
    ${works.length ? `<h4>Projects to look at</h4><ol>${works.map(([t, href, why]) => `<li><a href="${esc(href)}">${esc(t)}</a><span>${esc(why)}</span></li>`).join('')}</ol>` : ''}
    ${jobs.length ? `<h4>Related experience</h4><ol>${jobs.map(j => `<li><b>${esc(j.title)}</b><span>${esc(j.why)}</span></li>`).join('')}</ol>` : ''}
    ${some ? `<p class="fine">${scored ? 'How the score works: a match counts 1, a partial one a half. The total is divided by the number of requirements found and rounded to the nearest 5. ' : 'There are too few requirements here for a score. '}This is only an estimate from this website’s content, not a hiring assessment.</p>` : ''}`;
  box.hidden = false; box.classList.remove('in'); requestAnimationFrame(() => box.classList.add('in'));
}
const MAX_JOB = $('jd').maxLength, number = n => n.toLocaleString('en');
function count() {
  const n = $('jd').value.length;
  $('jdcount').textContent = `${number(n)} of ${number(MAX_JOB)} characters.`;
  $('jdfull').textContent = n >= MAX_JOB ? 'That’s the limit, so a longer post is cut off here. Keep the part with tasks and requirements.' : '';
}
$('jd').addEventListener('input', count); count();
$('matchform').addEventListener('submit', async e => {
  e.preventDefault();
  const jd = $('jd').value.trim(), btn = $('matchgo');
  if (btn.disabled) return;
  if (jd.length < 15) return showMatch({ summary: 'Paste a few lines of the job description first.' }, '');
  btn.disabled = true; btn.textContent = 'Matching…';
  try {
    if (!on) throw {};
    showMatch(await server({ job: jd }), 'Compared by AI, using only this portfolio');
  } catch (e) {
    showMatch(matchJob(jd), `${e?.error === 'limit' ? 'AI limit reached for now. ' : on ? 'The AI is busy. ' : ''}Compared with a built-in skill list, without AI`);
  }
  btn.disabled = false; btn.textContent = 'Match my work';
});

/* ---------- Is the AI on? On a local server there is no api folder at work, so the built-in answers stay on ---------- */
fetch('api/chat').then(r => r.ok ? r.json() : {}).then(v => {
  on = v.on === true;
  for (const el of document.querySelectorAll('[data-ai]')) el.textContent = on ? 'AI on' : 'Basic mode, no AI';
  for (const el of document.querySelectorAll('[data-ai-note]')) el.hidden = !on;
}).catch(() => {});

/* ---------- Scroll reveal ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in self) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main section:not(#hero):not(#contact) > *:not(.still)').forEach(el => { el.classList.add('rv'); io.observe(el); });
  // Skills: each group draws its line, then its tags land one after the other
  $('skillset').classList.add('play');
  for (const s of document.querySelectorAll('.skill')) { s.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i)); io.observe(s); }
}
