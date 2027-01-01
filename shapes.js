// Block pictures for the kinds of work: a = ink, b = white, c = blue.
const code = () => {
  const rows = [];
  for (let r = 0; r < 9; r++) {
    const d = Math.abs(r - 4), row = Array(22).fill('.');
    row[d] = row[d + 1] = 'a'; row[21 - d] = row[20 - d] = 'a';
    const s = 12 - Math.floor(r / 2.2); row[s] = row[s + 1] = 'c';
    rows.push(row.join(''));
  }
  return rows;
};
const pencil = () => {
  const rows = [];
  for (let y = 14; y >= 0; y--) {
    let row = '';
    for (let x = 0; x < 15; x++) {
      const u = x + y, v = Math.abs(x - y);
      row += v > 3 || u > 25 || v > u / 2 + .5 ? '.' : u < 3 ? 'a' : u < 7 ? 'b' : u > 22 ? 'c' : u > 20 ? 'b' : 'a';
    }
    rows.push(row);
  }
  return rows;
};
export const shapes = {
  dev: code(),
  design: pencil(),
  learning: ['..bbbbbb..bbbbbb..', 'abbbbbbbbbbbbbbbba', 'abbccccbaabccccbba', 'abbbbbbbaabbbbbbba', 'abbccccbaabccccbba', 'abbbbbbbaabbbbbbba', 'abbcccbbaabcccbbba', 'abbbbbbbaabbbbbbba', 'aaaaaaabaabaaaaaaa', '.......aaaa.......'],
  qa: ['...............cc.','..............ccc.','.............ccc..','............ccc...','.aa........ccc....','.aaa......ccc.....','..aaa....ccc......','...aaa..ccc.......','....aaaccc........','.....aacc.........'],
  client: ['.....bbbbbb.....','.....b....b.....','aaaaaaaaaaaaaaaa','aaaaaaaaaaaaaaaa','aaaaaaaaaaaaaaaa','aaaaaaaccaaaaaaa','bbbbbbbccbbbbbbb','aaaaaaaaaaaaaaaa','aaaaaaaaaaaaaaaa','aaaaaaaaaaaaaaaa'],
};
// Each letter is a CSS colour variable, so light and dark themes both work.
export const tone = { a: '--k', b: '--w', c: '--acc' };
// Flat version, used for project covers and whenever 3D is unavailable.
export const blockSvg = rows => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" aria-hidden="true">${rows.map((row, y) =>
  [...row].map((c, x) => c === '.' ? '' : `<rect x="${x + .03}" y="${y + .03}" width=".94" height=".94" rx=".08" style="fill:var(${tone[c]});--d:${(x + y) * 18}ms"/>`).join('')).join('')}</svg>`;
