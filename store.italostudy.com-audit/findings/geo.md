# GEO / AI Search Readiness: store.italostudy.com

Tested 2026-12-25 (UTC). Recheck 2027-01-24.

**GEO Readiness Score: 47/100** (heuristic checklist, not a predicted citation rate)

| Dimension | Weight | Score |
|---|---|---|
| Citability | 25% | 52 |
| Structural readability | 20% | 55 |
| Multi-modal content | 15% | 35 |
| Authority and brand signals | 20% | 32 |
| Technical accessibility | 20% | 58 |

Method: live curl fetches of all 23 sitemap URLs, the store repo, the parent-site repo and pages, WebSearch. Bot user-agent strings were sent from this session's IP, so IP-based bot blocking was not tested. The orchestrator's `raw/crawl-summary.json` crawled 0 pages (proxy rejected by url_safety), so it is not evidence about the site.

## Critical findings

1. **Homepage is an empty shell.** `/` returns 200 with `<div id="root"></div>` and 0 body words, with no FAQ, ItemList or breadcrumb schema (head meta, WebSite and OnlineStore JSON-LD are present). `api/store-ssr.js` has homepage SSR, and `vercel.json` rewrites `/` to it. Likely cause (inferred): the built `dist/index.html` is served from the filesystem before rewrites apply. `/products` and product pages do render server-side.
2. **The dynamic llms.txt is not served.** Live `/llms.txt` is the 733-byte static `public/llms.txt`: no products, no prices. It matches the repo file exactly and shadows the `/llms.txt` to `/api/llms` rewrite.
3. **CEnT-S theory bundle canonicalizes to a noindex page.** `/cent-s-2027-complete-theory-book-bundle` declares canonical `https://italostudy.com/products/cent-s-2027-complete-theory-book-bundle`, which returns `noindex, nofollow` and about 10 words to Googlebot, OAI-SearchBot and PerplexityBot user-agents. The value comes from `product.canonical_url`.
4. **Parent site contradicts the store on whether IMAT still exists.** `italostudy.com/llms.txt` (and `api/static-seo-router.js`) say CEnT-S replaced the IMAT for medicine from November 2026 and that IMAT was last held September 2026. The store sells IMAT 2027 books. Secondary sources found by WebSearch say English-taught medicine still uses the IMAT and CEnT-S is a separate test. No official MUR or CISIA page could be opened (cisiaonline.it not reachable from this session): **confirm against MUR before editing**.
5. **Three different CEnT-S section breakdowns.** Store pages: Reading 10, Reasoning 15, Biology 10, Chemistry 10, Physics 5 questions. `italostudy.com/llms.txt`: Biology 23, Chemistry 15, Physics 13, Maths 7, Logic 7. Parent router: Maths 15, Reasoning 15, Reading 10, Chemistry 10, Physics 10, Biology 5.
6. **Refund terms conflict three ways.** Product JSON-LD: 14-day window, `ReturnByMail`, `FreeReturn`. `api/llms.js`: 7-day window. `src/pages/Refund.tsx`: digital products non-refundable once delivered; physical returns within 14 days only if damaged or wrong, return shipping paid by the buyer unless damaged or incorrect. The schema is wrong for digital goods and is also a Merchant Center risk.
7. **Store blog article body is broken.** `/blog/best-books-for-imat-2027` renders `[object Object]` (65 words in total). `post.content` is an object interpolated as a string. Its canonical also has a double slash (`store.italostudy.com//blog/...`).

## AI crawler access (robots.txt)

| Bot | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search | Allowed (named) |
| ChatGPT-User | user-initiated fetch | Allowed |
| Claude-SearchBot | Claude search | Allowed (via `*`, not named) |
| PerplexityBot | Perplexity | Allowed |
| Googlebot | Search, AI Overviews | Allowed |
| Bingbot | Bing, Copilot | Allowed |
| GPTBot, ClaudeBot | model training | Allowed |
| Google-Extended | Gemini training and grounding | Allowed |
| CCBot, anthropic-ai | training corpora | Allowed |
| Applebot-Extended, cohere-ai | training | Allowed via `*` |

