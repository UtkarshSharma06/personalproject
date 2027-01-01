/**
 * Opens the page again with ?fresh= in the address, so a saved copy from before the last
 * release can't come back. A plain reload can return the same old copy.
 * api/static-seo-router.js sends the same code in place of script files that no longer exist,
 * and both share one counter. Returns false when it has tried often enough.
 */
export function freshReload() {
  const key = 'italostudy_stale_reload';
  let tries = 0;
  try {
    tries = Number(sessionStorage.getItem(key)) || 0;
    sessionStorage.setItem(key, String(tries + 1));
  } catch {
    tries = /[?&]fresh=/.test(location.search) ? 9 : 0;
  }
  if (tries > 5) return false;
  const w = window as typeof window & { __staleReload?: boolean };
  if (w.__staleReload) return true;
  w.__staleReload = true;
  const url = new URL(location.href);
  url.searchParams.set('fresh', String(Date.now()));
  location.replace(url);
  return true;
}

/** True for the errors browsers give when a page asks for a script file of an older release */
export const isStaleFileError = (error?: Error | null) =>
  /dynamically imported module|importing a module script|does not provide an export|ChunkLoadError/i.test(error?.message || '');
