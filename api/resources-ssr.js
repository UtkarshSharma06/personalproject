import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { renderResourceCard } from '../src/data/resource-card.js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_LZduUlJ96GYtgyo0l-iTzw_P-8Glk_v';

function buildItemListSchema(resources) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Study Resources & Materials | ItaloStudy",
    "description": "Free IMAT and CEnT-S past papers, syllabus guides, and preparation materials.",
    "url": "https://italostudy.com/resources",
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": resources.length,
      "itemListElement": resources.slice(0, 20).map((res, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": res.title,
        "url": `https://italostudy.com/resources/${res.slug}`,
        "description": res.description || ''
      }))
    }
  };
}

export default async function handler(req, res) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  try {
    const { data: resources, error } = await supabase
      .from('exam_resources')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    const templatePath = path.join(process.cwd(), 'public', 'resources.html');
    let html = fs.readFileSync(templatePath, 'utf8');

    // 1. Inject SSR-rendered resource cards into the grid
    const cardsHtml = (resources || []).map(renderResourceCard).join('\n');
    const ssrGrid = `
      <!-- SSR_START: injected at request time for SEO -->
      ${cardsHtml}
      <!-- SSR_END -->
      <!-- Client will hydrate filters/search on top of this -->
    `;
    html = html.replace(
      /(<div id="resources-grid"[^>]*>)[\s\S]*?(\n {6}<\/div>\n {4}<\/div>\n {2}<\/main>)/,
      (_, open, close) => `${open}${ssrGrid}${close}`
    );

    // 2. Inject canonical tag if missing
    if (!html.includes('<link rel="canonical"')) {
      html = html.replace('</head>', `  <link rel="canonical" href="https://italostudy.com/resources">\n</head>`);
    }

    // 3. Inject Open Graph tags if missing
    if (!html.includes('og:title')) {
      const ogTags = `
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://italostudy.com/resources">
  <meta property="og:title" content="Free Study Resources for IMAT &amp; CEnT-S 2027 | ItaloStudy">
  <meta property="og:description" content="Access free IMAT and CEnT-S past papers, syllabus guides, and preparation materials.">
  <meta property="og:image" content="https://italostudy.com/logo.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Free Study Resources | ItaloStudy">
  <meta name="twitter:description" content="Free IMAT and CEnT-S study materials, past papers and mock tests.">`;
      html = html.replace('</head>', `${ogTags}\n</head>`);
    }

    // 4. Inject BreadcrumbList schema
    const breadcrumbLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://italostudy.com/" },
        { "@type": "ListItem", "position": 2, "name": "Free Study Resources", "item": "https://italostudy.com/resources" }
      ]
    });
    html = html.replace('</head>', `  <script type="application/ld+json">${breadcrumbLd}</script>\n</head>`);

    // 5. Inject ItemList schema
    if (resources && resources.length > 0) {
      const schema = JSON.stringify(buildItemListSchema(resources), null, 2);
      html = html.replace('</head>', `  <script type="application/ld+json">\n${schema}\n  </script>\n</head>`);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(html);

  } catch (err) {
    console.error('[resources-ssr] Error:', err);
    // Fallback: serve the plain HTML without SSR injection
    try {
      const templatePath = path.join(process.cwd(), 'public', 'resources.html');
      const html = fs.readFileSync(templatePath, 'utf8');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(html);
    } catch (fallbackErr) {
      return res.status(500).send('Internal Server Error');
    }
  }
}
