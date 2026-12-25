# SXO Analysis: store.italostudy.com (2026-12-25)

**SXO Gap Score (IMAT bundle product page): 50/100.** This is separate from the SEO Health Score.

## 1. Primary finding

Product pages are the right page type for "IMAT 2027 book" searches. The problem is what gets served:

| # | Severity | Finding | Evidence |
|---|---|---|---|
| 1 | CRITICAL | Homepage is served as an empty app shell (11 words, no H1, no links) | raw/homepage.html has `<div id="root"></div>` and no SSR content; /products and product pages do have it |
| 2 | CRITICAL | Blog article body is the literal text `[object Object]` | raw/blog-imat-books.html and a live WebFetch on 2026-12-25 |
| 3 | CRITICAL (trust/legal) | "Verified Order" popups are randomly generated | src/components/store/SocialProofToasts.tsx: hardcoded names and cities, random product and time, every 19 s; used on Store, AllProducts, ProductDetail, StoreBlog |
| 4 | HIGH | Return-policy schema contradicts the page | Schema: 14 days, FreeReturn, ReturnByMail. ProductDetail.tsx: digital products non-refundable once accessed or downloaded |
| 5 | HIGH | Review tab shows 5.0 out of 5 and filled stars when there are zero reviews | ProductDetail.tsx about line 1531 (`avgRating \|\| '5.0'`) |

**Root causes and fixes**
- Finding 1: Vercel serves the static `dist/index.html` for `/` before applying the rewrite to `/api/store-ssr` (inferred from vercel.json plus the fetched HTML). Emit the template as `dist/app.html`, read that in `getTemplateHtml()`, point the SPA rewrites at it, and make sure it is bundled with the function.
- Finding 2: `store-ssr.js` line 453 interpolates `post.content`, which is an object. The client already handles this with `unwrapBody()` in StoreBlogPost.tsx; use the same logic on the server.
- Same page: canonical is `https://store.italostudy.com//blog/...` (double slash), taken from `post.canonical_url`. Correct the stored value and normalise it in code.
- Finding 3: remove the component, or drive it only from real, consented orders. Fabricated purchase notices are a prohibited practice under EU consumer law (confirm with counsel).
- Finding 4: make schema, refund page and UI say the same thing. For digital goods use `MerchantReturnNotPermitted` if that is the real policy. Zero-cost shipping details and ReturnByMail are not meaningful for PDFs.

## 2. SERP analysis

