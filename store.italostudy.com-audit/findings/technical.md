# Technical SEO findings: store.italostudy.com (2026-12-25)

## Technical score: 55/100 (judgment-based, not a measured metric)

| Category | Status | Score |
|---|---|---|
| Crawlability | Partial: robots.txt group bug | 70 |
| Indexability | FAIL: homepage empty, blog body broken | 40 |
| Security | Partial | 55 |
| URL structure | Partial | 75 |
| Mobile | Pass (source only) | 80 |
| Core Web Vitals | Not measured; risks present | 45 |
| Structured data | Partial | 70 |
| JavaScript rendering | FAIL | 35 |
| IndexNow | Not implemented | 0 |

## Critical

### C1. Homepage serves no SSR content
- Evidence: cached HTML has an empty `#root`, 0 words, 0 H1, 0 links. Live `/` headers are those of a static file (age 397482 s, `last-modified` 21 Dec, `content-disposition: inline`, `x-vercel-cache: HIT`). `/products` and product pages come from the function.
- Cause: Vercel checks the filesystem before applying `rewrites`. `/` matches the built `dist/index.html`, so the `"/" -> /api/store-ssr` rewrite in vercel.json never runs. This is an inference from config plus headers; confirm on a preview deploy.
- Impact: non-JS crawlers (most AI crawlers, first-pass indexing) see no product links, H1, ItemList or FAQ on the most important URL.
- Fix (test on preview):
  1. After build, rename the shell: `"build": "vite build && mv dist/index.html dist/app.html"`.
  2. In vercel.json point the SPA rewrites (both `/index.html` destinations) to `/app.html`.
  3. In `getTemplateHtml()` read `dist/app.html`, and add `"functions": {"api/store-ssr.js": {"includeFiles": "dist/app.html"}}`.
  4. In VitePWA set `workbox.navigateFallback: '/app.html'` (the service worker currently binds navigations to `index.html`).
  5. Verify `curl -s https://store.italostudy.com/ | grep '<h1>'`.