Allowing training bots is a business choice, not a visibility requirement. Hygiene issue: a bot with its own group ignores the `*` group, so Googlebot, Bingbot, GPTBot and the other named bots are **not** bound by the `Disallow` lines for `/checkout`, `/auth`, `/api/` and the rest. Repeat those lines in each group or drop the redundant named groups.

## llms.txt, RSL, .well-known

- llms.txt: present but stale stub (finding 2). No Google Search ranking weight.
- RSL 1.0: none (`/rsl.xml`, `/license.xml`, `/.well-known/rsl.xml` are 404). Optional.
- `llms-full.txt`, `ai-catalog.json`, `.well-known/ai-catalog.json`: 404. Low priority; no evidence they affect citation.
- No hidden or prompt-like AI instructions seen in the pages or llms.txt files inspected.

## Citability

**Can an AI engine cite a product with a price?** From product pages and `/products`, yes: all 19 product pages have server-rendered price, `Product`/`Offer` JSON-LD in EUR and FAQ; the merchant feed has 19 items. From the homepage or llms.txt, no.

Weaknesses:
- Descriptions are 49 to 181 words. `stripHtml` flattens paragraphs and lists into one `<p>`, so "Included:" lists become run-on text.
- Weakest: Pulse and International packs (49 to 72 words).
- Openers are often sales copy ("Get the complete...") that do not name exam, format, count and price in the first sentence. The IMAT and CEnT-S subject books do better.
- Headings are only "What's Included" and "Frequently Asked Questions"; no question-style or specification headings.
- Default FAQ on products without custom FAQs asserts alignment with "the latest official CISIA and MUR exam syllabi". Keep only where verified per product.
- Pulse packs state a 55-question format (10 tests = 550 questions) while the textbooks and Mock Ladder describe the 65-question format from November 2026. Some are titled or bundled as 2027. Say plainly which format each pack follows.
- The 20-mock bundle publishes an internal note: "1,000+ Practice Questions (as stated in the current bundle artwork)".
- Homepage FAQ promises solutions for "every" Pulse and International book; the 20-mock bundle says "where supplied".

Sample opener for the IMAT bundle (facts taken from the live page): "The ItaloStudy IMAT 2027 Complete Book Bundle is five English-language theory books in PDF: 543 pages, 211 worked examples and 1,016 multiple-choice questions with explained answers, for EUR 49."

## Authority and multi-modal

- No named author, reviewer or credentials on product pages ("ItaloStudy academic team" at most). No visible updated date. No reviews or ratings in Product schema.
- No outbound citation to CISIA or MUR for exam facts.
- One image per product page. No sample pages, table of contents or video seen, although the blog description mentions a free sample.
- No `/about` page on the store (404). Parent `/about`, `/refund` and home return about 10 words of server HTML, so AI fetchers cannot read company identity or policy there.

## Search & Entity Grounding Check (WebSearch Proxy)

Point-in-time and directional only: results vary by model, session and location. This is not a measurement of ChatGPT, Perplexity, Gemini or AI Overviews.

| # | Query | Type | Appeared | Domain cited | Sources returned | Factual errors |
|---|---|---|---|---|---|---|
| 1 | ItaloStudy store CEnT-S IMAT books | Brand | No | No | indigo.ca, booktopia.com.au, store.medschool.it, medschool.it, meditaliano.vercel.app, open-exam-prep.com, testbusters.it, eucrack.gumroad.com, easons.com, shakespeareandcompany.com, yachtktest.pages.dev | None observed |
| 2 | ItaloStudy review | Brand | Yes | No | trustpilot.com/review/italostudy.com, dk.trustpilot.com, en.wikipedia.org (unrelated), apps.shopify.com (unrelated) | None observed |
| 3 | best books for IMAT 2027 preparation | Category | No | No | medschool.it, entermedschool.com, barnesandnoble.com, leapscholar.com, IPMAT pages (unrelated) | None observed |
| 4 | CEnT-S 2027 preparation book PDF | Category | No | No | indigo.ca, booktopia.com.au, barnesandnoble.com, pavaedu.com, CEN nursing pages (unrelated) | None observed about the brand |
| 5 | CEnT-S mock tests with solutions to practice before the exam | Use-case | No | No | CUET, CTET and other unrelated exam sites | None observed about the brand |
| 6 | how to study IMAT biology and chemistry without coaching, which theory book | Use-case | No | No | medschool.it, ehabona-academy.odoo.com, entermedschool.com, testbuddy.it, payhip.com, booksellers | None observed |

