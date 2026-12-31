/**
 * The server sends articles and resources with their text already in the page. React replaces
 * that HTML as soon as it starts, so keep a copy here (main.tsx imports this file before it
 * renders). The pages use it while their data loads, and when it cannot be loaded at all.
 */
const path = window.location.pathname.replace(/\/$/, '');
const page = document.getElementById('ssr-blog-content');
const body = page?.querySelector('.ssr-article-body');
// Some articles bring their own title. Leave out the server's one then.
const article = (body?.querySelector('h1') ? body : page)?.innerHTML || '';

const resource = (() => {
  try {
    return JSON.parse(document.getElementById('ssr-resource')?.textContent || 'null');
  } catch {
    return null;
  }
})();

export const firstArticle = (slug = '') => (path === `/blog/${slug}` ? article : '');
export const firstResource = (slug = '') => (resource?.slug === slug ? resource : null);

/** Supabase answers with this code when the row does not exist. Every other error is temporary. */
export const isMissing = (error: { code?: string } | null) => error?.code === 'PGRST116';
