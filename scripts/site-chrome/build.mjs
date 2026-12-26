// Writes the shared header, sidebar, breadcrumbs and footer into the static guide
// pages and builds public/site-chrome.css. Run it after changing nav-links.ts,
// template.mjs, pages.mjs or site-chrome.css:  npm run build:chrome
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
  for (const [label, id] of page.tabs) {
    if (html.split(`id="${id}"`).length !== 2) throw new Error(`${file}: tab "${label}" needs exactly one id="${id}"`);
  }
  html = fill(html, 'header', t.header({ links, url, tabs: page.tabs }), file);
  html = fill(html, 'sidebar', t.sidebar({ hub: page.hub, links, url, slug }), file);
  html = fill(html, 'breadcrumbs', t.breadcrumbs({ ...page, url }), file);
  html = fill(html, 'footer', t.footer({ links, url, year }), file);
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

const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const assets = `<link rel="stylesheet" href="/site-chrome.css?v=${hash(min)}">\n<script src="/site-chrome.js?v=${hash(read('public/site-chrome.js'))}" defer></script>`;
for (const [file, html] of out) fs.writeFileSync(path.join(root, file), fill(html, 'assets', assets, file));
console.log(`Updated ${out.size} pages, site-chrome.css ${(min.length / 1024).toFixed(1)} KB`);
