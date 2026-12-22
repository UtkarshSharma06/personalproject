# Performance and Core Web Vitals: italostudy.com (2026-12-21)

**Performance score: 25/100** (analyst judgement, not a Lighthouse score). The score is dominated by the availability failure in finding 1.

## Method and limits
- No field data. PSI returned "rate limit exceeded" (no API key) and CrUX needs a key. Nothing below is a 75th-percentile pass/fail.
- render_page.py failed (Python DNS). Lab data is from a custom Playwright script, one run per page, through the agent proxy. Mobile: 390x844, 4x CPU, 150 ms latency, ~1.6 Mbps. Desktop: unthrottled.
- Chromium ran without its sandbox (Playwright default in this root container).
- Third-party hosts (Supabase, Cloudinary, AdSense, GTM, Cloudflare Insights, geo-IP APIs) were blocked by the proxy. Their cost is not measured, and data-driven content did not load.
- CLS covers load only (no scrolling). INP was not measured.

## Lab results
| Page | Viewport | LCP | LCP element | CLS | Long-task blocking (sum over 50 ms) |
|---|---|---|---|---|---|
| / (fresh, cache-busted) | mobile | 5.1 s | slider image | 0 | 654 ms |
| / (fresh) | desktop | 1.3 s | slider image | 0 | 93 ms |
| /it | mobile | 5.1 s | slider image | 0.104 | 1227 ms |
| /exams | mobile | 2.1 s | SSR intro paragraph | 0.108 | 207 ms |
| /imat-cutoff-trends-2027 | mobile | 2.0 s | SSR intro paragraph | 0.486 | 215-264 ms |
| /imat-cutoff-trends-2027 | desktop | 0.7 s | H1 | 0.22 | 0 ms |
| /tr | mobile | 2.1 s (see note) | H1 | 0.137 | 142 ms |
| / (as cached at the CDN) | both | never paints / reload loop | none | n/a | n/a |

INP: unknown. /tr mobile showed the "Something snapped." error screen once; two reruns did not reproduce it, so its row is not reliable.

## Findings

### 1. CRITICAL: CDN serves old HTML that points to deleted JS files
- `GET /` returns HTML with `cf-cache-status: HIT`, `age` 447,000-483,000 s (5+ days), referencing `/assets/main-L2Ce_aua.js`. That file is **404** (also with a cache-buster), as are chunk-vendor, router, radix, utils, supabase and motion from the same build.
- All 6 requests to `/` (LAX and DFW PoPs) got the old HTML. `/?cb=...` returns the current build (`main-iYBkJjp7.js`, 200).
- `/it` and `/imat-cutoff-trends-2027` are mixed: old or new depending on the PoP. `/exams` and `/pricing` were current in these samples.
- In Chromium, `/` showed either a permanent skeleton with no contentful paint (main JS 404), or an **endless reload loop** (lazy chunk 404: about 18 reloads in 11 s on mobile, about 50 in 10 s on desktop). The desktop IMAT page looped the same way.
- Loop cause: `src/main.tsx` calls `window.location.reload()` on every `vite:preloadError`, with no guard. The reload fetches the same stale HTML.
- The 404s are sent with `cache-control: public, max-age=31536000, immutable` (the `/assets/(.*)` rule in vercel.json applies to them), and Cloudflare caches them.
- Scope limit: observed from this environment's Cloudflare PoPs only. Confirm from the target markets, but origin 404s for those files are not location-dependent in these tests.

