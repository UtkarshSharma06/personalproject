// Writes the plain guide pages in public/ from src/data/guides/plain.js.
// Then run build:chrome and build:promo, or all three with:  npm run build:guides
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import guides from '../../src/data/guides/plain.js';
import imat from '../../src/data/guides/imat.js';
import { inline } from '../../src/data/guides/format.js';
import { pages } from '../site-chrome/pages.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const site = 'https://italostudy.com';
const published = '2026-11-14';
const updated = '2026-12-28';
const updatedText = 'December 2026';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (text) => inline(text).map((part) => {
  if (part.href) return `<a href="${esc(part.href)}"${/^https?:/.test(part.href) && !part.href.includes('italostudy.com') ? ' target="_blank" rel="noopener"' : ''}>${esc(part.text)}</a>`;
  return part.bold ? `<strong>${esc(part.text)}</strong>` : esc(part.text);
}).join('');
const plain = (text) => inline(text).map((part) => part.text).join('');

const list = (tag, items) => `<${tag}>\n${items.map((i) => `<li>${rich(i)}</li>`).join('\n')}\n</${tag}>`;
const block = (b) => {
  if (b.type === 'p') return `<p>${rich(b.text)}</p>`;
  if (b.type === 'h3') return `<h3>${rich(b.text)}</h3>`;
  if (b.type === 'note') return `<div class="tip-box">${rich(b.text)}</div>`;
  if (b.type === 'table') {
    return `<div class="table-wrap"><table class="compare-table">
<thead><tr>${b.head.map((h) => `<th scope="col">${rich(h)}</th>`).join('')}</tr></thead>
<tbody>
${b.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${rich(c)}</td>` : `<th scope="row">${rich(c)}</th>`)).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
  }
  return list(b.type, b.items);
};

const cta = (slug, place) => {
  const cents = slug.startsWith('cent-s');
  const [title, text] = cents
    ? ['Sit a free CEnT-S mock test', '65 questions in 140 minutes, with the real timing for each section and −0.25 for a wrong answer.']
    : ['Sit a free IMAT mock test', '60 questions in 100 minutes, with −0.4 for a wrong answer and an explanation for each one.'];
  return `<div class="cta-box">
<h2>${title}</h2>
<p>${text}</p>
<a href="https://app.italostudy.com/auth?redirect=practice&amp;utm_source=seo&amp;utm_medium=${slug}&amp;utm_campaign=cta-${place}" class="btn-white">Start free</a>
</div>`;
};

