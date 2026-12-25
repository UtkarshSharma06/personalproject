# Schema audit: store.italostudy.com

Date: 2026-12-25. Format found: JSON-LD only (no Microdata or RDFa in the saved pages).

## Detected and validated

| Schema | Where | Status | Notes |
|---|---|---|---|
| WebSite | all sampled | Pass | No @id; SearchAction has no Google feature |
| OnlineStore | all sampled | Pass | No @id or contactPoint; parent URL in sameAs |
| Product + Offer | IMAT bundle | Fail | Valid syntax and required properties present, but return policy is wrong; price spec, priceValidUntil, mpn |
| OfferShippingDetails | IMAT bundle | Pass | Zero rate and zero days fit digital delivery; country list to confirm |
| BreadcrumbList | /products, product, blog | Pass with warnings | Double slash on blog; trails inconsistent |
| ItemList | /products | Pass | No carousel eligibility expected |
| Article | blog post | Pass with warnings | Double-slash mainEntityOfPage; publisher has no logo; Organization author |
| FAQPage | /products, product, blog | Valid, Info | No Google rich result |
| Homepage SSR schema | / | Fail | Not emitted on the live site |

## Findings

### S1 [Critical] Product return policy markup contradicts the stated refund policy

Markup declares a 14-day window, ReturnByMail, FreeReturn (api/store-ssr.js:104-113; src/components/SEOHead.tsx:203-213). The same product page says "Digital products are non-refundable once accessed or downloaded" (ProductDetail.tsx:1517), and the main-site refund source says digital downloads are non-refundable (personalproject/src/pages/Refund.tsx; repository source, live rendered text not read).

Fix: For type=digital emit MerchantReturnNotPermitted plus merchantReturnLink, in both builders. Keep a finite window only for physical goods, with the real terms. Align Merchant Center return settings. Keep the technical-failure exceptions on the policy page.

### S2 [High] Homepage is served as the static template, not SSR

Live / returns 200 with 0 data-ssr-schema scripts, a cache HIT and last-modified 21 Dec; raw/homepage.html has only WebSite and OnlineStore. So / has no BreadcrumbList, ItemList or FAQPage and no SSR body, although store-ssr.js builds them. Likely cause (inferred): Vercel serves dist/index.html from the filesystem before applying the "/" rewrite in vercel.json.

Fix: Build the template under another name (for example dist/_template.html, and read that in getTemplateHtml), or route / to the function so no static index.html shadows it. Keep the SPA fallback rewrites pointing at the renamed file. Then re-fetch / and confirm data-ssr-schema is present.

### S3 [High] Blog canonical_url has a double slash that 308-redirects

best-books-for-imat-2027: canonical, mainEntityOfPage and breadcrumb item are https://store.italostudy.com//blog/... and that URL returns 308 to the single-slash URL.

Fix: Correct store_blog_posts.canonical_url (check every post and product) and normalise the path in code.

### S4 [High] SSR ratings are computed from at most 10 reviews

store-ssr.js:486 uses limit=10, then derives ratingValue, ratingCount and reviewCount from that list (lines 489-525). The client query has no limit, so the two disagree once a product has more than 10 approved reviews. Latent: the sampled product has no rating markup.

Fix: Aggregate over all approved reviews; limit only the Review array.

### S5 [Medium] Zero-review products show a 5.0 rating on screen

ProductDetail.tsx:1531 and 1543 fall back to 5.0 and five filled stars when there are no reviews. Not markup, but it is an unearned rating shown to users. "Verified" wording and the "Verified Student" author fallback are used without a purchase check visible in this code.

Fix: Show "No reviews yet" with no score. Use "Verified" only if purchase is checked. Never generate AggregateRating from a fallback.

### S6 [Medium] Client rendering replaces SSR schema with different data

From source, not from a rendered DOM. Blog post: headline switches to seo_title, publisher becomes "ItaloStudy Store", author becomes author_name typed as Organization, breadcrumb root becomes "Book Store". /products: breadcrumb drops from 3 levels to 2. Product: priceValidUntil, description and FAQ set are rebuilt separately; the fallback FAQ has 3 questions client-side and 2 in SSR.

Fix: Build all JSON-LD in one shared module used by both SSR and client.

### S7 [Medium] Blog posts add Product markup for sidebar ads (client-side)

StoreBlogPost.tsx productSchemas emits a Product per advertised item with availability hardcoded to InStock. The article is not a product page.

Fix: Remove productSchemas from blog posts.

### S8 [Medium] List price uses priceType SalePrice/ListPrice pattern

