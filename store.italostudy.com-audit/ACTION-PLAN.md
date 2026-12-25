# Action Plan: store.italostudy.com SEO Fixes

**Date:** 2026-12-25
**Current Score:** 42/100
**Target Score:** 70+ after Quick Wins

---

## Quick Wins (Week 1 — High Impact, Low Effort)

### QW-1: Fix Homepage SSR (C1)
- **Surface:** `vercel.json` + build config
- **Effort:** 2-4 hours
- **Fix:** Rename `dist/index.html` to `dist/app.html`. Update `getTemplateHtml()` in `api/store-ssr.js` to read `app.html`. Update the SPA catch-all rewrite in `vercel.json` to point to `/app.html`. Update `includeFiles` and service worker's `navigateFallback`.
- **Unblocks:** Homepage indexation, homepage FAQs visible, product discovery from `/`
- **Verify:** `curl -s https://store.italostudy.com/ | grep "ssr-store-content"` returns content
- **Leading Indicator:** Google Cache for `/` shows products within 1-2 weeks

### QW-2: Fix Blog Body Rendering (C2)
- **Surface:** `api/store-ssr.js` line 453
- **Effort:** 15 minutes
- **Fix:** Change `${post.content || ''}` to `${typeof post.content === 'object' ? (post.content.body || post.content.html || JSON.stringify(post.content)) : (post.content || '')}`
- **Unblocks:** Blog post indexation, content marketing
- **Verify:** `curl` returns readable article text
- **Leading Indicator:** Blog post appears in Google Search within 1 week

### QW-3: Delete Static llms.txt (C3)
- **Surface:** `public/llms.txt`
- **Effort:** 5 minutes
- **Fix:** Delete `public/llms.txt` so the Vercel rewrite to `/api/llms` takes effect
- **Unblocks:** AI engines get full product catalog with prices
- **Verify:** `curl https://store.italostudy.com/llms.txt` returns product listings
- **Leading Indicator:** AI citation of specific products

### QW-4: Fix CEnT-S Bundle Canonical (C4)
- **Surface:** Supabase `store_products` table
- **Effort:** 5 minutes
- **Fix:** Clear the `canonical_url` field for the `cent-s-2027-complete-theory-book-bundle` product so it self-canonicalizes
- **Unblocks:** Product re-enters Google index
- **Verify:** `curl -sI` shows `canonical` pointing to `store.italostudy.com/...`
- **Leading Indicator:** Product appears in Google Search within 1-2 weeks

### QW-5: Fix Return Policy Schema (C5)
- **Surface:** `api/store-ssr.js` `buildReturnPolicy()` function (lines 104-113) + `src/components/SEOHead.tsx`
- **Effort:** 30 minutes
- **Fix:** For digital products, use `MerchantReturnNotPermitted` instead of `MerchantReturnFiniteReturnWindow`. Keep the 14-day policy for physical products only. Also align `llms.js` to match the actual policy.
- **Depends On:** Confirm actual refund policy for digital vs physical goods
- **Verify:** Rich Results Test shows correct return policy per product type
- **Leading Indicator:** No Merchant Center policy warnings

### QW-6: Fix robots.txt Bot Groups (C8)
- **Surface:** `public/robots.txt`
- **Effort:** 15 minutes
- **Fix:** Add the `Disallow` rules to each named bot group, or remove the named groups entirely (the `*` group already allows everything needed)
- **Verify:** `robots.txt` tester in Google Search Console
- **Leading Indicator:** /checkout, /auth not appearing in Google index

### QW-7: Fix Blog Canonical Double Slash (H8)
- **Surface:** Supabase `store_blog_posts` table
- **Effort:** 5 minutes
- **Fix:** Clear or correct the `canonical_url` field to remove the double slash
- **Verify:** `curl -sI` shows single-slash canonical
- **Leading Indicator:** No 308 redirect chain

