# Sitemap findings: store.italostudy.com (checked 2026-12-25)

## Summary
The sitemap is valid and all 23 URLs return 200 with no redirect or noindex. The main problems are two canonical conflicts.

Counts: 23 URLs (not 22): /, /products, /blog, 19 product pages (7 CEnT-S mock/bundle listings incl. theory bundle and 6 IMAT items, plus 6 theory textbooks), 1 blog post. The live file lists the same URLs as raw/sitemap.xml.

Method: `sitemap_discovery.py` refused to fetch (its URL safety check rejects the local proxy), so there is no `expanded` output. The live file was fetched with curl (Googlebot user agent for page checks) and parsed with Python. The saved crawl (crawl-summary.json) crawled 0 pages for the same reason, so coverage was compared against links in the live HTML of the listed pages, the merchant feed and the app routes. This is not a full crawl.

## Validation
| Check | Result |
|---|---|
| XML well-formed, HTTP 200, application/xml | Pass |
| Under 50,000 URLs / 50 MB | Pass (23 URLs, 19,290 bytes, single file) |
| Declared in robots.txt | Pass |
| Duplicate URLs | Pass |
| All URLs 200, not redirected, not noindex | Pass (23/23) |
| Self-referencing canonical | **Fail (2/23)** |
| lastmod present, valid W3C date | Pass (23/23) |
| lastmod accuracy | Warn |
| Merchant feed product links present in sitemap | Pass (19/19) |
| Image extension structure (57 images, max 3 per URL) | Pass, with deprecated `image:title` |
| Image URLs reachable | **Not verified** (res.cloudinary.com blocked by this session's network settings) |
| Location page gates | N/A (no location pages) |

## Findings

### 1. Critical: theory bundle canonicalises to a noindex page
- `https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle` declares canonical `https://italostudy.com/products/cent-s-2027-complete-theory-book-bundle`.
- The target returns 200 but its raw HTML has `noindex, nofollow` and a generic site title. A made-up slug under /products/ returns the same shell, so no product content is served there. JavaScript rendering was not tested.
- Risk: the bundle page may be dropped or consolidated to an unindexable URL.
- Fix: clear `canonical_url` on this product row (api/store-ssr.js falls back to the store URL).

### 2. Medium: blog post canonical has a double slash
- Canonical is `https://store.italostudy.com//blog/best-books-for-imat-2027`, which 308-redirects to the sitemap URL. The same value feeds og:url and Article/Breadcrumb JSON-LD.
- Fix: correct `canonical_url` in `store_blog_posts`, or clear it.

### 3. Medium: sitemap silently shrinks if the database request fails (code review, not reproduced)
- api/sitemap.js turns a failed Supabase response into `[]` and still returns 200 with only the 3 static URLs, cached for 1 hour (stale up to 24 hours).
- Fix: `if (!productsRes.ok || !postsRes.ok) return res.status(503).send('Sitemap temporarily unavailable');`

### 4. Low: lastmod is partly synthetic
- /, /products and /blog always get today's date. Set them from the newest `updated_at` of the items they list, or omit lastmod.
- 18 of 23 URLs carry 2026-12-25 (3 static + 15 products). Whether those products had significant edits today could not be checked; `updated_at` may also move on stock or minor field changes.
- The SSR uses `last_updated_at || updated_at` for blog dateModified, the sitemap only `updated_at`. Align them.

### 5. Info: ignored or deprecated tags
- `priority` and `changefreq` are ignored by Google. The values are consistent but have no effect there; they can be removed.
- `image:title` was deprecated by Google in 2022. Only `image:loc` is used. Some titles also start with a space (source product titles).

## Coverage
No missing indexable page was found among the sources checked.
- Category URLs (`/products?cat=<uuid>`, 6 linked from /products): not in the sitemap, correctly, because they canonicalise to /products and serve the same content. To rank categories, build path URLs (for example /category/imat) with unique copy and self-canonicals, then add them.
- /auth, /checkout, /orders, /wishlist, /reset-password, /payment/: correctly excluded.
- /cent-s.html, /imat.html, /cent-s-mock.html, /imat-mock.html, /status.html, /roadmap.html, /updates.html: served on the store host but canonicalise to italostudy.com. Correctly excluded.
- /llms.txt, /merchant-feed.xml: not pages, correctly excluded.
- /blog with 1 post: keep it. It is 200, self-canonical and links the post. Add more posts.
- News sitemap: not needed.
- Unknown product and blog slugs return 404 with noindex (no soft 404).

## Related issues outside the sitemap
- **High, robots.txt:** Googlebot, Googlebot-Image, Storebot-Google, Bingbot and the AI bots each have their own group containing only `Allow: /`. A bot with its own group ignores the `*` group, so none of the Disallow rules apply to them. Remove those groups, or repeat the Disallow lines in each.
- **Medium:** /auth, /checkout and /orders (the three tested) return 200 with `index, follow` and a canonical to the homepage. Add `X-Robots-Tag: noindex` for private routes in vercel.json, and keep them crawlable if already indexed so the tag can be seen.
- **Low:** /supabase_reset_password_email_embedded.html (an email template in public/) is publicly served with no robots or canonical tag. Remove it from public/.
