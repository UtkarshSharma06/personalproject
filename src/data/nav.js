// The site in other languages: menus and the addresses of matching pages.
// Used by the React pages, the server HTML in api/ and scripts/site-chrome.
import * as it from './nav-it.js';
import * as tr from './nav-tr.js';

export const nav = { it, tr };

/** 'it' or 'tr' for a page written in that language */
export const languageOf = (path) => (path.match(/^\/(it|tr)(?=\/|$)/) || [])[1];

/** Shared header or footer text in that language. Unknown words stay as they are. */
export const word = (lang, text) => nav[lang]?.words[text] ?? nav[lang]?.labels[text] ?? text;

/** Where the language menu goes from this page: the matching page, or that language's homepage */
export function versions(path) {
  const lang = languageOf(path);
  const find = (pages) => Object.keys(pages).find((p) => pages[p] === path);
  const en = lang ? find(nav[lang].pages) || find(nav[lang].related) || '/' : path;
  const other = (l) => nav[l].pages[en] || nav[l].related[en] || `/${l}`;
  return { en, it: other('it'), tr: other('tr') };
}

/** hreflang pairs of a page that exists in more than one language, else null */
export function alternates(path) {
  const { en } = versions(path);
  const own = Object.keys(nav).filter((l) => nav[l].pages[en]).map((l) => [l, nav[l].pages[en]]);
  if (path !== en && !own.some(([, p]) => p === path)) return null;
  return own.length ? [['en', en], ...own, ['x-default', en]] : null;
}
