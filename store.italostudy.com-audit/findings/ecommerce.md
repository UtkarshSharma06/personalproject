# E-commerce SEO findings: store.italostudy.com (2026-12-25)

Sources: live raw HTML, live merchant feed, repo code. Static analysis only.

## Scores

| Area | Score |
|---|---|
| Product schema | 62/100 |
| Merchant feed | 68/100 |
| Images (partial) | 55/100 |
| Content | 50/100 |
| Internal linking | 30/100 |
| Overall | 50/100 |

Scores are judgement-based, not computed by a tool.

## Inventory

19 products (not 10), 23 sitemap URLs (not 22), 19 feed items. All 19 product URLs return 200 with server-rendered Product, BreadcrumbList and FAQPage JSON-LD.

## Schema coverage

| Property | Status |
|---|---|
| name, image, description, brand, sku, category | Present on 19/19 |
| offers price, currency, availability, condition, priceValidUntil, seller | Present |
| shippingDetails | Present |
| hasMerchantReturnPolicy | Present but wrong (EC-01) |
| aggregateRating, review | Absent (no reviews) |
| gtin / isbn | Absent |

FAQPage markup should not be expected to produce rich results for a store. Price and availability snippets are eligible from the Product markup; actual display in SERPs was not checked.

## Merchant feed

Good: valid XML, 19/19 coverage, price plus sale_price, additional images, brand, condition, google_product_category 784.
Gaps: thin descriptions (EC-09), leading spaces in titles, shipping has no country, no custom_label for exam or bundle segmentation, no sale_price_effective_date (optional). Whether digital-only items are accepted for Shopping should be checked in Merchant Center diagnostics.

## Price comparison (feed, EUR)

| IMAT option | Books | Price | Per book |
|---|---|---|---|
| Single | 1 | 12.00 | 12.00 |
| Complete bundle | 5 | 49.00 (saves 11.00 vs 60.00) | 9.80 |

| CEnT-S theory | Books | Price | Per book |
|---|---|---|---|
| Single | 1 | 9.00 | 9.00 |
| Complete bundle | 6 | 35.00 (saves 19.00 vs 54.00) | 5.83 |

| CEnT-S mocks | Tests | Price | Per test |
|---|---|---|---|
| Pulse Mini | 5 | 4.99 | 1.00 |
| International | 5 | 4.99 | 1.00 |
| Mock Ladder | 5 | 5.99 | 1.20 |
| Pulse Practice | 10 | 7.99 | 0.80 |
| Pulse Complete | 15 | 10.99 | 0.73 |
| Ultimate (Pulse 15 + International 5) | 20 | 14.99 (saves 0.99 vs 15.98) | 0.75 |

Marketplace medians: not collected (no DataForSEO credentials; no API spend).

## Findings

### EC-01 [Critical] Return policy in Product schema contradicts the published refund policy

- Evidence: SSR (buildReturnPolicy in api/store-ssr.js) and client (src/components/SEOHead.tsx) declare a 14-day return window, FreeReturn, ReturnByMail for every product, all of them digital PDFs or mock packs. The refund policy source (personalproject/src/pages/Refund.tsx) says digital products are non-refundable once downloaded, physical goods only if damaged or incorrect, return shipping paid by the customer. llms.txt states a third version (7 days).
- Fix: Digital: returnPolicyCategory https://schema.org/MerchantReturnNotPermitted, drop returnMethod/returnFees/merchantReturnDays. Physical: model the real conditions. Change SSR, SEOHead, api/llms.js and Merchant Center return settings together.
- Impact: Removes a misrepresentation risk (Merchant Center suspension) and a false promise to buyers.

### EC-02 [Critical] Homepage is served as an empty shell; homepage SSR never runs

- Evidence: GET / returns 6,728 bytes with <div id="root"></div>, no ItemList/FAQ/breadcrumb and no product links, with a static etag and large age header. /products is server-rendered. Likely cause: Vercel serves dist/index.html from the filesystem before the '/' rewrite.
- Fix: Emit the SPA template under another name (e.g. dist/app.html) and update getTemplateHtml and the fallback rewrites so '/' reaches /api/store-ssr. Verify with curl.
- Impact: Restores homepage content and links to all products for crawlers that do not render JS.

### EC-03 [Critical] Blog post body renders as [object Object]

- Evidence: /blog/best-books-for-imat-2027 SSR body is <div>[object Object]</div>. store-ssr.js interpolates post.content, which is an object; the client unwraps content.body (StoreBlogPost.tsx unwrapBody).
- Fix: Port unwrapBody into store-ssr.js and apply the same sanitisation before output.
- Impact: The only blog post, the main IMAT comparison content and its internal links, becomes visible in raw HTML.

### EC-04 [Critical] CEnT-S theory bundle canonicalises to a noindex page on another host

- Evidence: /cent-s-2027-complete-theory-book-bundle declares canonical https://italostudy.com/products/cent-s-2027-complete-theory-book-bundle. That URL returns 200 with the generic main-site title and robots 'noindex, nofollow' in raw HTML (not render-verified). The sitemap and merchant feed list the store URL.
- Fix: Clear store_products.canonical_url for this row (or set it to the store URL).
- Impact: Lets the flagship CEnT-S bundle be indexed and aligns canonical, sitemap and feed.

### EC-05 [High] Strikethrough list prices need substantiation

