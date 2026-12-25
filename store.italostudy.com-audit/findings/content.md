# Content quality and E-E-A-T audit: store.italostudy.com

Audit date: 2026-12-25. Source: live HTML of all 23 sitemap URLs (19 products, /, /products, /blog, 1 post), the store and app repos (read-only). Raw pages were fetched with curl because the bundled renderer rejects the sandbox proxy.

## Scores

| Measure | Score |
|---|---|
| Content quality | 44/100 |
| E-E-A-T (weighted, internal model) | 36/100 |
| AI citation readiness | 35/100 |

| Factor | Weight | Score | Evidence |
|---|---|---|---|
| Experience | 20% | 25 | No sample pages, student results, author exam experience or reviews in any SSR page. No product has aggregateRating (no approved reviews reach SSR). |
| Expertise | 25% | 35 | Detailed syllabus, page and question counts are a real strength. No named author or reviewer; only "ItaloStudy academic team". |
| Authoritativeness | 25% | 40 | Parent brand, legalName and sameAs links are present. No external citations; no links to CISIA or MUR sources. |
| Trustworthiness | 30% | 42 | Company name, support email and policy links present. Offset by format, refund and social-proof contradictions. |

## Critical

1. **The only blog post has no body.** SSR prints `[object Object]`. `api/store-ssr.js` interpolates `post.content` (an object) directly; the client unwraps `content.body` (`StoreBlogPost.tsx` `unwrapBody`). The server HTML holds 34 words. Fix: port `unwrapBody` to the SSR handler. The body itself could not be assessed (the database host is blocked from this sandbox).
2. **The CEnT-S theory bundle canonicalises to a noindex page.** `/cent-s-2027-complete-theory-book-bundle` declares canonical `https://italostudy.com/products/cent-s-2027-complete-theory-book-bundle`, whose raw HTML is an app shell with `noindex, nofollow`. Flagship product at risk of dropping from the index. Fix: clear `store_products.canonical_url` for this row.
3. **The homepage is not server-rendered.** `/` returns the static `index.html` with an empty `#root` (0 words, no H1, no FAQ, no product links). Likely cause: Vercel serves the built `index.html` before the `/` rewrite. The homepage FAQs and copy in `store-ssr.js` appear only on `/products`.
4. **Mock test format conflicts with the current exam as the store describes it.** Mock Ladder and the theory pages state 65 questions, 6 sections, 140 minutes, with Reading and Comprehension new from November 2026. The Pulse packs, International pack and Ultimate Bundle contents use 55 questions per mock (old five-section count), while their FAQ says they are "aligned with the latest official" syllabi and the Pulse/International pages are sold alongside "2027". This is a YMYL accuracy and purchase-decision problem. Fix: update the mocks, or label them plainly as the previous 55-question format. Verify the format against CISIA.

## High

