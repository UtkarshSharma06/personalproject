# SEO Audit Report: store.italostudy.com

**Date:** 2026-12-25
**Audited by:** claude-seo (10 parallel subagents)
**Site type:** E-commerce (Digital exam preparation books)
**Pages indexed:** 23 (sitemap)
**Overall SEO Health Score: 42/100**

---

## Score Breakdown

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 24.4%* | 55/100 | 13.4 |
| Content Quality | 25.6%* | 44/100 | 11.3 |
| On-Page SEO | 22.2%* | 50/100 | 11.1 |
| Schema / Structured Data | 11.1%* | 55/100 | 6.1 |
| AI Search Readiness | 11.1%* | 47/100 | 5.2 |
| Images | 5.6%* | 50/100 | 2.8 |
| **Performance (CWV)** | **—** | **Not measured** | **—** |

*Weights re-spread because Core Web Vitals could not be measured (PageSpeed API returned 429, no API key configured).*

**E-E-A-T Score: 36/100** (Experience 25, Expertise 35, Authoritativeness 40, Trust 42)
**E-commerce Score: 50/100** (Product schema 62, Merchant feed 68, Images 55, Content 50, Internal linking 30)
**GEO Score: 47/100** (Citability 52, Structure 55, Multi-modal 35, Authority 32, Technical 58)
**SXO Gap Score: 50/100**

---

## PERCEIVE Phase

### External Observations
- store.italostudy.com is an e-commerce subdomain of italostudy.com selling 19 digital products (IMAT 2027 books, CEnT-S 2027 mock tests and theory textbooks)
- Built with Vite + React, deployed on Vercel, with SSR via serverless functions
- Payment via DodoPayments, images on Cloudinary, data in Supabase
- The parent site (italostudy.com) has 80+ SEO-optimized pages driving organic traffic
- The store brand appeared in only 1 of 6 AI search queries (via Trustpilot mention)

### Internal Observations
- SSR works correctly on product pages (/products, /:slug, /blog/:slug) but NOT on the homepage (/)
- Comprehensive Product schema with Offer, ShippingDetails, ReturnPolicy, BreadcrumbList
- Dynamic llms.txt exists but is shadowed by a static file
- Google Merchant Feed covers all 19 products
- robots.txt allows all crawlers including AI engines
- 18 of 23 pages flagged as thin content by automated check

---

## ANALYZE Phase

### Root Cause: Static Files Shadow Vercel Rewrites

The single most impactful issue is that Vercel serves static files from `dist/` before processing `vercel.json` rewrites. This causes:

1. **Homepage (`/`)**: `dist/index.html` is served instead of the SSR handler, delivering an empty `<div id="root"></div>` to search engines
2. **llms.txt**: `public/llms.txt` (733 bytes, no products) is served instead of the dynamic handler that pulls the full product catalog from Supabase
3. **Blog body**: `api/store-ssr.js` line 453 interpolates `post.content` (an object) directly instead of unwrapping `content.body`, rendering as `[object Object]`

These three issues together mean Google sees: an empty homepage, a broken blog post, and AI engines get a bare-bones llms.txt with no products.

### Trust & Legal Risks

Multiple trust signals are either fabricated or contradictory:
- **Fake social proof**: `SocialProofToasts.tsx` shows "Verified Order" popups built from hardcoded names, cities, and random products
- **Return policy triple-conflict**: Schema says 14-day free return by mail, `llms.js` says 7 days, actual policy says digital goods are non-refundable
- **5-star default**: Products with 0 reviews display 5.0/5 filled stars
- **Student count inconsistency**: "12,000+", "10,000+", and "5,000+" used interchangeably
- **Strikethrough pricing**: EUR 35 → 9 and EUR 39 → 12 discounts need proof of original prices

### Content Architecture Gap

With only 1 blog post (which is broken) and no buying guides, comparison pages, or category content, the store relies entirely on product pages for organic traffic. The parent site's 91 cross-domain links all point to the store homepage (which is empty for crawlers), never to individual products.

---

## Findings by Priority

### CRITICAL (8 findings — fix immediately)