Source: WebSearch (US-only, not Google's live SERP, no positions guaranteed).

| Query | Observed mix (on-topic results) | Dominant type | Target page | Mismatch |
|---|---|---|---|---|
| IMAT 2027 preparation book | 6 product, 3 blog, 1 hybrid | Product (60%) | Product page | ALIGNED on type, weak execution |
| best books for IMAT | Editorial guides and retailer product pages, about even; editorial listed first | Blog/comparison (mixed, low confidence) | /blog/best-books-for-imat-2027 | CRITICAL while body is broken; then HIGH (promotes only own books) |
| CEnT-S preparation book | EuCrack listings at several retailers, one Medium comparison, CISIA; most other results were an unrelated nursing exam | Product (low competition) | CEnT-S bundle | ALIGNED |
| CEnT-S simulation / practice test free | CISIA official practice area | Official tool | Paid PDF mock packs | MEDIUM (free tool intent; link the free simulator) |
| CEnT-S 2027 mock test | No relevant results (CUET, CMAT, CLAT) | Not determinable | - | - |
| ItaloStudy store CEnT-S IMAT books | Store did not appear; EuCrack, Medschool, Testbusters did | - | - | Brand visibility gap to check in Search Console |

Named competitors: medschool.it, testbusters.it, EuCrack, UniAdmissions (The Ultimate IMAT Collection), entermedschool.com.

### SERP Features & Question Signals

| Feature | Status | Note |
|---|---|---|
| AI Overview | Not observable | WebSearch does not expose it |
| Featured Snippet | Not observable | |
| People Also Ask | Not observable | See fallback below |
| Video / Image packs | Not observable | |
| Local Pack | Not observed | Not expected for these queries |
| Discussions / Forums | None returned | Even for the India / reddit query |
| Shopping results | Not observable | Retailer listings suggest commercial intent |
| Related searches | Not observable | |

**Question-mining fallback (live Google PAA box hidden in WebSearch).** The mining search returned no literal questions. These themes are inferred from result content, not quoted PAA:
- Which books are best for each IMAT section?
- Are school or Pearson textbooks enough instead of a prep book?
- Are Cambridge-style logic books still useful after the 2024 logic changes?
- Is the edition current for this exam year? (several listings are 2025/2026)
- Do older TOLC-I books fit CEnT-S?
- Are CISIA simulations free?

### SERP feature readiness

| Feature | Readiness | Gap |
|---|---|---|
| Product snippet (price, availability) | Present on product pages | Fix return/shipping data |
| Star rating snippet | Not eligible on the bundle | No approved reviews in the served schema. Collect real reviews; never seed them |
| Breadcrumbs | Schema present | Visible crumb says "Bundles" but links to /products and differs from schema "All Products" |
| FAQ rich result | Not a realistic target | Google has withdrawn it for ordinary commercial sites; keep visible FAQs for users |
| ItemList (/products) | Present | Text-only list, no product images |
| Blog Article | Present | Body broken; FAQ schema questions are not visible in the served HTML |

## 3. Journey: search, discovery, purchase consideration

1. **Search.** Titles and descriptions on product and catalog pages are specific (price-relevant facts, page and question counts). The homepage has good meta but no crawlable body.
2. **Discovery.** /products links 19 products with no images or comparison. Category links are `?cat=UUID`. A TIL category exists, but the catalog has no TIL or TOLC product.
3. **Consideration.** Served HTML for the bundle has about 355 words, one image (seven are in schema), no sample link, no reviews, no contents page, no author, no related products and no buy button. The React app has Add to Cart, Buy Now and a sample button (only when `sample_url` is set). What users see after JavaScript was not rendered here.
4. **Purchase.** Server HTML shows EUR only. The app converts to INR client-side.

**Pricing clarity**
- IMAT: 5 books at EUR 12 = EUR 60 against a bundle at EUR 49 (saves EUR 11). The page does not say this.
- Single books show EUR 39 struck through against EUR 12, while the bundle's reference price is EUR 60, which is the sum of the EUR 12 prices. The two anchors conflict. Under EU rules a struck-through price should reflect a real prior price (check the 30-day history).
- Mock packs: three different 5-test products (EUR 4.99, 4.99, 5.99). Pulse 15 (10.99) plus International 5 (4.99) is EUR 15.98 against EUR 14.99 for the 20-test bundle. No table explains which to choose.
- A further LAUNCH20 coupon is advertised in the app, so the final price is unclear.
- The bundle's "What's Included" repeats the description and lists "211 Step-by-Step Worked Examples" twice.

**Trust**
- Present: legal entity, support email, policy links, social profiles in Organization schema.
- Missing from served HTML: reviews, named authors or reviewers and their credentials, sample pages, refund terms in plain words, payment badges.
- To substantiate or remove: "12,000+ students" (Store.tsx, ProductDetail.tsx; say whether these are simulator users or buyers); "Official ... CISIA" wording, which can read as CISIA endorsement; "full official IMAT 2027 syllabus", since one competitor states the 2027 ministerial decree is still pending.

## 4. User stories

1. **Decision.** As an international IMAT applicant, I want one affordable current-year set, because a wrong edition wastes money and time, but I cannot tell what is current. *(Signal: 2025/2026 editions mixed into "IMAT 2027 preparation book" results)*
2. **Consideration.** As a candidate comparing books, I want to know which book covers which section, because advice is split between school textbooks and prep books, but no page compares them. *(Signal: entermedschool and medschool.it guides for "best books for IMAT")*
3. **Awareness.** As a CEnT-S candidate, I want to know the format and whether TOLC-I material still works, because the test is new, but I am unsure. *(Signal: Medium "CEnT-S vs English TOLC-I" result)*
4. **Consideration.** As a free-practice user, I want to know what a paid mock adds over free simulations, but the difference is not stated. *(Signal: CISIA practice area owns the simulation query)*

## 5. Gap analysis (IMAT bundle page)

| Dimension | Score | Evidence |
|---|---|---|
| Page type | 13/15 | Product page matches the commercial query |
| Content depth | 7/15 | About 355 words, partly duplicated; no contents, sample or comparison |
| UX signals | 5/15 | No CTA in served HTML; random popups and 5.0 fallback in app |
| Schema | 10/15 | Product, Offer, Breadcrumb, FAQ; return and shipping data wrong for digital; no ratings |
| Media | 6/15 | One cover image served of seven; no inside pages |
| Authority | 3/15 | No reviews, authors or credentials |
| Freshness | 6/10 | "2027" throughout; no updated date or syllabus version |
| **Total** | **50/100** | |

Other templates: the homepage (as served) and the blog article both fail outright on content until findings 1 and 2 are fixed.

## 6. Persona scores (product page, weakest first)

| Persona | Basis | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|---|
| Parent researching for child | Caller-supplied; no SERP signal | 13 | 9 | 7 | 9 | 38 | Critical mismatch |
| CEnT-S candidate (newer format)* | TOLC-I vs CEnT-S result | 17 | 10 | 9 | 12 | 48 | Needs work |
| Free-simulator user | CISIA simulation results | 15 | 10 | 11 | 13 | 49 | Needs work |
| Comparison researcher | "best books for IMAT" guides | 14 | 11 | 9 | 16 | 50 | Needs work |
| Budget IMAT aspirant (India) | Indian-student guide (leapscholar) in IMAT results | 20 | 14 | 9 | 16 | 59 | Needs work |

*CEnT-S scored from the catalog and templates; no CEnT-S product HTML was in the cache. Scores are judgement-based, using the served HTML plus source code.

**Fixes by persona**
- Parent: add "Who this is for and what your child gets": total price, one-time payment, device access, refund terms, company and author details.
- CEnT-S: add a format box (sections, question counts, timing, how it differs from TOLC-I, CISIA link) and "Which pack should I buy?".
- Simulator user: add "Free simulator vs theory books vs mock PDFs" and link it both ways with italostudy.com.
- Comparison researcher: publish an honest comparison including Pearson, UniAdmissions and school books, with a section-coverage table.
- India: show INR in served HTML, "EUR 49, saves EUR 11 versus buying singly", UPI, and a sample link above the price.

## 7. Missing content

1. Free sample pages (a crawlable HTML preview, not only a PDF button; the blog description already promises a "Free sample")
2. Comparison pages: IMAT bundle vs single books; CEnT-S mock tiers; free vs paid; TOLC-I vs CEnT-S
3. Reviews page with verified-purchase reviews only
4. Authors and editorial review page
5. Refund and digital-delivery page on the store domain
6. CEnT-S format and syllabus guide that links to products
7. TOLC / TIL-I material, or remove the empty TIL category

## 8. Priority actions

1. Remove fabricated popups and the 5.0 fallback.
2. Fix homepage SSR.
3. Fix blog body and canonical.
4. Align return and shipping schema with the real policy.
5. Add to product SSR: sample link, buy link, review block when real reviews exist, more images, related and bundle products with savings.
6. Request reviews from real past buyers.
7. Publish the comparison and CEnT-S guide pages.

Deeper checks: `/seo content` (E-E-A-T), `/seo schema` (markup).

## 9. Limitations

- No rendered-browser pass: the bundled renderer refused the sandbox's local proxy, and I did not override that safeguard. Above-the-fold layout, mobile UX and popups were assessed from source code, not observed live.
- Only four cached pages (homepage, /products, IMAT bundle, one blog post); other products are assumed to share the template.
- The refund page could not be read (client-rendered).
- No Search Console, analytics or search volume data. Rankings were not measured.
- Source-code findings assume the repository matches the deployed build.