### QW-8: Fix 5-Star Default for Unreviewed Products (H12)
- **Surface:** `src/components/store/ProductDetail.tsx`
- **Effort:** 30 minutes
- **Fix:** When `reviews.length === 0`, hide the star rating entirely or show "No reviews yet"
- **Verify:** Unreviewed products show no stars
- **Leading Indicator:** No misleading ratings in Rich Results

---

## Strategic Investments (Weeks 2-4)

### SI-1: Add Product Deep Links from Parent Site (H1)
- **Surface:** `personalproject/api/static-seo-router.js`
- **Effort:** 2-3 hours
- **Fix:** In the parent site's SSR pages for `/imat`, `/imat-preparation-strategy-2027`, `/best-books-for-cent-s-2027`, `/cent-s-exam-ultimate-guide`, add direct links to relevant store product pages (not just store.italostudy.com)
- **Unblocks:** Link equity flows to product pages
- **Depends On:** QW-1 (homepage SSR must work first so links are crawlable)
- **Verify:** `curl` parent pages shows store product URLs
- **Leading Indicator:** Product pages gain PageRank, start appearing in SERPs

### SI-2: Add SSR Internal Product Links (H2)
- **Surface:** `api/store-ssr.js` product page template
- **Effort:** 2-3 hours
- **Fix:** Add a "Related Products" section in the SSR HTML for each product page, linking to 3-4 related products
- **Verify:** `curl` product pages shows links to other products
- **Leading Indicator:** Better crawl discovery, lower orphan page count

### SI-3: Switch to hydrateRoot (H9)
- **Surface:** `src/main.tsx`
- **Effort:** 1-2 hours
- **Fix:** Replace `createRoot` with `hydrateRoot` for SSR-rendered pages. Keep `createRoot` for client-only routes (/auth, /checkout, etc.)
- **Verify:** No "Expected server HTML" warnings in console
- **Leading Indicator:** Faster INP, no content flash

### SI-4: Expand Product Descriptions to 500+ Words (H5)
- **Surface:** Supabase `store_products.description` field
- **Effort:** 1-2 days (19 products)
- **Fix:** Add detailed buying guides within each product description: who it's for, what's covered chapter-by-chapter, how it differs from competitors, sample questions/pages
- **Verify:** `curl` product pages shows 500+ word descriptions
- **Leading Indicator:** Products start ranking for long-tail queries

### SI-5: Create 5-10 Blog Posts (H3)
- **Surface:** Supabase `store_blog_posts` table
- **Effort:** 1-2 weeks
- **Fix:** Create buying guides and comparison content:
  1. "CEnT-S Mock Test Pack Comparison: 5, 10, 15 or 20 Tests?"
  2. "IMAT vs CEnT-S: Which Books Do You Need?"
  3. "Free CEnT-S Sample Chapter: Biology"
  4. "How to Use ItaloStudy Mock Tests: Study Strategy Guide"
  5. "CEnT-S 2027 Study Plan: 3-Month Timeline with ItaloStudy Books"
- **Unblocks:** Informational traffic, buying funnel
- **Verify:** Blog posts render correctly, appear in search
- **Leading Indicator:** Organic impressions for informational queries

### SI-6: Address Social Proof Toasts (C6)
- **Surface:** `src/components/store/SocialProofToasts.tsx`
- **Effort:** 2-4 hours
- **Fix:** Either:
  - **Option A (Recommended):** Remove the component entirely
  - **Option B:** Wire it to real order data from Supabase (anonymized)
- **Verify:** No hardcoded fake purchase notifications appear
- **Leading Indicator:** No legal/policy risk

### SI-7: Align CEnT-S Question Format Across Products (C7)
- **Surface:** Supabase `store_products` descriptions
- **Effort:** 2-3 hours
- **Fix:** Verify the current official CEnT-S format with CISIA, then update all product descriptions to use consistent question counts. If older mock packs use the 55-question format, clearly state that.
- **Depends On:** Confirm with cisiaonline.it
- **Verify:** All products state consistent, accurate exam format
- **Leading Indicator:** No contradictory claims in search snippets