| # | Finding | Source | Impact |
|---|---|---|---|
| C1 | **Homepage has no SSR content** — `dist/index.html` shadows the `/` → `/api/store-ssr` rewrite | Technical, GEO, SXO, Agentic | Google cannot index homepage content, products, or FAQs |
| C2 | **Blog post body renders `[object Object]`** — SSR interpolates `post.content` object without unwrapping `.body` | Technical, Content, Cluster | The only blog post is unreadable to search engines |
| C3 | **`public/llms.txt` shadows dynamic version** — 733-byte static file served instead of Supabase-powered catalog | GEO, Agentic | AI engines get no product data, prices, or descriptions |
| C4 | **CEnT-S theory bundle canonical points to noindex page** — `canonical_url` set to `italostudy.com/products/cent-s-2027-complete-theory-book-bundle` which is noindex | Sitemap, E-commerce, Content | Product is deindexed from Google |
| C5 | **Return policy schema is false for digital goods** — declares 14-day free return by mail on non-refundable digital products | Schema, E-commerce, GEO | Google Merchant Center policy violation risk |
| C6 | **Fake "Verified Order" social proof toasts** — `SocialProofToasts.tsx` uses hardcoded names/cities with random products | SXO | FTC/consumer protection risk, Google spam policy violation |
| C7 | **CEnT-S question format inconsistency** — some mock packs use 55 questions, others describe 65; both claim "latest syllabus" | Content, GEO | Contradictory product claims undermine trust |
| C8 | **robots.txt named-bot groups override Disallow rules** — Googlebot, Bingbot, and AI bots see only `Allow: /` in their group, ignoring `/checkout`, `/auth`, `/orders` disallows | Technical, Sitemap, Agentic | Private/transactional pages crawlable by all named bots |

### HIGH (12 findings — fix within 1 week)