### C2. Blog article body is the literal text `[object Object]`
- Evidence: `/blog/best-books-for-imat-2027` contains `<div>[object Object]</div>` (re-confirmed live). 34 visible words.
- Cause: `api/store-ssr.js:453` interpolates `post.content`, which is an object. The client (`StoreBlogPost.tsx`) unwraps `content.body`; the server does not.
- Fix: port `unwrapBody()` (and the client's HTML sanitising) to the handler and render its result. Check `is_custom_html` posts too.
- Related: FAQPage JSON-LD is emitted for the post, but the FAQ text is not in the server HTML. Render the FAQs as well.

## High

### H1. Named-bot groups in robots.txt cancel the private-route disallows
A crawler obeys only the most specific matching group (RFC 9309). Googlebot, Googlebot-Image, Storebot-Google, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, Google-Extended, PerplexityBot, ClaudeBot, anthropic-ai and CCBot each have only `Allow: /`, so none of them is bound by `Disallow: /auth, /checkout, /orders, /wishlist, /payment/, /reset-password, /api/`.
Fix: delete the named groups (the `*` group already allows them), or stack all user-agent lines above one shared rule set.

### H2. Private routes return indexable HTML with the homepage canonical
`/auth` and `/checkout` return 200, `index, follow`, canonical `/`. Fix with a `headers` rule `X-Robots-Tag: noindex` for these routes. Once H1 is fixed, a robots-blocked URL cannot have its noindex read; if any are already indexed, deploy noindex first and confirm removal before relying on the disallow.

### H3. A Supabase failure turns live pages into 404 + noindex
Code reading, not reproduced. `fetchSupabase` returns null on timeout or non-OK. Product and blog handlers treat that as "not found" (404, noindex); `/products` renders an empty catalogue with 200 and caches it (s-maxage=1800); the sitemap likewise drops entries with 200. The catch-all error path returns the shell with 200.
Fix: distinguish a fetch error from an empty result and return 503 with `Retry-After` and `Cache-Control: no-store`.

### H4. SSR markup is discarded, not hydrated
`src/main.tsx` uses `createRoot().render()`, which replaces the server HTML with the client app; data is then fetched again from Supabase. The server template (simple article) also differs visually from the React page. Expected effects: flash, layout shift, delayed LCP (source inference, not measured). Fix: server-render the React tree and use `hydrateRoot`, or at minimum embed the product data in the HTML and use it as initial state.

## Medium

- M1. **Hashed assets are not cached long-term.** All `/assets/*` checked return `max-age=0, must-revalidate`. Add `{"source":"/assets/(.*)","headers":[{"key":"Cache-Control","value":"public, max-age=31536000, immutable"}]}`.
- M2. **Blog canonical has a double slash**: `https://store.italostudy.com//blog/best-books-for-imat-2027` (canonical, og:url, Article, breadcrumb). The sitemap lists the single-slash URL. Likely a bad `canonical_url` value in Supabase (inference). Correct the row and normalise in code.
- M3. **JS/CSS weight**: about 331 KB Brotli for the 9 entry assets (JS about 302 KB, CSS 29 KB), loaded before client content shows. Lazy-load routes with `React.lazy` (App.tsx imports every page eagerly) and check that supabase/motion are needed at first paint.
- M4. **SSR product image** has no width/height and no Cloudinary transform (`store-ssr.js:592`). Use `f_auto,q_auto,w_840,c_limit`, set dimensions, add `fetchpriority="high"`. Actual image weight was not measured (Cloudinary blocked from the audit sandbox).
- M5. **Client image settings**: homepage banner requests up to 2560w at `q_auto:best` (`Store.tsx` about line 400); product hero uses `q_auto:best` and `decoding="sync"`. Use `q_auto:good` and add `fetchpriority="high"` to the LCP image.
- M6. **Return and shipping schema on digital products**: every offer declares `ReturnByMail`, `FreeReturn`, 14 days (`buildReturnPolicy`), including PDFs. Check against the refund policy and branch by product type; this feeds Merchant listings.
- M7. **Social-bot middleware probably intercepts static files** (code reading, not tested). `square.png`, `robots.txt`, `sitemap.xml` are not excluded in `middleware.ts`, so facebookexternalhit, Twitterbot and others would get HTML for the default `og:image`. Add a `config.matcher` that skips paths with a file extension.

## Low

- Security headers: CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy and Permissions-Policy are absent; HSTS (`max-age=63072000`) lacks includeSubDomains. Add via vercel.json `headers`; start CSP report-only (DodoPayments, Supabase, Cloudinary, Google Fonts). Check all subdomains before includeSubDomains. These are hardening items, not ranking factors.
- URL variants: `/store/<slug>` and `/<slug>/anything` return 200 (canonical covers the former). 301 them or 404.
- Mixed-case textbook slugs (`/ItaloStudy-CEnT-S-...`) are case-sensitive; the lowercase form 404s. If renaming, use lowercase with 301s.
- Titles over 60 characters on `/` (71) and `/products` (73); homepage meta description 176. Display heuristics only.
- Legacy pages in `public/` (imat.html, cent-s.html, cent-s-mock.html, status.html and similar) are live on the store host with 2026 titles. They canonicalise to italostudy.com; 301 them there if unused.
- Static `meta`/`canonical` tags stay in the DOM alongside react-helmet-async tags; inspect rendered DOM for duplicates (not tested).
- FAQPage schema should not be expected to produce rich results for a store. Products without their own FAQs get identical boilerplate.
- Sitemap: static URLs always report today's `lastmod`; use real modification dates.

## Info: IndexNow
No IndexNow reference or key file in api/, public/, src/ or vercel.json. Optional: host a key file and ping on product/post publish (Bing, Yandex, Naver).

## What passes
- HTTP to HTTPS: single 308. `/store`, `/store/products`, trailing slashes: single 308. No chains seen.
- Unknown product and blog slugs: real 404 with noindex.
- Sitemap: valid, declared in robots.txt, 23 URLs (the brief said 22), image extensions. Crawl budget is not a concern.
- Product and /products pages: self canonical, one H1, valid JSON-LD, crawlable links to all 19 products.
- Viewport meta and `lang` present. Brotli on assets.

## Not measured
- Core Web Vitals (LCP, INP, CLS): PageSpeed API returned 429 (daily quota). No field or lab data.
- Touch targets and rendered layout: no browser render performed.
- TLS certificate: skipped by the tool behind a proxy. www sibling does not resolve (no action needed).
- `raw/crawl-summary.json` crawled 0 pages (blocked by the tool's proxy guard, not by the site), so duplicate, orphan and broken-link analysis is missing.
- Method note: transport_check.py and sitemap_discovery.py were run with `CLAUDE_SEO_TRUSTED_PROXIES` set, for that command only, to the sandbox's own egress proxy. The tool's HTTP-to-HTTPS probe still failed; that redirect was checked with curl.