Fix, in order:
1. Purge the whole Cloudflare cache now.
2. Stop Cloudflare caching HTML (find the Cache Rule / Page Rule; its edge TTL is far beyond the origin's). Alternatively purge on every deploy, or remove the Cloudflare proxy in front of Vercel.
3. Allow one reload only, for example `if (!sessionStorage.getItem('chunkReload')) { sessionStorage.setItem('chunkReload','1'); location.reload(); }`, and clear the flag after a successful mount.
4. Do not cache 404s under /assets (Cloudflare status-code TTL: no-store for 404).
5. Enable Vercel Skew Protection or otherwise keep previous builds' assets available.

### 2. HIGH: Mobile homepage LCP about 5.1 s (poor, lab)
- The LCP element is the first slider image (`italostudy-doubtster-slider-mobile.webp`, 23.5 KB, 900x399), not SSR text.
- It is preloaded and downloads early, but cannot paint until React renders. The delay is render delay, not download.
- `/` gets **no SSR content**: the deployed `#root` is effectively empty (89 bytes in the markup slice). The response has static-file headers (`last-modified`), which suggests Vercel serves `dist/index.html` before the `/` rewrite to `api/static-seo-router`. FCP therefore equals LCP (5.1 s).
- Fix: prerender the header and first slide into the `/` HTML (same dimensions as React renders). Make sure `/` actually reaches the SSR function or is prerendered at build.
- Expected effect (estimate): LCP and FCP near the 2.0-2.5 s seen on SSR pages.

### 3. HIGH: CLS from SSR, then skeleton, then React page
- `main.tsx` uses `createRoot`, not `hydrateRoot`. The SSR article is discarded and rebuilt, so there is no hydration.
- IMAT page mobile: shifts of 0.104 (body), 0.269 and 0.096 (lazy sections and stat grid) = 0.486 (poor). /it, /exams and /tr are just over 0.1.
- The inline skeleton does not work as intended: `#sk-shell` sits after `#root` (`min-height:100vh`), so `.sk-hero` renders at y=844, below the fold on a 844 px viewport. Only the fixed `.sk-nav` is visible.
- Fix: do not replace SSR content with a route skeleton (preload the route chunk before first render, or hydrate matching markup). Reserve space for lazy sections. Place the skeleton inside `#root`, and omit it when SSR content exists.

### 4. MEDIUM: Main-thread work and INP risk
- Homepage DOM is about 2,600 elements (over 1,500). Mobile long tasks reach 481-509 ms.
- About 415 KB compressed JS in 40 files on the homepage. `chunk-vendor` alone is 107 KB.
- Text on `/` is not interactive until about 5 s on the throttled profile; on SSR pages, links are replaced while React mounts.
- Fix: render below-fold sections when near the viewport, split vendor, wrap non-urgent updates in `startTransition`. Check real INP in Vercel Speed Insights (already installed).

### 5. MEDIUM: Image weight
- Footer payment icons (16-20 px tall) are eager, unsized and large: mastercard 97 KB, amex 70 KB, visa 49 KB; roughly 400 KB in total. Use SVG or 2x-size WebP, `loading="lazy"`, width and height.
- `pwtrust.webp` 139 KB (1024 px shown at 358 px, not lazy). `italian-building.webp` 286 KB on /exams (shown at up to 420 px).
- No `srcset` on any inspected image.
- Logo is 1024 px wide, shown at 136 px, and preloaded at high priority (24 KB).

### 6. MEDIUM: Cache headers
- vercel.json: the later catch-all `/(.*)` (`max-age=0, must-revalidate`) likely overrides the earlier `/` and `/(it|tr)` `s-maxage` rules, and the function's own header.
- Live responses show `max-age=14400` on HTML and images, not what vercel.json sets; Cloudflare is rewriting it.
- `/assets/*` immutable for 1 year is correct for 200s only.
- Public images get 4 h in browsers. Version the filenames and cache longer.
- Order rules so the specific ones come last, and give HTML `max-age=0, s-maxage=..., stale-while-revalidate`, with CDN purge on deploy.

### 7. LOW: Fonts, CSS, scripts, third parties
- Font: preload-with-onload swap and `display=swap` are reasonable. It loads 5 weights from a second origin; self-hosting a variable Outfit woff2 removes a connection and the swap risk. Font load was inconsistent in this environment, so its CLS effect was not isolated.
- CSS: not all inline. `main-*.css` (33.6 KB br) is a render-blocking stylesheet, plus inline critical CSS. About 1.5 s of transfer on the throttled profile. Trim unused CSS.
- GA on `load` and AdSense on interaction/8 s are good for LCP. AdSense on first `touchstart`/`scroll` can add main-thread work to early interactions; load it in idle time after that event. Ad slots need reserved height.
- Geo-IP lookups use several services (ipapi.co, api.country.is, ipwho.is, exchangerate-api; `get.geojs.io` is blocked by your CSP). Use Vercel's country header instead.
- Preconnect lists 5 origins; drop the unused ones (imagekit is also duplicated by dns-prefetch).

### TTFB
Good in these samples: CDN hit 0.23-0.35 s, miss 0.35-0.68 s (includes TLS through the proxy; not field data).

## Priority
1. Purge CDN and stop HTML caching (site is failing to load).
2. Guard the reload loop.
3. Prerender the homepage above the fold.
4. Fix the SSR/skeleton replacement shifts.
5. Compress and lazy-load images.
6. Fix cache rules; reduce JS.

After the fixes, rerun PSI with an API key and check CrUX.