Offer carries two UnitPriceSpecification entries, one typed SalePrice. Google's merchant listing documentation puts the active price in Offer.price and marks only the crossed-out price (StrikethroughPrice). Confirm against the current documentation in the Rich Results Test.

Fix: Keep Offer.price; emit one priceSpecification with priceType StrikethroughPrice.

### S9 [Low] priceValidUntil is invented when there is no sale end

Defaults to today plus 365 days (store-ssr.js:137-139). A past sale_ends_at would also publish an expired date.

Fix: Emit only for a real, future sale_ends_at.

### S10 [Low] mpn is the URL slug

mpn: cleanProductSlug is not a manufacturer part number.

Fix: Remove mpn; keep sku. Add gtin/isbn from product.metadata only if a real one exists (the merchant feed already reads it).

### S11 [Low] Breadcrumb trails differ from the visible ones

Product markup: Store > All Products > title. Visible: Home > Book Store > category > title. /products SSR starts at italostudy.com while other pages start at the store root.

Fix: Use one trail: Store > category (/products?cat=id, if that URL is meant to be indexed) > product, or show All Products on screen. Start every trail at the store root.

### S12 [Low] Site-level entities repeat on every page and are unlinked

WebSite and OnlineStore are in index.html. Repetition is valid and causes no penalty; Google only needs Organization data on the home or about page. There is no @id, so Offer.seller and Article.publisher create separate unnamed-relationship nodes. sameAs lists the parent site, which is a different entity already given in parentOrganization. SearchAction has no Google feature (sitelinks search box retired November 2024).

Fix: Optional: emit on / only, add @id and contactPoint, drop the parent URL from sameAs. SearchAction is harmless to keep.

### S13 [Info] FAQPage has no Google rich result

Present on /products, product pages and blog posts with faq_schema. FAQ rich results were retired for all sites on 7 May 2026. Fallback product FAQs are identical boilerplate on every product.

Fix: No action needed for Google. Do not add more for SERP reasons. Replace boilerplate with product-specific answers or drop it.

### S14 [Info] ItemList and breadcrumbs: valid, limited effect

ItemList on /products (19 items, positions sequential) is valid but not by itself eligible for a product carousel. Product names include leading spaces for some items.

Fix: Trim titles. No other change.

## Product completeness

Present: name, image (7), description, sku, brand, category, price, priceCurrency, availability, itemCondition, shippingDetails, return policy (wrong, see S1).
Absent: aggregateRating and review (correct when there are no reviews; do not fabricate), gtin/isbn (add only if real). datePublished is not a property Google uses for Product, so its absence is not an issue. Merchant Center eligibility also depends on the feed and account settings, which markup does not cover.

## Missing opportunities

- Homepage: the schema already written in code is not reaching users or crawlers (S2).
- OnlineStore: contactPoint (email shown in the footer) and, once S1 is settled, an organization-level return policy.
- Blog: publisher logo; a named Person author if one exists.
- Review/AggregateRating: nothing to add until real reviews exist. No jurisdiction restriction is expected for a book store; product reviews on your own products are not the self-serving Organization case.
- Not recommended: HowTo, Course info, new FAQPage.

## Fix files

- fixes/01-homepage-organization-website.jsonld
- fixes/02-product-imat-bundle.jsonld
- fixes/03-blog-imat-books.jsonld

Notes: 01 is for / (it replaces the two template blocks there). 02 replaces the Product block on the IMAT bundle. 03 replaces the Article and BreadcrumbList blocks on the blog post (BlogPosting type). These are snapshots; make the lasting fix in store-ssr.js and SEOHead.tsx, because prices and stock change. Fix the refund markup before pasting anything.

## TO CONFIRM

- Whether EUR 60.00 was a price actually charged before (needed for a strikethrough or sale price).
- Refund terms for physical goods, if any are sold; return window and method cannot be assumed.
- Actual delivery countries and whether the 8-country shippingDestination list is complete.
- ISBN or GTIN for any book.
- Whether FAQ claims (alignment with current CISIA and MUR syllabi) are verified.
- Whether reviews are restricted to verified purchasers.
- Named human author for blog posts.

## Limits

- Rendered DOM not captured: render_page.py refused the local HTTP proxy and the SSRF guard setting was not changed. Client-side findings come from source code.
- The crawl was blocked for the same reason (0 pages crawled); findings rest on the four saved pages plus curl checks.
- Rich Results Test and Search Console were not run.
- Only one product page sampled; no page with reviews was observed.
