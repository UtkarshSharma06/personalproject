import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { emptyShell } from '../src/data/page-shell.js';
import { resourceText } from '../src/data/resource-text.js';

export default async function handler(req, res) {
  const { slug } = req.query;

  if (!slug) {
    return res.status(400).send('Slug is required');
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_LZduUlJ96GYtgyo0l-iTzw_P-8Glk_v';
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const { data: resource, error } = await supabase
      .from('exam_resources')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .abortSignal(AbortSignal.timeout(5000))
      .single();

    // Only "no such row" is a 404. Any other error is temporary and must not tell Google the page is gone.
    if (error && error.code !== 'PGRST116') throw error;

    if (!resource) {
      console.error('Resource not found:', slug);
      return res.status(404).send('Resource not found');
    }

    const templatePath = path.join(process.cwd(), 'dist', 'index.html');
    let html = emptyShell(fs.readFileSync(templatePath, 'utf8'));

    const text = resourceText[slug];
    const title = text?.title || resource.title || 'ItaloStudy Resource';
    const excerpt = text?.description || resource.description || `Download ${title} at ItaloStudy.`;
    
    // Determine the preview image
    let previewImage = 'https://italostudy.com/square%20png.png';
    if (resource.file_url) {
      if (resource.file_url.includes('/image/upload/') && resource.file_url.endsWith('.pdf')) {
        previewImage = resource.file_url.replace('.pdf', '.jpg');
      } else if (resource.file_url.match(/\.(png|jpg|jpeg|webp)$/i)) {
        previewImage = resource.file_url;
      }
    }

    const postUrl = 'https://italostudy.com/resources/' + slug;
    
    const safeTitle = title.replace(/"/g, '&quot;');
    const safeDesc = excerpt.replace(/"/g, '&quot;');
    const safeImage = previewImage.replace(/"/g, '&quot;');
    const safeUrl = postUrl.replace(/"/g, '&quot;');

    html = html.replace(/<title>.*?<\/title>/, '<title>' + safeTitle + '</title>');
    html = html.replace(/<meta name="description" content=".*?"\s*\/>/, '<meta name="description" content="' + safeDesc + '" />');
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/, '<link rel="canonical" href="' + safeUrl + '" />');
    html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/, '<meta property="og:title" content="' + safeTitle + '" />');
    html = html.replace(/<meta property="og:description" content=".*?"\s*\/>/, '<meta property="og:description" content="' + safeDesc + '" />');
    html = html.replace(/<meta property="og:image" content=".*?"\s*\/>/, '<meta property="og:image" content="' + safeImage + '" />');
    html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/, '<meta property="og:url" content="' + safeUrl + '" />');
    html = html.replace(/<meta property="twitter:title" content=".*?"\s*\/>/, '<meta property="twitter:title" content="' + safeTitle + '" />');
    html = html.replace(/<meta property="twitter:description" content=".*?"\s*\/>/, '<meta property="twitter:description" content="' + safeDesc + '" />');
    html = html.replace(/<meta name="twitter:image" content=".*?"\s*\/>/, '<meta name="twitter:image" content="' + safeImage + '" />');
    
    const plain = (value) => String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const body = `<h1>${plain(text?.h1 || resource.title)}</h1><p>${plain(text?.intro || resource.description)}</p>${text?.html || ''}`;
    html = html.replace('<div id="root"></div>', () => `<div id="root"><article class="ssr-page-shell">${body}</article></div>`);

    // ResourceDetail.tsx shows this while (or if) it cannot load the resource itself
    const { id, description, file_url, exam_type, created_at } = resource;
    const saved = JSON.stringify({ id, title: resource.title, description, file_url, slug, exam_type, created_at }).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => `<script id="ssr-resource" type="application/json">${saved}</script>\n</head>`);

    // Replace preloaded logo
    html = html.replace(/<link rel="preload" href="\/logo\.webp"/g, '<link rel="preload" href="' + safeImage + '"');

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).send(html);

  } catch (err) {
    console.error('Resource SSR error:', err);
    try {
      const fallback = emptyShell(fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf8'));
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      // 503 tells Google to come back soon instead of indexing an empty page
      res.setHeader('Retry-After', '30');
      return res.status(503).send(fallback);
    } catch {
      return res.status(500).send('Internal Server Error');
    }
  }
}