Result: brand appeared in 1 of 6; store domain cited in 0 of 6. Separate fact-check searches (not part of the set) did return `italostudy.com/blog/imat-2027-the-complete-guide` and `italostudy.com/blog/cent-s-exam-2027-complete-guide`, so the parent domain is retrievable for exam-information queries.

Recheck: rerun these exact six queries on 2027-01-24.

## Off-Site Entity Consistency Matrix

Social and review sites are blocked by this session's network settings, so those rows are unverified.

| Platform | URL | Links to site | Name match | Facts status | Notes |
|---|---|---|---|---|---|
| Parent site | italostudy.com | Yes, to store | ItaloStudy | Contradictions | Lists the store as `subOrganization` |
| Student app | app.italostudy.com | Not in server HTML | "Italostudy" | Unverified | Title only |
| Instagram | instagram.com/italostudycom | Unverified | Handle has "com" | Unverified | In both sameAs lists |
| YouTube | youtube.com/@italostudy | Unverified | Handle matches | Unverified | In both |
| LinkedIn | linkedin.com/company/italostudy | Unverified | Handle matches | Unverified | In both |
| Facebook | facebook.com/italostudy | Unverified | Handle matches | Unverified | Parent only |
| X | x.com/italostudy | Unverified | Handle matches | Unverified | Parent only, though store sets `twitter:site` |
| Trustpilot | trustpilot.com/review/italostudy.com | Unverified | Domain match | Search snippet only | Missing from sameAs |
| Company registry | none found | - | ITALOSTUDY PRIVATE LIMITED | Not found by one search | Publish CIN and registered address if registered |
| Wikipedia / Wikidata | none surfaced | - | - | Not checked directly | |

**Cross-domain linking:** store to parent via `parentOrganization` and `sameAs`; parent to store via `subOrganization`. Neither uses a shared `@id`, and `app.` is in neither. `sameAs` should identify the same entity, so remove `https://italostudy.com/` from the store's `sameAs` (the parent relation already covers it). The parent's `sameAs` includes a WhatsApp invite link, which is not an identity profile.

**Fact contradictions:** IMAT status; CEnT-S section counts; refund terms; "ItaloStudy" / "Italostudy" / "italostudy" casing (minor); 55- versus 65-question mocks.

**Brand mentions:** no YouTube or Reddit mentions surfaced in these searches. They were not searched directly, so presence is unknown.

## Platform readiness (qualitative; no paid measurement)

- **Google AI Overviews:** product pages are eligible; homepage, noindex canonical and blog body hold it back.
- **ChatGPT Search / Claude / Perplexity:** crawl access is open; product pages readable; no retrieval of the store seen in the proxy check.
- **Bing Copilot:** same on-site state. Bing indexation not checked (Bing Webmaster Tools and IndexNow status unknown).

## Top 5 changes

| # | Change | Effort | Surface |
|---|---|---|---|
| 1 | Verify IMAT status and CEnT-S structure against MUR and CISIA, then align parent llms.txt, static-seo-router.js, store copy and mock-format labels | 1-2 days | Codebase/CMS |
| 2 | Fix the bundle `canonical_url` (self-referencing) | 15 min | Codebase/CMS |
| 3 | Serve SSR at `/` (stop the built index.html winning over the rewrite) and delete `public/llms.txt` so `/api/llms` is served; correct its refund line first | 2-4 h | Codebase/CMS |
| 4 | Make refund terms match the written policy in JSON-LD, llms.js and policy page; drop `ReturnByMail`/`FreeReturn` for digital goods; server-render the policy and about pages | 0.5-1 day | Codebase/CMS |
| 5 | Fix the blog `[object Object]`, preserve paragraphs and lists in product descriptions, add factual first sentences, remove the artwork note | 1 day | Codebase/CMS |

Next, off-site: verify each social and Trustpilot profile links to the canonical domain with matching facts; publish sample pages and short YouTube walkthroughs that state exam format and price (2-5 days, Off-Site Accounts).