5. **No named experts.** Article schema author is an Organization; the SSR handler ignores the `author_name`/`author_role` columns the client uses. No authors, editorial or review-process page.
6. **Refund terms contradict each other.** Product schema: 14-day window, free return by mail (including for PDFs). Product and cart UI: digital products non-refundable once accessed. `api/llms.js`: 7-day window (the live `/llms.txt` is the static file and omits it). The policy text at italostudy.com/refund could not be read (app shell). Align schema with the real policy.
7. **Social proof is inconsistent or unsupported.** See the table below. The app repo also has a Trustpilot modal reading "Leave a quick review on Trustpilot to unlock your mock exams" (`italostudy-app/src/components/TrustpilotReviewModal.tsx`), shown when a collector setting is on. Gating access on reviews breaches Trustpilot's guidelines and can breach consumer law, and it weakens the "4.8/5 on Trustpilot" claim on the store. Confirm the setting is off and remove the gate.
8. **Steep strike-through prices.** CEnT-S books show EUR 9 against EUR 35; IMAT books EUR 12 against EUR 39 (five would be EUR 195, but the IMAT bundle's strike-through is EUR 60). Show a previous price only if it was actually charged (EU rules use the lowest price of the prior 30 days).
9. **Copy-pasted and mismatched "What's Included" blocks.**
   - Reading and Comprehension and Reasoning books carry the identical list, including data, table and graph practice on the Reading book.
   - Physics: description says 16 chapters and 70 questions; list says "6 complete chapters".
   - Chemistry: description says 21 chapters; list says "8 complete chapters".
   - IMAT bundle lists "211 Step-by-Step Worked Examples" twice.
   - International pack has an empty "What's Included" item.

## Medium

10. **Thin content.** Against the 300-word product floor (400 for complex), most product pages are 160 to 340 words including generic FAQ and breadcrumb. Mock packs are thinnest (International 159, Mini 173, Complete 185). `/blog` is 26 words. Add sample questions, table of contents, a preview page, who it is for, and how it differs from sibling packs.
11. **Boilerplate FAQ.** The same two default FAQs (with the product title substituted) appear on 18 of 19 product pages. The "aligned with CISIA and MUR" answer is asserted for every item with no date or source.
12. **Content gap.** One post. Priority: CEnT-S 2027 format change explainer; CEnT-S syllabus by section; IMAT 2027 section weights and study plan; "which mock pack" comparison (Mini, Practice, Complete, International, Ultimate, Ladder); single book versus bundle. italostudy.com already targets "best books for CEnT-S", so avoid duplicating it.
13. **Blog canonical has a double slash** (`https://store.italostudy.com//blog/...`), also in Article and Breadcrumb schema.
14. **No visible dates** on product pages (no "last updated" or syllabus version).

## content_quality.py (advisory)

- Filler score 0 and AI-pattern score 0 on all pages; no repetitive AI phrasing flagged.
- Overall quality 75 to 95 on non-empty pages. Lowest: Mathematics textbook (75, information density 0.35). Homepage: empty input.
- thin-content flag on 18 of 23 URLs.
- The script measures phrasing, not accuracy; it does not see the problems above.
- Highest 5-gram overlap between pages: 0.34 (Reading vs Reasoning books).

## metadata_template.py

23 pages; templated_count 0, templated_ratio 0.0, site_risk low, no shared CTA phrases. Secondary flags on a few pages (title echo on IMAT subject books, brand name in /products description). Separately: titles of 101 and 106 characters (Reasoning, Mathematics); leading spaces and line breaks in several mock pack titles or descriptions; a 67-character fragment on the International pack. Drafts are in `fixes/04-titles-and-descriptions.csv`.

## Cross-page fact contradictions

| Topic | Values |
|---|---|
| Student count | Store home and product UI: 12,000+. Store Auth page and main app SEO default: 5,000+. App auth modal: 10,000+ |
| Trustpilot rating | Store: 4.8/5. App cross-sell banner: 4.9/5 |
| CEnT-S mock length | 65 questions / 140 min (Ladder) vs 55 (Pulse, International) |
| Refund | 14 days (schema) vs 7 days (llms.js) vs non-refundable (UI) |
| Physics chapters | 16 vs 6 |
| Chemistry chapters | 21 vs 8 |
| Formats sold | llms.js mentions printed editions (and the brief does too); all 19 listed products are digital |

IMAT bundle totals (543 pages, 1,016 questions, 211 examples, 13 tests, 30 sets) match the five individual books. Social-proof and UI figures come from source code, not rendered pages.

## AI citation readiness: 35/100

For: specific counts and section timings, SSR product pages with FAQ and Product schema, llms.txt. Against: empty homepage, broken blog body, conflicting exam format, no named author, no cited sources, no comparison tables, client-only social proof.

## Order of work

1. Blog body, bundle canonical, homepage SSR (code and data fixes).
2. Mock format accuracy, refund schema, review gate, "What's Included" errors.
3. Named authors with credentials and an editorial process page; visible update dates.
4. Expand product pages, then publish the explainer and comparison posts.
