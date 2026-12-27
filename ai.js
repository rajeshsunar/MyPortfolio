// AI chat, project matcher and scroll reveal.
// Both AI tools read only from content.js. Without Claude they fall back to a keyword search.
import { person, kinds, projects, skills, hobbies, timeline, services, certificates, cv } from './content.js';

const $ = id => document.getElementById(id);
const facts = JSON.stringify({ person, kinds, projects: projects.map(({ art, ...p }) => p), skills, hobbies, timeline, services, certificates, cv });
const brief = `You answer visitors' questions on ${person.name}'s portfolio website, referring to ${person.name} by name (never use he or she). Use ONLY the facts below. If the facts don't cover something, say you don't know and suggest using the contact form. Keep answers to 2-4 short sentences, friendly and plain. No markdown.\n\nFACTS:\n${facts}`;
let sample = null;

/* ---------- local fallback: keyword search over content.js ---------- */
const words = s => (String(s).toLowerCase().match(/[a-z0-9+#.]{2,}/g) || []).map(w => w.replace(/\.+$/, '')).filter(w => !STOP.has(w));
const STOP = new Set('the and for with you your are was has have this that what does did can how who his her their our from about any into job role will work skills skill experience years year use using used able strong good team a an of to in on is it as at be or by we'.split(' '));
const textOf = p => [p.title, p.tools, p.short, p.did, p.problem, kinds[p.kind].name].join(' ');
function score(q) {
  const qs = new Set(words(q));
  const proj = projects.map(p => {
    const hit = [...new Set(words(textOf(p)))].filter(w => qs.has(w));
    return { p, hit, n: hit.length };
  }).filter(x => x.n).sort((a, b) => b.n - a.n);
  const sk = Object.values(skills).flat().filter(s => words(s).some(w => qs.has(w)));
  return { proj, sk };
}

/* ---------- Ask-me chat ---------- */
const log = $('chatlog'), history = [];
function bubble(who, text) {
  const d = document.createElement('div');
  d.className = 'msg ' + who; d.textContent = text;
  log.append(d); log.scrollTop = log.scrollHeight; return d;
}
function localAnswer(q) {
  const { proj, sk } = score(q);
  if (!proj.length && !sk.length) { // nothing in the projects or skills: look through the CV
    const qs = new Set(words(q)), text = e => [e.title, e.label, e.sub, e.text, ...(e.points || [])].filter(Boolean).join('. ');
    const best = cv.sections.flatMap(s => s.entries.map(e => ({ s, e, n: new Set(words(s.title + ' ' + text(e)).filter(w => qs.has(w))).size }))).sort((a, b) => b.n - a.n)[0];
    if (best.n) return `From the resume, under ${best.s.title}: ${[best.e.title || best.e.label, best.e.when].filter(Boolean).join(', ')}. ${best.e.text || best.e.sub || best.e.points[0]}.`.replace(/\.\.$/, '.');
  }
  if (!proj.length && !sk.length) return `I couldn't find that in ${person.name}'s portfolio. The contact form below is the best way to ask directly.`;
  let a = '';
  if (sk.length) a += `${person.name} lists ${sk.slice(0, 5).join(', ')} on this portfolio. `;
  if (proj.length) a += `Related work: ${proj.slice(0, 3).map(x => `${x.p.title} (${x.p.short.replace(/\.$/, '')})`).join('; ')}.`;
  return a.trim();
}
async function ask(q) {
  q = q.trim(); if (!q) return;
  bubble('me', q);
  const out = bubble('bot', 'Thinking…');
  $('chatin').value = ''; $('chatgo').disabled = true;
  history.push({ role: 'user', content: history.length ? q : `${brief}\n\nVisitor's question: ${q}` });
  try {
    if (!sample) throw { code: 'none' };
    const r = await sample(history, { cache: false, onText: ({ text }) => { out.textContent = text; log.scrollTop = log.scrollHeight; } });
    out.textContent = r.text; history.push({ role: 'assistant', content: r.text });
  } catch (e) {
    const a = localAnswer(q); out.textContent = a; history.push({ role: 'assistant', content: a });
    if (e?.code === 'rate_limited') out.textContent += ' (AI is busy, so this is a quick keyword answer.)';
  }
  $('chatgo').disabled = false;
}
$('chatform').addEventListener('submit', e => { e.preventDefault(); ask($('chatin').value); });
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });

/* ---------- Project matcher ---------- */
function showMatch(list, sk, summary, how) {
  $('mresult').hidden = false;
  $('mhow').textContent = how;
  $('msum').textContent = summary;
  const ul = $('mlist'); ul.replaceChildren();
  for (const { id, why } of list) {
    const p = projects.find(x => x.id === id); if (!p) continue;
    const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
    a.href = '#' + p.id; a.textContent = p.title; s.textContent = why;
    li.append(a, s); ul.append(li);
  }
  const box = $('mskills'); box.replaceChildren();
  for (const k of sk) { const b = document.createElement('span'); b.textContent = k; box.append(b); }
  $('mresult').classList.remove('in'); requestAnimationFrame(() => $('mresult').classList.add('in'));
}
$('matchform').addEventListener('submit', async e => {
  e.preventDefault();
  const jd = $('jd').value.trim();
  if (jd.length < 15) { $('mhow').textContent = ''; $('mresult').hidden = false; $('msum').textContent = 'Paste a few lines of the job description first.'; $('mlist').replaceChildren(); $('mskills').replaceChildren(); return; }
  const btn = $('matchgo'); btn.disabled = true; btn.textContent = 'Matching…';
  try {
    if (!sample) throw 0;
    const v = await sample.json(`Match this job description to ${person.name}'s portfolio. Use ONLY the facts.\n\nFACTS:\n${facts}\n\nJOB DESCRIPTION:\n${jd.slice(0, 4000)}\n\nReturn JSON: {"summary": "one or two plain sentences on how well the portfolio fits and the main gap, if any", "matches": [{"id": "project id from facts", "why": "one short sentence"}] (best 3 at most), "skills": ["skills from the facts that the job asks for"]}`);
    showMatch((v.matches || []).slice(0, 3), (v.skills || []).slice(0, 10).map(String), String(v.summary || ''), 'Matched by AI from this portfolio');
  } catch {
    const { proj, sk } = score(jd);
    showMatch(proj.slice(0, 3).map(x => ({ id: x.p.id, why: 'Shares: ' + x.hit.slice(0, 5).join(', ') })), sk,
      proj.length ? `${proj.length} of ${projects.length} projects share words with this job.` : 'No close keyword matches. The AI chat or the contact form can help.', 'Keyword match');
  }
  btn.disabled = false; btn.textContent = 'Match my work';
});

/* ---------- Light up AI when Claude is available ---------- */
self.claude?.use?.('sample').then(s => {
  sample = s;
  for (const el of document.querySelectorAll('[data-ai]')) el.textContent = s ? 'AI on' : 'Keyword mode';
}).catch(() => {});

/* ---------- Scroll reveal ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in self) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main section:not(#hero):not(#contact) > *:not(.still)').forEach(el => { el.classList.add('rv'); io.observe(el); });
}
