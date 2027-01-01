// Logos of organisations, on small white tiles. The list is `orgs` in content.js; an id that is not in it shows nothing.
import { orgs } from './content.js';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// ids: from `org`. text: the words shown beside it; when they already say the name, the picture stays silent for screen readers.
// links: only the full views link to a website.
export function logos(ids = [], text = '', links = false) {
  const tiles = ids.map(id => orgs.find(o => o.id === id)).filter(Boolean).slice(0, 2).map(o => {
    // Wide logos get less height than square ones, so they look equally strong
    const high = Math.min(.68, .68 * (o.height / o.width) ** .18, 106 / 44 * o.height / o.width).toFixed(3), link = links && o.url;
    const img = `<img src="img/logos/${esc(o.logo)}" width="${o.width}" height="${o.height}" alt="${link || text.includes(o.name) ? '' : esc(o.name)}" style="--high:${high}" loading="lazy" decoding="async">`;
    return link ? `<a class="logo" href="${esc(o.url)}" target="_blank" rel="noopener" aria-label="${esc(o.name)}, website (opens in a new tab)">${img}</a>` : `<span class="logo">${img}</span>`;
  });
  return tiles.length ? `<span class="logos">${tiles.join('')}</span>` : '';
}
// A line of text with its logo beside it. Without a logo the line stays as it was.
export const beside = (line, tiles) => tiles ? `<div class="who">${line}${tiles}</div>` : line;
