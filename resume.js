// The full-screen resume reader behind the Resume button, built from `cv` in content.js.
import { cv } from './content.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const reader = $('reader'), pages = $('pages');

/* One block per entry; a section title stays with its first entry */
const link = (s, url) => url ? `<a href="${esc(url)}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(s)}</a>` : esc(s);
const entry = e => e.label ? `<p><b>${esc(e.label)}:</b> ${esc(e.text)}</p>` : `<div class="top2"><h4>${link(e.title, e.url)}</h4>${e.when ? `<span class="when">${esc(e.when)}</span>` : ''}</div>
  ${e.sub ? `<p class="sub">${esc(e.sub)}${e.more ? `. ${link(e.more.text, e.more.url)}` : ''}</p>` : ''}${e.points ? `<ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}`;
const blocks = [`<div class="block"><h2>${esc(cv.name)}</h2><div class="reach">${cv.contact.map(c => `<span>${link(c.text, c.url)}</span>`).join('')}</div></div>`,
  ...cv.sections.flatMap(s => s.entries.map((e, i) => `<div class="block${i ? '' : ' head'}${e.label ? ' line' : ''}">${i ? '' : `<h3>${esc(s.title)}</h3>`}${entry(e)}</div>`))];

/* Fill A4 pages block by block, so an entry is never split */
function split(all) {
  const box = document.createElement('div'); box.className = 'fit gauge'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<div class="sheet">${all.join('')}</div>`; document.body.append(box);
  const sheet = box.firstChild, css = getComputedStyle(sheet), em = parseFloat(css.fontSize);
  const room = 794 * 297 / 210 - parseFloat(css.paddingTop) * 2 - em; // one line spare for rounding
  const out = [[]]; let used = 0;
  [...sheet.children].forEach((el, i) => {
    const h = el.getBoundingClientRect().height;
    if (used + h > room && out.at(-1).length) { out.push([]); used = 0; }
    out.at(-1).push(i); used += h;
  });
  box.remove(); return out;
}
function build() {
  pages.firstElementChild.innerHTML = split(blocks).map(p => `<div class="sheet">${p.map(i => blocks[i]).join('')}</div>`).join('');
}
build(); document.fonts.load('500 16px Instrument').then(build, () => {}); // again once the font is here, because it changes the line breaks

for (const a of document.querySelectorAll('[data-pdf]')) a.href = cv.pdf;
let opener = null;
for (const b of document.querySelectorAll('[data-resume]')) b.addEventListener('click', () => { opener = b; reader.showModal(); pages.scrollTop = 0; pages.focus({ preventScroll: true }); });
$('rshut').onclick = () => reader.close();
reader.addEventListener('close', () => { opener?.focus({ preventScroll: true }); opener = null; });