// The estimator reads the cut-off table of /imat-cutoff-trends-2027, so both always agree.
const cutoffs = imat['imat-cutoff-trends-2027'].lead.find((b) => b.type === 'table').rows;
const estimator = `<div class="tool-card" id="estimator">
<label for="scoreInput">Your IMAT or mock test score, out of 90</label>
<input id="scoreInput" type="number" inputmode="decimal" min="-24" max="90" step="0.1" value="68">
<p id="scoreResult" role="status">With 68, you would have won an EU seat at 8 of 18 universities in the first round of 2026.</p>
<div class="table-wrap"><table class="compare-table" id="cutoffTable">
<thead><tr><th scope="col">University</th><th scope="col">EU 2026</th><th scope="col">EU 2025</th><th scope="col">Non-EU 2026</th><th scope="col">Seats EU / non-EU</th></tr></thead>
<tbody>
${cutoffs.map(([name, ...cells]) => `<tr><th scope="row">${esc(name)}</th>${cells.map((c, i) => (i < 3 && !Number.isNaN(Number(c)) ? `<td data-cut="${c}">${c}</td>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('\n')}
</tbody></table></div>
<p class="small">Green means your score was high enough. Score of the last person admitted in the first ranking of that year.</p>
</div>
<script>
(function () {
  var input = document.getElementById('scoreInput'), out = document.getElementById('scoreResult');
  var rows = [].slice.call(document.querySelectorAll('#cutoffTable tbody tr'));
  function show() {
    var score = parseFloat(input.value), eu = 0, non = 0, nonAll = 0;
    if (isNaN(score) || score > 90 || score < -24) { out.textContent = 'Type a score between −24 and 90.'; score = NaN; }
    rows.forEach(function (row) {
      [1, 2, 3].forEach(function (i) {
        var cell = row.children[i], cut = parseFloat(cell.dataset.cut);
        if (isNaN(cut)) return;
        var ok = score >= cut;
        cell.className = ok ? 'yes' : '';
        if (i === 1 && ok) eu++;
        if (i === 3) { nonAll++; if (ok) non++; }
      });
    });
    if (isNaN(score)) return;
    out.textContent = 'In the first round of 2026, ' + score + ' points would have won an EU seat at ' + eu + ' of ' + rows.length +
      ' universities. For non-EU candidates it was enough at ' + non + ' of ' + nonAll + '.';
  }
  input.addEventListener('input', show);
  show();
})();
</script>`;

const css = fs.readFileSync(path.join(here, 'guide-page.css'), 'utf8').trim();
const json = (data) => `<script type="application/ld+json">\n${JSON.stringify(data).replace(/</g, '\\u003c')}\n</script>`;

for (const [slug, g] of Object.entries(guides)) {
  const url = `${site}/${slug}`;
  const page = pages[slug];
  const org = { '@type': 'Organization', name: 'ItaloStudy', url: `${site}/`, logo: { '@type': 'ImageObject', url: `${site}/logo.webp` } };
  const crumbs = [['Home', '/'], ...page.trail, [page.current, `/${slug}`]];
  const middle = Math.ceil(g.sections.length / 2);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Made by scripts/guides/build.mjs from src/data/guides/plain.js. Edit the text there. -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(g.title)}">
<meta property="og:description" content="${esc(g.description)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="ItaloStudy">
<meta property="og:image" content="${site}/square.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(g.title)}">
<meta name="twitter:description" content="${esc(g.description)}">
<link rel="alternate" hreflang="en" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
${json({ '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description, author: { '@type': 'Organization', name: 'ItaloStudy', url: `${site}/about` }, publisher: org, datePublished: published, dateModified: updated, mainEntityOfPage: url, image: `${site}/square.png`, inLanguage: 'en' })}
${json({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: plain(f.answer) } })) })}
${json({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + to })) })}
<style>
${css}
</style>
<!-- site:assets -->
<!-- /site:assets -->
</head>
<body class="sc-page">
<!-- site:header -->
<!-- /site:header -->
<div class="sc-shell">
<!-- site:sidebar -->
<!-- /site:sidebar -->
<main class="sc-main">
<div class="container">
<!-- site:breadcrumbs -->
<!-- /site:breadcrumbs -->
<section class="hero" id="overview">
<div class="hero-badge">${esc(g.badge)}</div>
<h1>${esc(g.h1)}</h1>
<div class="sc-byline"><img src="/logo.webp" alt="ItaloStudy" width="94" height="22">
By ItaloStudy Editorial Team · Last updated: ${updatedText} · <a href="/about">About us</a></div>
<p>${rich(g.intro)}</p>
${g.stats.length ? `<div class="hero-stats">\n${g.stats.map(([n, l]) => `<div class="hero-stat"><div class="num">${esc(n)}</div><div class="label">${esc(l)}</div></div>`).join('\n')}\n</div>` : ''}
</section>
</div>
<div class="container">
<div class="content">
${slug === 'imat-cutoff-estimator' ? estimator : ''}
${g.lead.map(block).join('\n')}
${g.sections.map((s, i) => `<h2 id="${s.id}">${esc(s.heading)}</h2>\n${s.blocks.map(block).join('\n')}${i + 1 === middle ? `\n${cta(slug, 'mid')}` : ''}`).join('\n')}
<div class="sources">
<h2>Where the facts come from</h2>
<ul>
${g.sources.map(([label, href]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a></li>`).join('\n')}
</ul>
<p>We checked these in ${updatedText}. Fees, dates and rules change every year, so read the official page before you pay or travel.</p>
</div>
</div>
</div>
<section class="faq" id="faqs">
<div class="container">
<h2>Questions and answers</h2>
${g.faqs.map((f, i) => `<details class="faq-item"${i ? '' : ' open'}><summary class="faq-q">${esc(f.question)}</summary><div class="faq-a">${rich(f.answer)}</div></details>`).join('\n')}
</div>
</section>
<section class="related">
<div class="container wide">
<h2>Read next</h2>
<div class="related-grid">
${g.related.map(([name, to, text]) => `<a href="${to}" class="related-card"><h3>${esc(name)}</h3><p>${esc(text)}</p></a>`).join('\n')}
</div>
</div>
</section>
</main>
</div>
<!-- site:footer -->
<!-- /site:footer -->
</body>
</html>
`;
  fs.writeFileSync(path.join(root, `public/${slug}.html`), html);
}
console.log(`Wrote ${Object.keys(guides).length} guide pages`);