- Evidence: IMAT single books 39 -> 12 EUR (-69%); CEnT-S textbooks 35 -> 9 EUR (-74%). The IMAT bundle's 60 EUR list equals 5 x 12, the current single price, while each single advertises 39. Theory bundle lists 49 while its six books sell for 54.
- Fix: Show a list price only if it was actually charged (EU rules use the lowest price of the previous 30 days). Otherwise remove discount_price. For bundles, state the saving against the sum of current single prices.
- Impact: Avoids Merchant Center price disapprovals and consumer-law exposure. Price history was not available to this audit.

### EC-06 [High] No server-rendered product-to-product links

- Evidence: All 19 product pages have zero links to other products. ProductDetail.tsx loads related items, add-ons and bundles only client-side; the related query also excludes bundles.
- Fix: In store-ssr.js render: 'Included in this bundle' links, 'Get it in the bundle' link with saving, and 3-4 same-exam siblings using bundle_items, metadata.upsell_product_ids and category_id.
- Impact: Better discovery and link equity for bundles; higher order value.

### EC-07 [High] No indexable category pages

- Evidence: /products links to six ?cat=<UUID> URLs; all canonicalise to /products (SSR ignores cat). Categories 'General' and 'TIL' have no product among the 19 in the feed.
- Fix: Create /imat-books, /cent-s-books, /cent-s-mock-tests with unique title, intro, comparison table and ItemList; add them to sitemap, breadcrumbs and vercel.json; hide empty categories.
- Impact: Targets the main commercial head terms, which no store page currently owns.

### EC-08 [High] Internal production note published as a product description

- Evidence: CEnT-S International 5-mock series: meta description, schema description and feed description read '275 Practice Questions (55 per mock, as shown on the series covers)'.
- Fix: Replace with a buyer-facing 140-160 character summary and a fuller page description.
- Impact: Better snippet and feed quality.

### EC-09 [High] Merchant feed descriptions are very thin

- Evidence: All 19 feed descriptions are 67-160 characters because merchant-feed.js prefers seo_description.
- Fix: Use the full stripped description first (limit 5,000), seo_description as fallback.
- Impact: More query matching in free listings.

### EC-10 [Medium] Thin mock-pack pages and weak trust content

- Evidence: Server-rendered text on mock-pack pages is about 190-400 words including FAQ and footer. No sample/preview link, author or reviewer credentials, access terms or payment trust line. No reviews or aggregateRating on any product. Most product FAQs are the same two generic questions.
- Fix: Add per-pack contents, format, difficulty, sample PDF link, how access works, payment methods and the real refund terms. Collect genuine post-purchase reviews (never seed them).
- Impact: Conversion and eligibility for review stars once real reviews exist.

### EC-11 [Medium] No bundle-versus-single comparison and overlapping mock packs

- Evidence: No comparison table anywhere. Mock Ladder (5 tests, 5.99) and Pulse Mini (5 tests, 4.99) are not differentiated.
- Fix: Add the comparison tables from ecommerce.md to category and bundle pages.
- Impact: Helps choice and targets 'best / which' queries.

### EC-12 [Medium] Title, name and copy hygiene

- Evidence: Titles of 101 and 106 characters (Reasoning, Mathematics textbooks), 68 on Mock Ladder; leading spaces in product names (Pulse 15, Pulse 10, Chemistry textbook) reach schema and feed; IMAT bundle 'What's Included' repeats the '211 Step-by-Step Worked Examples' item; theory bundle FAQ 2 starts with '2.'; some seo_description values contain line breaks.
- Fix: Trim and clean the database fields; keep titles near 60 characters.
- Impact: Cleaner SERP and feed.

### EC-13 [Medium] Sale price markup differs from Google's documented pattern

- Evidence: offers.priceSpecification carries a SalePrice entry plus a ListPrice entry.
- Fix: Keep the active price in offers.price and add a single UnitPriceSpecification with priceType https://schema.org/StrikethroughPrice, only for substantiated prices (EC-05).
- Impact: More reliable strikethrough display.

### EC-14 [Medium] Product images only partly in raw HTML, with generic alt

- Evidence: One <img> per product page (feed lists 5-8), alt equals product name, no width/height, original Cloudinary URL without f_auto/q_auto. File size and pixel dimensions unverified (res.cloudinary.com blocked by the audit proxy).
- Fix: Add gallery images with descriptive alt, width/height and f_auto,q_auto transforms; confirm each is at least 800px.
- Impact: Image search and LCP.

### EC-15 [Low] Mixed-case textbook slugs

- Evidence: Six /ItaloStudy-CEnT-S-... slugs; the lowercase form returns 404; only one includes '2027'.
- Fix: Move to lowercase (cent-s-2027-biology-theory-book) with 301s from old URLs; meanwhile 301 case variants.
- Impact: Fewer broken shared links.

### EC-16 [Low] Identifiers: no ISBN/GTIN

- Evidence: 19/19 feed items use identifier_exists=no; metadata.gtin/isbn empty. SKU is a database UUID, mpn is the slug. Color, size, gender and age_group do not apply to books or digital mock packs.
- Fix: Keep identifier_exists=no unless real ISBNs are assigned; if so add gtin in feed and schema (Book+Product co-typing). Never invent identifiers.
- Impact: Better catalogue matching if ISBNs exist.

## Not verified

- JS-rendered DOM (render_page.py refused the agent proxy)
- Image dimensions/weight (Cloudinary blocked)
- Marketplace pricing (no DataForSEO credentials)
- Merchant Center and Search Console status
- Rich Results Test
- Google's current Shopping eligibility rules for digital-only books and mock tests

## Side note (outside e-commerce scope)

robots.txt: the named user-agent groups with only 'Allow: /' override the '*' Disallow rules for those bots, so Googlebot and others may crawl /checkout, /orders and /auth.
