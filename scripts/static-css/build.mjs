// Builds the Tailwind styles of the hand-written pages into public/css/<page>.css, and
// writes the list of free PDFs into /resources and the CEnT-S book page, so both are in
// the first HTML. Run it after changing one of these pages or adding a resource:
//   npm run build:static
// RESOURCES_JSON=<file> reads the resources from a file instead of Supabase.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import { renderResourceCard } from '../../src/data/resource-card.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(file(p), 'utf8');

const inter = { fontFamily: { sans: ['Inter', 'sans-serif'] } };
const soft = {
  colors: {
    indigo: { 50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5' },
    slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 900: '#0f172a' },
  },
  borderRadius: { '2xl': '1rem', '3xl': '1.5rem', '4xl': '2rem' },
};
const book = 'cent-s-exam-preparation-book-pdf-free-download';
const pages = {
  resources: { extend: soft, list: () => true },
  [book]: { extend: { ...soft, borderRadius: { ...soft.borderRadius, '5xl': '2.5rem' } }, list: (r) => r.exam_type === 'cent-s-prep' },
  'cent-s-mock': { extend: inter },
  'imat-mock': { extend: inter },
  method: {}, roadmap: {}, status: {}, updates: {},
};

let resources;
if (process.env.RESOURCES_JSON) resources = JSON.parse(fs.readFileSync(process.env.RESOURCES_JSON, 'utf8'));
else {
  const base = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_LZduUlJ96GYtgyo0l-iTzw_P-8Glk_v';
  const res = await fetch(`${base}/rest/v1/exam_resources?select=*&is_active=eq.true&order=created_at.desc`, { headers: { apikey: key } });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
  resources = await res.json();
}

for (const [slug, page] of Object.entries(pages)) {
  const name = `public/${slug}.html`;
  let html = read(name);
  if (page.list) {
    const re = /(<div id="resources-grid"[^>]*>)[\s\S]*?(\n {6}<\/div>\n {4}<\/div>\n {2}<\/main>)/;
    if (!re.test(html)) throw new Error(`${name}: list of resources not found`);
    const cards = resources.filter(page.list).map(renderResourceCard).join('\n');
    html = html.replace(re, (_, open, close) => `${open}\n<!-- resources: written by npm run build:static -->\n${cards}${close}`);
  }
  const { css } = await postcss([tailwind({
    theme: { extend: page.extend || {} },
    content: [html, read('public/static-interactivity.js')].map((raw) => ({ raw, extension: 'html' })),
  })]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined });
  const min = transformSync(css, { loader: 'css', minify: true }).code;
  fs.mkdirSync(file('public/css'), { recursive: true });
  fs.writeFileSync(file(`public/css/${slug}.css`), min);

  // Last in the head: these rules have to win over the page's own <style>.
  const link = `<link rel="stylesheet" href="/css/${slug}.css?v=${createHash('sha256').update(min).digest('hex').slice(0, 10)}">`;
  html = html
    .replace(/\s*<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>(\s*<script>\s*tailwind\.config\s*=[\s\S]*?<\/script>)?/, '')
    .replace(/\s*<link rel="stylesheet" href="\/css\/[^>]*>/, '')
    .replace('</head>', () => `${link}\n</head>`);
  fs.writeFileSync(file(name), html);
  console.log(`${slug}: ${(min.length / 1024).toFixed(1)} KB`);
}
