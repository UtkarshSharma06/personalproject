# Sitemap findings: italostudy.com (checked 2026-12-21)

Method: live files fetched with curl. sitemap_discovery.py could not run (Python has no DNS here; "URL safety validation failed"), so counts come from an XML parse of the fetched files.

## Validation
| Check | Result |
|---|---|
| robots.txt declares sitemap | Pass |
| Valid XML (index + 4 children + qa) | Pass |
| Size limits | Pass (largest 68 URLs, 12.6 KB) |
| Index, core, authority: live equals public/ | Pass |
| Within-file duplicates | Pass (0) |
| Cross-file duplicates | Fail: 179 entries, 165 unique |
| HTTP status (all 165) | 164 are 200, 1 is 308 |
| noindex (meta / X-Robots-Tag) | Pass (0) |
| Canonical self-referencing (raw HTML, all 200s) | Pass (0 mismatches) |
| lastmod accuracy | Fail |
| priority / changefreq | Present in all 4 children (ignored by Google) |
| Location page gate | Pass (about 6 country pages, under 30; the 4 static ones are 2,100+ words) |

## High
1. Five listed URLs return a generic 10-word shell with the homepage title (also with a Googlebot UA for imat-biology-syllabus-2027): /imat-biology-syllabus-2027, /imat-logical-reasoning-guide-2027, /tolc-exam-pattern-2027, /tolc-eligibility-criteria-2027, /imat-exam-for-indian-students. They match the vercel.json regex rewrite but have no PAGE_SEO entry in api/static-seo-router.js. Fix: add entries, or remove from sitemap-authority.xml.
2. Soft 404s: any unknown URL matching the regex rewrite (e.g. /imat-zzz-nonexistent, /tolc-pattern-guide) returns 200, "index, follow", self-canonical. /tolc-pattern-guide is also linked from PAGE_SEO relatedLinks. Fix: return 404 in the router when no PAGE_SEO entry or course matches.
3. All 24 /resources/{slug} URLs have only 5-13 words of text in raw HTML (scripts excluded). Fix: server-render description and content in api/resource-dynamic.js.
4. /best-books-for-cent-s-2026 and -2027: identical title, both 200, each self-canonical, 184 words each. Commit 7651c83 (2026-12-16) deliberately removed the redirect. Fix: restore 301 2026 to 2027 and drop 2026 from the sitemap (or at minimum canonical 2026 to 2027 and drop it).

## Medium
5. Competing pairs, both listed and self-canonical (word counts): /imat-past-papers (1390) vs /imat-previous-year-papers-pdf (323); /imat-vs-neet (1677) vs /imat-vs-neet-2027 (382); /universitaly-pre-enrollment-guide (1639) vs /study-in-italy/how-to-apply (221). PAGE_SEO intends to canonicalise the first of each to the second, but those entries never run (static .html is served). Consolidate on one URL per topic, keeping the richer content.
6. /blog/imat-2026-complete-preparation-guide 308s to /blog/imat-preparation-guide-2026 (both listed). Unpublish the old row in Supabase or filter it in api/sitemap-dynamic.ts.
7. Blog lastmod is wrong: all 23 posts exposing JSON-LD dateModified disagree with the sitemap (dateModified 2026-04-22 to 2026-12-12; 15 are before November). E.g. /blog/IMAT-2026-exam-date: sitemap 2026-12-21, page 2026-07-05. api/sitemap-dynamic.ts uses updated_at. Use a content-modified column that only changes on real edits.
8. sitemap-dynamic.ts swallows Supabase errors and returns 200 with only the index URL, cached for 1h (stale 24h). Return 5xx on error.

## Low / Info
9. 14 cross-file duplicates: 12 between core and authority, plus /blog and /resources (core and dynamic). Keep each URL in one file.
10. Static lastmod is mostly a bulk 2026-12-12 (64 of 68 in authority, 28 of 28 in core) although page content changed in commits dated 12-13 to 12-16 (e.g. About/Contact redesign, 12-15). Index lastmod is 2026-12-12 for all children, while blog entries reach 12-21. /blog and /resources have no lastmod in the dynamic files. Resources lastmod uses created_at.
11. priority 1.0: 12 entries (9 unique). No Google effect; priority and changefreq can be removed.
12. sitemap-qa.xml: live, 200, empty urlset, not in the index, no references found in code; /answers is redirected and disallowed. Delete it. Do not add it to the index.
13. 37 listed URLs contain "2026" (blog, resources, best-books). Dated posts are fine; update or consolidate stale ones. /blog/IMAT-2026-exam-date and /blog/imat-2026-exam-date differ only by case: merge and 301.
14. One resource slug contains ":" and parentheses (cent-s-logic-practice-questions-(english):-...). Use a clean slug with a 301; also XML-escape slugs in the generator.

## Coverage
Missing (200, self-canonical, not listed): /it, /tr, /courses. Add them.
Check before adding: /roadmap, /status, /updates, /cent-s-exam-preparation-book-pdf-free-download, /institutional (not status-checked).
No full link crawl was done; coverage is from PAGE_SEO, vercel.json, public/*.html and App.tsx routes. Course detail URLs (/courses/{slug}) were not enumerated (Supabase is blocked here).
No listed static URL is a source in vercel.json redirects.

## Sitemap vs router
- 22 static URLs have no PAGE_SEO entry: 5 are broken (finding 1); 17 are served by static HTML or other SSR handlers and returned 200.
- PAGE_SEO not listed: it, tr, courses (add); cent-s-syllabus, cent-s-exam-fee, cents-exam-fee, imat-dates, imat-dates-2027, tolc, universitaly-pre-enrollment-2027 (all redirected, correctly absent; dead entries).
