/**
 * dist/index.html is served as the homepage, so the build fills it with the homepage text
 * (see "homepage-html" in vite.config.ts). The API routes use the same file as the empty
 * template for every other page, so they take that text out again with emptyShell().
 */
export const HOME_HEAD = ['<!--home-head-->', '<!--/home-head-->'];
export const HOME_ROOT = ['<!--home-root-->', '<!--/home-root-->'];

export function emptyShell(html) {
  return html
    .replace(/<!--home-head-->[\s\S]*?<!--\/home-head-->/, '')
    .replace(/<!--home-root-->[\s\S]*?<!--\/home-root-->/, '<div id="root"></div>');
}
