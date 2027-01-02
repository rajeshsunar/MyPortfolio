// Draws one case study from cases.js. The address says which one: case-study.html?p=npl-predictor
import { projects } from './content.js';
import { cases } from './cases.js';

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const box = document.getElementById('content'), ids = Object.keys(cases);
const asked = new URLSearchParams(location.search).get('p'), id = ids.includes(asked) ? asked : null;
const project = i => projects.find(p => p.id === i), name = i => cases[i].title || project(i).title, link = i => `case-study.html?p=${i}`;

const rows = list => list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
const items = list => list.map(t => `<li>${esc(t)}</li>`).join('');
const pic = p => `<figure><img src="img/work/${esc(p.img)}.webp" width="${p.size[0]}" height="${p.size[1]}" alt="${esc(p.alt)}" loading="lazy" decoding="async">${p.note ? `<figcaption>${esc(p.note)}</figcaption>` : ''}</figure>`;
const NET = `<div class="net" role="img" aria-label="Diagram: the internet reaches the public subnet through an internet gateway. The private servers sit in a private subnet. They fetch updates through the NAT gateway in the public subnet, and nothing on the internet can reach them directly.">
  <b class="node">Internet</b><div class="vpc"><small>VPC</small><b class="node">Internet gateway</b>
  <div class="nets"><div class="subnet"><small>Public subnet</small><b class="node">NAT gateway</b></div><div class="subnet"><small>Private subnet</small><b class="node">Private servers</b></div></div>
  <p>Updates go out through the NAT gateway. Nothing comes in directly.</p></div></div>`;
const part = s => `<section><h2>${esc(s.title)}</h2><div>${[
  s.text && [s.text].flat().map(t => `<p>${esc(t)}</p>`).join(''),
  s.steps && `<ol class="flow">${s.steps.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`,
  s.net && NET,
  s.list && `<ul>${items(s.list)}</ul>`,
  s.rows && `<dl>${rows(s.rows)}</dl>`,
  s.table && `<div class="scroll" tabindex="0" role="region" aria-label="${esc(s.title)}"><table><thead><tr>${s.table.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  s.pics && s.pics.map(pic).join(''),
  s.todo && `<div class="todo"><b>To be added</b><ul>${items(s.todo)}</ul></div>`,
  s.go && `<p><a class="btn" href="${link(s.go[0])}">${esc(s.go[1])}</a></p>`,
].filter(Boolean).join('')}</div></section>`;

const meta = q => document.querySelector(q), url = meta('meta[property="og:url"]').content + (id ? `?p=${id}` : '');
const canon = document.createElement('link'); canon.rel = 'canonical'; canon.href = url; document.head.append(canon);
if (!id) {
  box.innerHTML = `<div class="start"><h1>Case studies</h1><p class="lead">${asked ? 'That one doesn’t exist, but these do.' : 'The longer stories behind the work.'}</p></div>
    <ul class="index">${ids.map(i => `<li><a href="${link(i)}">${esc(name(i))}</a><span>${esc(cases[i].lead)}</span></li>`).join('')}</ul>`;
} else {
  const c = cases[id], p = project(id), title = name(id), [back, label] = c.back || ['index.html#projects', 'Back to projects'];
  const facts = c.back || !p.tools || c.facts.some(f => f[0] === 'Tools') ? c.facts : [...c.facts, [p.toolsName || 'Built with', p.tools]];
  const links = c.back ? [] : p.links || [], ready = ids.filter(i => !project(i).draft), after = ready[(ready.indexOf(id) + 1) % ready.length];
  box.innerHTML = `<div class="start"><a class="back" href="${back}">${label}</a><h1>${esc(title)}</h1><p class="lead">${esc(c.lead)}</p>
    ${p.draft ? '<p class="draft">Draft: details to be added</p>' : ''}<dl class="facts">${rows(facts)}</dl>
    ${links.length ? `<div class="row">${links.map((l, i) => `<a class="btn${i ? '' : ' full'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}<span class="sr"> (opens in a new tab)</span></a>`).join('')}</div>` : ''}
  </div>${c.parts.map(part).join('')}<p class="after"><a class="btn" href="${link(after)}">Next: ${esc(name(after))}</a></p>`;
  document.title = `${title}: case study | Rajesh Sunar`;
  meta('meta[property="og:url"]').content = url; meta('meta[property="og:title"]').content = document.title;
  meta('meta[name=description]').content = meta('meta[property="og:description"]').content = c.lead;
  if (p.draft) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); }
}
