# Technical SEO audit: italostudy.com (2026-12-21)

**Technical score: 41/100** (judgment-based, not a tool output)

## Scope and method
- All four child sitemaps fetched live: 179 entries, 165 unique URLs, each requested once with curl. Plus redirect, 404 and asset probes.
- Not tested: http->https and www redirects (the sandbox proxy refused those requests), TLS certificate (`transport_check.py` cannot resolve DNS here), field or lab Core Web Vitals, rendered React DOM, touch targets.
- `page_checks.py` was run on `raw/homepage.html` only. Note that this file is the stale cached homepage described in C1.

## Category status
| Category | Status |
|---|---|
| Availability / rendering | FAIL |
| Crawlability | PARTIAL |
| Indexability | FAIL |
| Security | PASS (minor) |
| URL structure and redirects | PARTIAL |
| Mobile | PARTIAL (viewport only verified) |
| Core Web Vitals (source signals) | AT RISK |
| Structured data | PARTIAL |
| JavaScript rendering | FAIL |
| IndexNow | PARTIAL (key files live, submissions unverified) |

## Critical

### C1. Homepage and about 30 other URLs load JavaScript that returns 404
- Cloudflare serves HTML from an earlier deployment: `cf-cache-status: HIT`, `age: 486289` s (5.6 days), although `cache-control` says `max-age=14400`.
- That HTML references `/assets/main-L2Ce_aua.js` and six chunks (vendor, router, supabase, utils, radix, motion). All seven return 404.
- 31 of the fetched URLs referenced the dead bundle, including `/`, `/cent-s-syllabus-2027`, `/imat-vs-neet-2027`, `/til-i-exam-guide-2027` and many blog posts. Confirmed on the homepage at two edges (DFW, IAD).
- Effect: the app cannot start. On `/` visitors get an empty page with a skeleton; prerendered pages show static text with no interactivity.
- `/?cb=audit1` returns fresh HTML pointing to the working `main-iYBkJjp7.js`.
- Fix now: Cloudflare > Caching > Purge Everything. Then add a Cache Rule that bypasses cache (or respects origin) for HTML, purge on every deploy, and consider Vercel Skew Protection or removing the Cloudflare proxy. Verify that `/` references only assets returning 200.

### C2. Homepage serves no content in HTML
- Fresh and stale `/` both have 0 body words, no H1, no links. The router's homepage SSR never runs.
- Probable cause: Vercel serves the built `index.html` from the filesystem before applying the `/` rewrite to `/api/static-seo-router`.
- `/it` and `/tr` do receive SSR content.
- Fix: prerender the homepage into `dist/index.html` at build time (and use a separate template for the SPA fallback), or emit the template under another name so `/` reaches the router.

## High

### H1. 30 sitemap URLs are empty shells
- `/`, `/imat-biology-syllabus-2027`, `/imat-logical-reasoning-guide-2027`, `/imat-exam-for-indian-students`, `/tolc-exam-pattern-2027`, `/tolc-eligibility-criteria-2027`, and all 24 `/resources/:slug` pages.
- The five non-resource, non-home pages have no `PAGE_SEO` entry, so they carry the homepage title and description (self canonical).
- Fix: add `PAGE_SEO` entries; make `api/resource-dynamic.js` output the H1, description and links in `#root`.

### H2. Blog posts emit two canonicals, 7 of them conflicting
- 24 posts have two `<link rel="canonical">` (and a second `<title>`): the post body stored in the database is a full HTML document injected into `#root`.
- Conflicting: `cent-s-mock-test-series-2026-schedule-syllabus`, `CEnT-S-exam-questions-pdf`, `imat-2027-the-complete-guide`, `imat-2026-test-centers-cities`, `IMAT-2026-exam-date`, `bocconi-test-2027`, `politecnico-di-torino-admission-test-2027`. Several second canonicals name slugs that are not in the sitemap; `imat-2026-test-centers-cities-not-announced` and `imat-2026-exam-date-update-september-30` are 404.
- Most posts also have 2 H1s (55 URLs with more than one H1).
- Fix: in `api/blog-post-dynamic.js` strip `head`, `title`, `meta`, `link` and the body H1 from `post.content`.

### H3. Server HTML and React content differ
- Verdict: **not user-agent cloaking**. A Googlebot user agent and a plain client received the same titles and near-identical sizes, and `middleware.ts` only targets social bots. But it is **not hydration** either: `createRoot` discards the server HTML and renders different components.
- Examples from source: `/cent-s-syllabus-2027` server HTML says Biology 5 questions; the React FAQ in `CentsDetailedSyllabus.tsx` says 10-15. `/imat-registration-2027` server says fee EUR 160 (as of 2025); `ImatRegistration.tsx` says about EUR 130-150. FAQ sets differ.
- Risk: Google renders JavaScript and may index one version while non-rendering crawlers (many AI crawlers) read another. Large divergence can look deceptive.
- Method limit: compared against component source, not a rendered DOM.
- Fix: prerender the real React components (SSG) so both come from one source. Until then, align facts.

