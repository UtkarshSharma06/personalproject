// Turns the shared header and footer into Turkish for the pages in public/tr/.
import { labels, links, words } from '../../src/data/nav-tr.js';

export { columns, examPaths, links } from '../../src/data/nav-tr.js';

// Names that stay the same in Turkish
const same = /^(Blog|Doubtster|English|Italiano|Türkçe|EN|IT|TR|Google Play|App Store|©|\d{4}|CEnT-S|TOLC \(CISIA\)|IMAT 2027)$/;

export function translate(html) {
  const own = new Set(Object.values(links).flat().map((l) => l.label));
  const missing = new Set();
  const out = html.replace(/>([^<>]+)(?=<)/g, (all, text) => {
    const key = words[text] !== undefined ? text : text.trim();
    if (!key) return all;
    if (words[key] !== undefined) return '>' + text.replace(key, () => words[key]);
    if (!same.test(key) && !own.has(key)) missing.add(key);
    return all;
  }).replace(/ (aria-label|title)="([^"]+)"/g, (all, name, text) => (labels[text] ? ` ${name}="${labels[text]}"` : all));
  if (missing.size) throw new Error(`tr.mjs has no Turkish for: ${[...missing].join(' | ')}`);
  return out;
}
