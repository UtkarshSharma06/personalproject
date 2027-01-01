// Writes the offer bar into index.html (every React page) and every page in
// public/. Change the offer here, then run:  npm run build:promo
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const offer = {
  code: 'NEW30',
  percent: 30,
  // Top Search Console queries, each linked to the page that answers it.
  // [exam, English, Italian, Turkish, link]
  links: [
    ['cents', 'CEnT-S mock test', 'Simulazione CEnT-S', 'CEnT-S deneme sınavı', '/cent-s-mock'],
    ['cents', 'CEnT-S exam sample paper', 'Esempi di domande CEnT-S', 'CEnT-S örnek sınav', '/cent-s-previous-year-papers-pdf'],
    ['imat', 'IMAT mock test', 'Simulazione IMAT', 'IMAT deneme sınavı', '/imat-mock'],
    ['bocconi', 'Bocconi mock test', 'Simulazione test Bocconi', 'Bocconi deneme sınavı', '/bocconi-mock-test'],
    ['cents', 'CEnT-S exam questions PDF', 'Domande CEnT-S in PDF', 'CEnT-S soruları PDF', '/cent-s-exam-preparation-book-pdf-free-download'],
    ['imat', 'IMAT past papers PDF', 'Prove IMAT passate in PDF', 'IMAT çıkmış sorular PDF', '/imat-past-papers'],
    ['imat', 'IMAT exam date 2027', 'Data IMAT 2027', 'IMAT 2027 sınav tarihi', '/imat-exam-dates-2027'],
    ['cents', 'CEnT-S preparation books', 'Libri CEnT-S', 'CEnT-S kitapları', '/best-books-for-cent-s-2027'],
    ['imat', 'IMAT syllabus 2027', 'Programma IMAT 2027', 'IMAT 2027 konuları', '/imat-syllabus-2027'],
    ['bocconi', 'Bocconi test sample PDF', 'Esempi test Bocconi in PDF', 'Bocconi örnek sorular PDF', '/bocconi-test-sample-questions-pdf'],
    ['cents', 'CEnT-S exam dates 2027', 'Date CEnT-S 2027', 'CEnT-S 2027 sınav tarihleri', '/cent-s-important-dates-2027'],
    ['imat', 'IMAT score calculator', 'Calcolo punteggio IMAT', 'IMAT puan hesaplama', '/imat-score-calculator'],
  ],
};

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const redirects = new Set(JSON.parse(read('vercel.json')).redirects.map((r) => r.source));
for (const [, , , , href] of offer.links) if (redirects.has(href)) throw new Error(`${href} redirects: link to the final address`);

const plane = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>';
const links = offer.links.map(([exam, en, it, tr, href]) =>
  `<li data-x="${exam}"><a href="${href}" data-it="${attr(it)}" data-tr="${attr(tr)}">${plane}<span>${en}</span></a></li>`).join('');

const css = transformSync(read('scripts/promo/bar.css'), { loader: 'css', minify: true }).code.trim();
const js = transformSync(
  read('scripts/promo/bar.js').replace(/__CODE__/g, offer.code).replace(/__PERCENT__/g, offer.percent),
  { minify: true, target: 'es2017', format: 'iife' }).code.trim();

const bar = `<!-- promo:start (scripts/promo, npm run build:promo) -->
<style>${css}</style>
<aside id="promo" class="promo" aria-label="Offer" data-nosnippet translate="no">
<p class="promo-t"><b>${offer.percent}% off</b> <span>every <a href="/pricing">plan</a> and <a href="/courses">course</a></span></p>
<button type="button" class="promo-k"><i>${offer.code}</i> <em>Copy</em></button>
<div class="promo-m"><ul>${links}</ul></div>
<button type="button" class="promo-x" aria-label="Close the offer"><svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m1 1 10 10M11 1 1 11"/></svg></button>
<span class="promo-s" role="status"></span>
</aside>
<script>${js}</script>
<!-- promo:end -->`;

const pages = ['index.html', ...['public', 'public/it', 'public/tr'].flatMap((d) => fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.html')).map((f) => `${d}/${f}`))];
let n = 0;
for (const file of pages) {
  const html = read(file);
  const clean = html.replace(/\n?<!-- promo:start[\s\S]*?<!-- promo:end -->/, '');
  const m = clean.match(/<\/head>\s*<body[^>]*>/i);
  if (!m) { console.log(`skipped ${file}: no page body`); continue; }
  const at = m.index + m[0].length;
  const out = `${clean.slice(0, at)}\n${bar}${clean.slice(at)}`;
  if (out !== html) { fs.writeFileSync(path.join(root, file), out); n++; }
}
console.log(`offer bar: ${(bar.length / 1024).toFixed(1)} KB, ${n} of ${pages.length} pages updated`);