### H4. SPA routes return 404 on direct load
- `/auth`, `/dashboard`, `/analysis`, `/mock-exams` return 404. Likely cause: `cleanUrls: true` with a catch-all rewrite to `/index.html`, which no longer resolves.
- This breaks refresh, bookmarks and email links for users.
- Fix: rewrite the fallback to `/` or to the template path that actually serves, then add `noindex` to app routes.

### H5. Soft 404s on rewrite patterns
- `/imat-nonsense` and `/courses/nope-xyz` return 200 with the shell and a self canonical. Any URL matching `imat.*`, `cent-s.*`, `tolc.*`, `study-in-italy.*` and similar does the same.
- Fix: in `api/static-seo-router.js` return 404 when there is no `PAGE_SEO` entry and the path is not a known app route.

## Medium
- **M1. Homepage hreflang on every SPA page.** All 141 SPA-template URLs (e.g. `/pricing`) declare en/it/tr alternates pointing to `/`, `/it`, `/tr`, so they are non-self-referencing and ignored. Strip hreflang in the router and dynamic handlers except on `/`, `/it`, `/tr`. Defer detail to `seo-hreflang`.
- **M2. Sitemap hygiene.** 179 entries but 165 unique (14 duplicated across child sitemaps). `/blog/imat-2026-complete-preparation-guide` returns 308. `sitemap-qa.xml` exists in the repo but is not in the index.
- **M3. Broken internal links (404).** `/study-medicine-in-italy-for-international-students-2027`, `/italy-student-visa-guide-2027`, `/mock-exams`, `/auth`, `/analysis`, and `/blog/` slugs `imat-syllabus-2026`, `imat-registration-2026`, `imat-2026-exam-date-update-september-30`, `imat-2026-test-centers-cities-not-announced`, `cent-s-mathematics-preparation`, `italy-university-admission-guide`, `cent-s-logic-reasoning-tips`, `cent-s-syllabus-complete-guide`. Some come from canonical tags embedded in post bodies or client routes.
- **M4. Redirect chains and links to redirects.** `/imat-dates-2026` -> `/imat-dates-2027` -> `/imat-exam-dates-2027`; point it straight at the final URL. Many internal links still use `-2026` URLs that 308.
- **M5. Duplicate targets.** `/best-books-for-cent-s-2026` and `-2027` have identical text and self canonicals: 301 the 2026 URL. `/imat` and `/imat-exam-ultimate-guide-2027` share title and description: differentiate or consolidate. `/imat` and `/cent-s` are static files on a direct load but different React components on in-app navigation. The `imat-dates` entries in `PAGE_SEO` are unreachable because `vercel.json` redirects first.
- **M6. Orphans in server HTML.** 68 sitemap URLs, mostly blog posts, get no `<a href>` from any other fetched page's HTML. `/blog` has 78 words; list every post there in server HTML.
- **M7. Thin server HTML.** 45 further pages have 30-199 words (TOLC pages about 60-70). This is a completeness check, not a Google word-count rule.
- **M8. Performance signals.** About 300 KB (Brotli) of initial JS and CSS. Homepage slider preloads are copied to all SPA pages, wasting bandwidth and competing with LCP. `#root{min-height:100vh}` pushes the `#sk-shell` hero below the fold. SSR text replaced by React is a CLS risk. 313 of 402 `img` tags lack width/height. `cdn.tailwindcss.com` runs in the browser on `/cent-s`, `/imat`, `/cent-s-mock`, `/imat-mock`, `/resources`, `/method`.
- **M9. Titles and descriptions.** 114 titles over 60 characters and 83 descriptions over 160 (display truncation only). Homepage: 62 and 196; its pricing sibling repeats the brand ("... | ItaloStudy" after "ItaloStudy Pricing").

## Low
- **robots.txt:** named groups replace the `*` group, so Bingbot, YandexBot, DuckDuckBot and AI bots have no Disallow rules at all; Googlebot's group omits `/admin`, `/settings`, `/billing`, `/reset-password`. `anthropic-ai` is a legacy token.
- **Structured data:** `/cent-s`, `/imat`, `/resources` have no JSON-LD. FAQPage markup should not be expected to earn rich results for this site type. `SearchAction` no longer produces a sitelinks search box. Ensure only one FAQPage remains after render.
- **Security:** CSP allows `unsafe-inline` and `unsafe-eval`; `access-control-allow-origin: *` on HTML; a Supabase anon key is hardcoded in `middleware.ts` (public by design, so confirm row-level security).
- **Social middleware:** a Twitterbot user agent got the normal page, so the middleware card was not observed (possibly the CDN cache).

## Passing
- HSTS (preload), CSP with `frame-ancestors 'none'`, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy.
- robots.txt reachable and declares a valid sitemap index. No `noindex` found on sitemap URLs.
- Trailing slash, `.html` and `/index.html` redirect with 308. Query parameter variant canonicalizes correctly.
- Viewport, `lang`, doctype present. Hashed assets are immutable and Brotli compressed. Median time to first byte 0.32 s from the sandbox (not field data).
- Both IndexNow key files return 200. `llms.txt` is present.

## Order of work
1. Purge Cloudflare and fix HTML caching (C1).
2. Homepage prerender, SPA fallback, real 404s (C2, H4, H5).
3. Blog canonical cleanup and missing SSR entries (H2, H1).
4. Single-source SSG (H3), then the Medium items.
