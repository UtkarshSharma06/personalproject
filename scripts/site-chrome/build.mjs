// Writes the shared header, sidebar, breadcrumbs and footer into the static guide
// pages and builds public/site-chrome.css and public/guide.css. Run it after changing
// nav-links.ts, template.mjs, pages.mjs, guide.css, apple.css or site-chrome.css:
//   npm run build:chrome
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import loadConfig from 'tailwindcss/loadConfig.js';
import { pages } from './pages.mjs';
import * as t from './template.mjs';
import * as tr from './tr.mjs';
import { turkishPages } from '../../src/data/nav-tr.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const js = transformSync(read('src/lib/nav-links.ts'), { loader: 'ts', format: 'esm' }).code;
const nav = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const links = { imat: nav.imatLinks, cents: nav.centsLinks, tolc: nav.tolcLinks, italy: nav.studyItalyLinks };

// Link straight to the final address of anything vercel.json redirects.
const redirects = new Map(JSON.parse(read('vercel.json')).redirects.map((r) => [r.source, r.destination]));
const url = (p) => { for (let i = 0; i < 5 && redirects.has(p); i++) p = redirects.get(p); return p; };

const fill = (html, name, content, file) => {
  const re = new RegExp(`<!-- site:${name} -->[\\s\\S]*?<!-- /site:${name} -->`, 'g');
  if ((html.match(re) || []).length !== 1) throw new Error(`${file}: expected one site:${name} block`);
  return html.replace(re, () => `<!-- site:${name} -->\n${content}\n<!-- /site:${name} -->`);
};

const year = new Date().getFullYear();
const out = new Map();
for (const [slug, page] of Object.entries(pages)) {
  const file = `public/${slug}.html`;
  let html = read(file);
  const turkish = turkishPages[`/${slug}`];
  if (page.lang === 'tr') {
    const opts = { links: tr.links, url, lang: 'tr', alt: page.alt, examPaths: tr.examPaths };
    html = fill(html, 'header', tr.translate(t.header(opts)), file);
    html = fill(html, 'links', t.linkColumns({ heading: 'Sıradaki sayfalar', columns: page.guide.map((k) => tr.columns[k]), url, slug }), file);
    html = fill(html, 'footer', tr.translate(t.footer({ links: tr.links, url, year, lang: 'tr', alt: page.alt })), file);
    out.set(file, html);
    continue;
  }
  if (page.guide) {
    html = fill(html, 'header', t.header({ links, url, turkish }), file);
    html = fill(html, 'links', t.guideLinks({ sets: page.guide, links, url, slug }), file);
    html = fill(html, 'footer', t.footer({ links, url, year, turkish }), file);
    out.set(file, html);
    continue;
  }
  for (const [label, id] of page.tabs) {
    if (html.split(`id="${id}"`).length !== 2) throw new Error(`${file}: tab "${label}" needs exactly one id="${id}"`);
  }
  html = fill(html, 'header', t.header({ links, url, turkish, tabs: page.tabs }), file);
  html = fill(html, 'sidebar', t.sidebar({ hub: page.hub, links, url, slug }), file);
  html = fill(html, 'breadcrumbs', t.breadcrumbs({ ...page, url }), file);
  html = fill(html, 'footer', t.footer({ links, url, year, turkish }), file);
  out.set(file, html);
}

const base = loadConfig(path.join(root, 'tailwind.config.ts'));
const blocks = [...out.values()].flatMap((h) => h.match(/<!-- site:(\w+) -->[\s\S]*?<!-- \/site:\1 -->/g));
const { css } = await postcss([tailwind({
  ...base,
  important: '.sc',
  corePlugins: { preflight: false, container: false },
  plugins: [],
  content: [...blocks, read('public/site-chrome.js')].map((raw) => ({ raw, extension: 'html' })),
})]).process(fs.readFileSync(path.join(here, 'site-chrome.css'), 'utf8'), { from: undefined });
const min = transformSync(css, { loader: 'css', minify: true }).code;
fs.writeFileSync(path.join(root, 'public/site-chrome.css'), min);

// guide.css: the shared Apple-style rules the guide pages use, then their own.
const guides = Object.keys(pages).filter((slug) => pages[slug].guide).map((slug) => out.get(`public/${slug}.html`)).join('');
const used = new Set([...guides.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
const shared = postcss.parse(read('src/components/apple/apple.css'));
shared.walkRules((rule) => {
  const keep = rule.selectors.filter((sel) => (sel.match(/\.[a-z][\w-]*/g) || []).every((c) => used.has(c.slice(1))));
  if (keep.length) rule.selectors = keep; else rule.remove();
});
shared.walkAtRules('media', (at) => { if (!at.nodes.length) at.remove(); });
const guide = transformSync(shared.toString() + fs.readFileSync(path.join(here, 'guide.css'), 'utf8'), { loader: 'css', minify: true }).code;
fs.writeFileSync(path.join(root, 'public/guide.css'), guide);

const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const assets = `<link rel="stylesheet" href="/site-chrome.css?v=${hash(min)}">\n<script src="/site-chrome.js?v=${hash(read('public/site-chrome.js'))}" defer></script>`;
const guideAssets = `<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>\n${assets.replace('\n', `\n<link rel="stylesheet" href="/guide.css?v=${hash(guide)}">\n`)}`;
const turkishAssets = guideAssets.replace('\n', '\n<link rel="preload" href="/fonts/inter-turkish.woff2" as="font" type="font/woff2" crossorigin>\n');
for (const [file, html] of out) {
  const isGuide = pages[file.slice(7, -5)].guide;
  fs.writeFileSync(path.join(root, file), fill(html, 'assets', isGuide ? (file.startsWith('public/tr/') ? turkishAssets : guideAssets) : assets, file));
}
console.log(`Updated ${out.size} pages, site-chrome.css ${(min.length / 1024).toFixed(1)} KB`);