| # | Finding | Source | Impact |
|---|---|---|---|
| H1 | **All 91 cross-domain links go to store homepage only** — no product deep links from italostudy.com SSR | Backlinks | Zero link equity flows to product pages |
| H2 | **No product-to-product internal links in SSR** — related products load only via client-side JS | E-commerce, SXO | Search engines see isolated product pages |
| H3 | **Only 1 blog post exists** (and it's broken) — massive content gap vs. competitors | Content, Cluster | No informational traffic, no buying guide funnel |
| H4 | **No named authors on YMYL education content** — blog author is "Organization" | Content | E-E-A-T signal missing for educational purchases |
| H5 | **18 of 23 pages flagged as thin content** — product descriptions are 150-350 words | Content | Below competitive threshold for product pages |
| H6 | **Strikethrough prices need substantiation** — EUR 35→9, EUR 39→12 discounts with no proof of original pricing | E-commerce, SXO | Potential misleading pricing claims |
| H7 | **SSR product pages have no buy/cart links** — no CTA in server-rendered HTML | SXO, Agentic | Search engines see no conversion path |
| H8 | **Blog canonical has double slash** — `store.italostudy.com//blog/best-books-for-imat-2027` | Sitemap, Schema | Canonical mismatch causes 308 redirect |
| H9 | **`createRoot` used instead of `hydrateRoot`** — React throws away SSR HTML and re-renders from scratch | Technical | Slower time-to-interactive, layout shift risk |
| H10 | **/auth, /checkout, /orders serve `index, follow`** with homepage canonical | Technical, Sitemap | Transactional pages may be indexed |
| H11 | **Student count inconsistencies** — 5,000+, 10,000+, 12,000+ used in different places | Content | Contradictory claims damage trust |
| H12 | **Products with 0 reviews show 5.0/5 stars** — `ProductDetail.tsx` displays full stars when no reviews exist | Schema, SXO | Misleading to users, potential schema spam |

### MEDIUM (10 findings — fix within 1 month)

| # | Finding | Source |
|---|---|---|
| M1 | No real category pages — `?cat=` URLs canonicalize to `/products` | E-commerce |
| M2 | "What's Included" blocks have copy-paste errors and duplicated bullets | Content |
| M3 | Merchant feed descriptions are thin (67-160 characters) | E-commerce |
| M4 | No `hreflang` for international student audiences | Technical |
| M5 | 4 Google Fonts families loaded (performance impact) | Technical |
| M6 | Hashed assets served with `max-age=0` instead of immutable | Technical |
| M7 | An internal note is live as a product description ("as shown on the series covers") | E-commerce |
| M8 | Client rendering replaces SSR schema with different values | Schema |
| M9 | Blog posts inject `Product` markup for sidebar ads with hardcoded `InStock` | Schema |
| M10 | AggregateRating computed from max 10 reviews (may undercount) | Schema |

### LOW (6 findings)

| # | Finding | Source |
|---|---|---|
| L1 | `priceValidUntil` is auto-generated (1 year from today) | Schema |
| L2 | Product slug used as `mpn` | Schema |
| L3 | Sitemap `lastmod` dates all show today, not actual modification dates | Sitemap |
| L4 | Google ignores `priority` and `changefreq` in sitemaps | Sitemap |
| L5 | Image alt text is just product titles (could be more descriptive) | Images |
| L6 | `/supabase_reset_password_email_embedded.html` is publicly accessible | Technical |

### INFO (2 findings)

| # | Finding | Note |
|---|---|---|
| I1 | FAQPage schema present on homepage + products | Google retired FAQ rich results May 7, 2026 — no action needed, keep for potential AI citation |
| I2 | No WebMCP, ai-catalog.json, or .well-known discovery files | Emerging standards, not yet required |

---

## VALIDATE Phase

### How would we know each fix worked?

| Fix | Verify/Falsify | Leading Indicator |
|---|---|---|
| C1: Homepage SSR | `curl -s store.italostudy.com \| grep "ssr-store-content"` returns content | Google Cache shows product listings |
| C2: Blog body fix | `curl` returns rendered article text, not `[object Object]` | Blog post appears in Google index |
| C3: llms.txt fix | `curl store.italostudy.com/llms.txt` returns product catalog with prices | AI engines cite specific products |
| C4: Bundle canonical | `curl -sI` shows self-referencing canonical | Product appears in Google Search results |
| C5: Return policy | Rich Results Test shows `MerchantReturnNotPermitted` for digital | No Merchant Center policy warnings |
| C6: Social proof | Remove component or wire to real orders | No FTC/Google policy risk |
| C7: Exam format | All products state same question count | Consistent product information |
| C8: robots.txt | Named groups inherit `*` group Disallows | /checkout etc. not in Google index |
| H1: Product deep links | Parent site SSR links to store product pages | Product pages gain PageRank |
| H9: hydrateRoot | No "Expected server HTML" console warnings | Faster INP, no layout shift |

### 30-Day Recheck Plan
- Week 1: Verify C1-C8 fixes are live, re-fetch all pages
- Week 2: Check Google Search Console for indexation changes
- Week 3: Run Rich Results Test on 3 product pages
- Week 4: Re-run GEO entity grounding check (store appeared in 1/6 queries)

---

## ACT Phase — See ACTION-PLAN.md

---

## Audit Limitations

| Area | Limitation |
|---|---|
| Core Web Vitals | PageSpeed API returned 429; no LCP, INP, or CLS numbers |
| Browser rendering | Sandbox proxy blocked Chromium from reaching Supabase |
| Backlinks | Common Crawl hosts blocked by network policy |
| Competitor sites | medschool.it, testbusters.it, eucrack.gumroad.com not reachable |
| Images | Cloudinary blocked by network policy; image dimensions/sizes not verified |
| Search volume | No paid keyword tools; volume and difficulty are qualitative |
| Google APIs | No GSC, GA4, or CrUX credentials configured |

---

## Site Inventory

- **Products in sitemap:** 19 (10 product pages + 6 theory textbooks + 3 mock bundles)
- **Blog posts:** 1 (broken)
- **Static pages:** 3 (homepage, /products, /blog)
- **Total sitemap URLs:** 23
- **Merchant feed products:** 19 (matches sitemap)
- **Schema types used:** WebSite, OnlineStore, Product, BreadcrumbList, FAQPage, ItemList, Article