### SI-8: Create Category Landing Pages (M1)
- **Surface:** `api/store-ssr.js` + `vercel.json`
- **Effort:** 1-2 days
- **Fix:** Create path-based category pages (e.g., `/imat-books`, `/cent-s-mock-tests`, `/cent-s-theory-textbooks`) with unique descriptions, comparison tables, and buying guides
- **Unblocks:** Category-level keyword targeting
- **Verify:** Category pages in sitemap and Google index
- **Leading Indicator:** Rankings for "IMAT books 2027", "CEnT-S mock tests"

### SI-9: Add Named Authors to Blog Content (H4)
- **Surface:** `api/store-ssr.js` Article schema + blog template
- **Effort:** 1-2 hours
- **Fix:** Add named author with credentials (e.g., "ItaloStudy Editorial Team" with qualifications, or individual expert names)
- **Verify:** Article schema shows Person author with expertise indicators
- **Leading Indicator:** Better E-E-A-T signals for YMYL content

### SI-10: Fix /auth and /checkout Indexability (H10)
- **Surface:** `api/store-ssr.js` or middleware
- **Effort:** 1 hour
- **Fix:** Return `noindex, nofollow` for /auth, /checkout, /orders, /wishlist routes. Remove the homepage canonical from these pages.
- **Verify:** `curl -sI` shows noindex on transactional pages
- **Leading Indicator:** These pages drop from Google index

---

## Priority Matrix

| Priority | Count | Estimated Effort | Expected Score Impact |
|---|---|---|---|
| Quick Wins (Week 1) | 8 fixes | ~1 day total | +15-20 points |
| Strategic (Weeks 2-4) | 10 investments | ~2 weeks total | +15-20 points |
| Medium (Backlog) | 10 items | ~1 week | +5-8 points |
| Low (Optional) | 6 items | ~2 hours | +1-2 points |

**Projected score after Quick Wins:** 57-62/100
**Projected score after Strategic Investments:** 72-82/100

---

## TO CONFIRM Before Implementation

1. What is the actual refund policy for digital goods? (14 days, 7 days, or non-refundable?)
2. Were the strikethrough prices (EUR 35, 39, 60) ever actually charged?
3. What is the current CEnT-S exam format? (55 or 65 questions?)
4. Is the IMAT 2027 exam still happening alongside CEnT-S? (Confirm with MUR)
5. Is the Trustpilot review-gating feature active in production?
6. What is the actual student count across the platform?

---

## Keyword Opportunities (Top 10)

| Keyword | Intent | Current Page | Gap |
|---|---|---|---|
| IMAT books 2027 | Commercial | /imat-2027-complete-book-bundle | Needs expanded description + blog support |
| CEnT-S mock test | Commercial | Multiple products | Needs comparison/collection page |
| CEnT-S study material 2027 | Commercial | None | Missing collection page |
| best books for IMAT preparation | Informational | /blog/best-books-for-imat-2027 (broken) | Fix blog, expand content |
| IMAT preparation material PDF | Transactional | Product pages | Needs keyword in titles/descriptions |
| CEnT-S previous year papers | Informational | None | Content gap vs competitors |
| IMAT biology book | Commercial | /imat-2027-biology-book-pdf | Needs expanded description |
| Italian medical entrance exam books | Informational | None | Missing landing page |
| IMAT vs CEnT-S differences | Informational | None | Blog opportunity |
| CEnT-S exam pattern 2027 | Informational | None | Blog opportunity (link to mock products) |

---

## Content Gap Matrix

| Content Type | store.italostudy.com | Competitors |
|---|---|---|
| Product pages | 19 (thin) | Comparable |
| Buying guides | 0 (1 broken blog) | 3-5 per competitor |
| Comparison pages | 0 | 1-2 per competitor |
| Free samples | 0 | Some offer sample chapters |
| Category pages | 0 | 2-4 per competitor |
| Reviews/testimonials page | 0 | Most have dedicated page |
| Author/team page | 0 | Most have editorial info |
| FAQ page (standalone) | 0 | 1-2 per competitor |
